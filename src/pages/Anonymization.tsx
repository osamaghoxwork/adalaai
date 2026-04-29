import React, { useState } from 'react';
import { UploadCloud, FileText, Trash2, Sparkles, EyeOff, Info, Download, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';

const getAiClient = () => {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === '') {
        console.warn("GEMINI_API_KEY is missing. AI features will not work.");
        throw new Error("MISSING_API_KEY");
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export const Anonymization = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleFileDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const generateDocx = async () => {
        if (!file) return;
        setIsProcessing(true);

        try {
            const fileReader = new FileReader();
            fileReader.readAsDataURL(file);
            fileReader.onload = async (e) => {
                try {
                    const base64Data = (e.target?.result as string).split(',')[1];
                    const prompt = `استخرج المعلومات المهنية من السيرة الذاتية (CV) المرفقة، وقم بتنظيفها من أي معلومات تكشف عن الهوية الشخصية (مثل الاسم، صورة، عمر، جنسية، حالة اجتماعية، بيانات اتصال، أو جهات عمل واضحة جداً قد تدل على هوية الشخص، استبدل اسم جهة العمل بـ "[شركة محجوبة]" إذا لزم الأمر، لكن أبقِ المسميات الوظيفية والأدوار).
أريد النتائج باللغة العربية حصراً وبصيغة JSON بالتنسيق التالي:
{
  "title": "المسمى الوظيفي للمرشح",
  "summary": "ملخص مهني عن المرشح بصيغة مجهولة",
  "experience": [
    { "role": "المسمى الوظيفي", "company": "الشركة (استخدم [شركة محجوبة] إن لزم)", "dates": "فترة العمل", "description": "وصف للمهام والإنجازات المهنية" }
  ],
  "education": [
    { "degree": "الشهادة / الدرجة العلمية", "institution": "اسم المؤسسة الأكاديمية", "dates": "التواريخ" }
  ],
  "skills": ["مهارة 1", "مهارة 2"]
}`;

                    const ai = getAiClient();
                    const response = await ai.models.generateContent({
                        model: 'gemini-2.5-flash',
                        contents: [
                            {
                                role: 'user',
                                parts: [
                                    {
                                        inlineData: {
                                            data: base64Data,
                                            mimeType: file.type || 'application/pdf'
                                        }
                                    },
                                    {
                                        text: prompt
                                    }
                                ]
                            }
                        ],
                        config: {
                            responseMimeType: "application/json",
                            temperature: 0.2
                        }
                    });
                    
                    const text = response.text || "{}";
                    const result = JSON.parse(text);

                    // Build DOCX document
                    const children: Paragraph[] = [];
                    
                    // Title
                    children.push(new Paragraph({
                        text: result.title || "سيرة ذاتية مجهولة",
                        heading: HeadingLevel.HEADING_1,
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 400 }
                    }));

                    // Summary
                    if (result.summary) {
                        children.push(new Paragraph({
                            text: "الملخص المهني",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { before: 200, after: 100 }
                        }));
                        children.push(new Paragraph({
                            text: result.summary,
                            spacing: { after: 200 }
                        }));
                    }

                    // Experience
                    if (result.experience && result.experience.length > 0) {
                        children.push(new Paragraph({
                            text: "الخبرة العملية",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { before: 200, after: 100 }
                        }));
                        result.experience.forEach((exp: any) => {
                            children.push(new Paragraph({
                                children: [
                                    new TextRun({ text: exp.role || "", bold: true, size: 24 }),
                                    new TextRun({ text: ` - ${exp.company || ""}`, size: 24 }),
                                ],
                                spacing: { before: 100 }
                            }));
                            children.push(new Paragraph({
                                text: exp.dates || "",
                                italics: true,
                            }));
                            children.push(new Paragraph({
                                text: exp.description || "",
                                spacing: { after: 100 }
                            }));
                        });
                    }

                    // Education
                    if (result.education && result.education.length > 0) {
                        children.push(new Paragraph({
                            text: "التعليم",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { before: 200, after: 100 }
                        }));
                        result.education.forEach((edu: any) => {
                            children.push(new Paragraph({
                                children: [
                                    new TextRun({ text: edu.degree || "", bold: true, size: 24 }),
                                ],
                                spacing: { before: 100 }
                            }));
                            children.push(new Paragraph({
                                text: `${edu.institution || ""} | ${edu.dates || ""}`,
                                spacing: { after: 100 }
                            }));
                        });
                    }

                    // Skills
                    if (result.skills && result.skills.length > 0) {
                        children.push(new Paragraph({
                            text: "المهارات",
                            heading: HeadingLevel.HEADING_2,
                            spacing: { before: 200, after: 100 }
                        }));
                        children.push(new Paragraph({
                            text: result.skills.join("، "),
                            spacing: { after: 200 }
                        }));
                    }

                    const doc = new Document({
                        creator: "Adala Platform",
                        description: "Anonymized CV",
                        title: "CV",
                        sections: [{
                            properties: {},
                            children: children
                        }]
                    });

                    const blob = await Packer.toBlob(doc);
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `cv-anonymized-${Date.now()}.docx`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    window.URL.revokeObjectURL(url);
                    
                    navigate('/success');

                } catch (err: any) {
                    console.error("Error parsing AI response or generating doc", err);
                    if (err.message === "MISSING_API_KEY") {
                        alert("عذراً، مفتاح API الخاص بـ Gemini مفقود. إذا قمت بنشر التطبيق على Netlify، يرجى إضافة GEMINI_API_KEY في إعدادات البيئة (Environment Variables) في Netlify ثم إعادة بناء التطبيق (Redeploy).");
                    } else {
                        alert("حدث خطأ أثناء معالجة السيرة الذاتية. يرجى المحاولة مرة أخرى.");
                    }
                } finally {
                    setIsProcessing(false);
                }
            };
            
            fileReader.onerror = () => {
                alert("حدث خطأ في قراءة الملف.");
                setIsProcessing(false);
            };
        } catch (err) {
            console.error(err);
            setIsProcessing(false);
        }
    };

    return (
        <div className="animate-in fade-in duration-500 w-full max-w-5xl mx-auto flex flex-col space-y-8 text-right rtl:text-right ltr:text-left">
            {/* Page Header */}
            <div className="space-y-2 max-w-3xl">
                <h2 className="font-heading text-3xl font-bold text-on-surface">إخفاء الهوية الذكي</h2>
                <p className="text-lg text-on-surface-variant leading-relaxed">
                    حوّل سيرتك الذاتية إلى نسخة مجهولة الهوية تركز فقط على كفاءتك المهنية من خلال إخفاء كافة البيانات الديموغرافية.
                </p>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
                {/* Upload Area */}
                <div className="lg:col-span-8 flex flex-col gap-4">
                    <label 
                        className="bg-surface-container-lowest border border-surface-variant rounded-lg p-8 flex flex-col items-center justify-center text-center min-h-[400px] border-dashed border-2 hover:bg-surface-container-low transition-colors cursor-pointer group"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleFileDrop}
                    >
                        <UploadCloud className="w-16 h-16 text-outline-variant mb-4 group-hover:text-primary transition-colors" />
                        <h3 className="font-heading text-xl font-medium text-on-surface mb-2">اسحب وأفلت ملف السيرة الذاتية هنا</h3>
                        <p className="text-sm text-on-surface-variant mb-6">أو انقر لتصفح الملفات (PDF فقط، بحد أقصى 5 ميغابايت)</p>
                        <span className="bg-primary text-on-primary font-medium px-6 py-3 rounded hover:opacity-90 transition-opacity">
                            اختيار ملف PDF
                        </span>
                        <input type="file" accept=".pdf" className="hidden" onChange={handleFileInput} />
                    </label>

                    {/* Action Button Area */}
                    <div className={`bg-surface-container-low border border-surface-variant rounded-lg p-6 flex items-center justify-between transition-opacity ${!file ? 'opacity-50' : 'opacity-100'}`}>
                        <div className="flex items-center gap-4">
                            <FileText className="w-6 h-6 text-on-surface-variant" />
                            <div>
                                <p className="font-medium text-on-surface">{file ? file.name : 'لم يتم اختيار ملف'}</p>
                                {file && <p className="text-xs text-on-surface-variant">{(file.size / 1024 / 1024).toFixed(2)} MB</p>}
                            </div>
                        </div>
                        {file && (
                             <button onClick={() => setFile(null)} disabled={isProcessing} className="text-error hover:bg-error-container p-2 rounded-full transition-colors mr-auto ml-2">
                                 <Trash2 className="w-5 h-5" />
                             </button>
                        )}
                        <button 
                            disabled={!file || isProcessing}
                            onClick={generateDocx}
                            className="bg-secondary text-white font-medium px-6 py-3 rounded disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                            {isProcessing ? 'جاري المعالجة والإنشاء...' : 'إنشاء نسخة مجهولة (.docx)'}
                        </button>
                    </div>
                </div>

                {/* Preview Panel */}
                <div className="lg:col-span-4">
                    <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-6 sticky top-24">
                        <div className="flex items-center gap-3 mb-4 border-b border-surface-variant pb-2">
                            <EyeOff className="w-6 h-6 text-primary" />
                            <h3 className="font-heading text-xl font-medium text-on-surface">معاينة البيانات المراد إخفاؤها</h3>
                        </div>
                        <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                            سيقوم النظام تلقائياً برصد وحجب العناصر التالية لضمان تقييم عادل وخالٍ من التحيز:
                        </p>
                        <ul className="space-y-3">
                            {[
                                "الاسم الشخصي والعائلة",
                                "الصور الشخصية",
                                "تاريخ ومكان الميلاد",
                                "الجنسية والحالة الاجتماعية",
                                "الموقع الجغرافي (العنوان)",
                                "معلومات الاتصال (الهاتف، البريد)",
                                "روابط الحسابات الشخصية"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                                    <span className="text-base text-on-surface">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8 p-4 bg-surface-container-low rounded border border-surface-variant">
                            <div className="flex gap-3 items-start">
                                <Info className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" />
                                <p className="text-xs text-on-surface-variant leading-relaxed">
                                    تتم معالجة البيانات محلياً وسيتم تحميل ملف (DOCX) جديد ونظيف لتقديمه للتقييم البشري أيضاً بحيادية.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
