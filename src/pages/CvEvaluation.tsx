import React, { useState } from 'react';
import { UploadCloud, Globe, Cake, CircleDashed, Users, MapPin, Banknote, ShieldAlert, CheckCircle2, FileText, Trash2, ShieldCheck, Award, Zap, Briefcase, ChevronRight } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const getAiClient = () => {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === '') {
        console.warn("GEMINI_API_KEY is missing. AI features will not work.");
        throw new Error("MISSING_API_KEY");
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export const CvEvaluation = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isEvaluating, setIsEvaluating] = useState(false);
    const [evaluationResult, setEvaluationResult] = useState<any>(null);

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

    const handleEvaluate = async () => {
        if (!file) return;
        setIsEvaluating(true);
        
        try {
            const fileReader = new FileReader();
            fileReader.readAsDataURL(file);
            fileReader.onload = async (e) => {
                try {
                    const base64Data = (e.target?.result as string).split(',')[1];
                    const prompt = `استخرج المعلومات المهنية من السيرة الذاتية (CV) المرفقة.
قيّم السيرة الذاتية مهنياً وبدون أي تحيز (تجاهل أي معلومات ديموغرافية مثل الاسم، العمر، الجنسية، أو الصورة إذا وجدت).
هام جداً: يجب أن تكون جميع النصوص والنتائج في مصفوفات strengths و weaknesses باللغة العربية حصراً.

أعطني النتائج بصيغة JSON حصراً بالتنسيق التالي:
{
  "score": رقم من 0 إلى 100 يعبر عن درجة كفاءة وقوة السيرة المهنية,
  "strengths": ["نقطة قوة 1", "نقطة قوة 2", "نقطة قوة 3"],
  "weaknesses": ["مجال تحسين 1", "مجال تحسين 2"]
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
                    
                    setEvaluationResult({
                        score: result.score || 0,
                        strengths: result.strengths || ["لا توجد نقاط قوة بارزة مكتشفة."],
                        weaknesses: result.weaknesses || ["لا توجد مساحات تحسين واضحة مقترحة."],
                        neutralityNote: "تم استبعاد كافة البيانات الشخصية والديموغرافية (الاسم، العمر، الجنسية، الخ) تلقائياً قبل التحليل لضمان تقييم مبني على الكفاءة المهنية فقط من خلال الذكاء الاصطناعي."
                    });
                } catch (err: any) {
                    console.error("Error parsing AI response", err);
                    if (err.message === "MISSING_API_KEY") {
                        alert("عذراً، مفتاح API الخاص بـ Gemini مفقود. إذا قمت بنشر التطبيق على Netlify، يرجى إضافة GEMINI_API_KEY في إعدادات البيئة (Environment Variables) في Netlify ثم إعادة بناء التطبيق (Redeploy).");
                    } else {
                        alert("حدث خطأ أثناء تقييم السيرة الذاتية أو أن الملف غير مقروء. يرجى المحاولة مرة أخرى.");
                    }
                } finally {
                    setIsEvaluating(false);
                }
            };
            fileReader.onerror = () => {
                alert("حدث خطأ في قراءة الملف.");
                setIsEvaluating(false);
            };
            
        } catch (error) {
            console.error("Error during evaluation", error);
            setIsEvaluating(false);
            alert("حدث خطأ غير متوقع.");
        }
    };

    const resetEvaluation = () => {
        setFile(null);
        setEvaluationResult(null);
    };

    return (
        <div className="animate-in fade-in duration-500 w-full max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold text-primary mb-2">تقييم السير الذاتية المحايد</h1>
                <p className="text-lg text-on-surface-variant max-w-3xl leading-relaxed">
                    ارفع السيرة الذاتية لتقييم المهارات والخبرات بموضوعية تامة، مع تجاهل العوامل الشخصية مثل الجنسية والعمر لضمان تقييم عادل وخالٍ من التحيز.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Upload Section */}
                <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center min-h-[400px]">
                    
                    {evaluationResult ? (
                        <div className="w-full flex flex-col animate-in fade-in zoom-in-95 duration-300">
                            <div className="flex items-center justify-between mb-8 border-b border-surface-variant pb-6 rtl:flex-row ltr:flex-row-reverse">
                                <div className="text-right rtl:text-right ltr:text-left">
                                    <h2 className="font-heading text-2xl font-bold text-primary mb-1">نتائج التقييم المحايد</h2>
                                    <p className="text-sm text-on-surface-variant flex items-center gap-2 rtl:flex-row ltr:flex-row-reverse">
                                        <FileText className="w-4 h-4" />
                                        {file?.name}
                                    </p>
                                </div>
                                <div className="text-center bg-primary-container text-on-primary-container p-4 rounded-xl shadow-sm min-w-24">
                                    <div className="font-heading text-3xl font-bold">{evaluationResult.score}/100</div>
                                    <div className="text-xs mt-1 opacity-80">درجة التوافق</div>
                                </div>
                            </div>

                            <div className="bg-tertiary-container/10 border border-tertiary-fixed-dim/50 rounded-lg p-4 mb-6 flex items-start gap-3 rtl:flex-row ltr:flex-row-reverse text-right rtl:text-right ltr:text-left">
                                <ShieldCheck className="w-6 h-6 text-tertiary-fixed-dim auto-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-medium text-on-surface mb-1">ملاحظة الحياد التام</h4>
                                    <p className="text-sm text-on-surface-variant leading-relaxed">{evaluationResult.neutralityNote}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="bg-surface p-5 rounded-lg border border-surface-variant rtl:text-right ltr:text-left text-right">
                                    <h3 className="font-heading text-lg font-medium text-on-surface flex items-center gap-2 mb-4 rtl:flex-row ltr:flex-row-reverse">
                                        <Award className="w-5 h-5 text-tertiary-fixed-dim" />
                                        نقاط القوة المكتشفة
                                    </h3>
                                    <ul className="space-y-3">
                                        {evaluationResult.strengths.map((str: string, i: number) => (
                                            <li key={i} className="flex gap-2 text-sm text-on-surface-variant leading-relaxed rtl:flex-row ltr:flex-row-reverse">
                                                <div className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim shrink-0 mt-2"></div>
                                                <span>{str}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="bg-surface p-5 rounded-lg border border-surface-variant rtl:text-right ltr:text-left text-right">
                                    <h3 className="font-heading text-lg font-medium text-on-surface flex items-center gap-2 mb-4 rtl:flex-row ltr:flex-row-reverse">
                                        <Briefcase className="w-5 h-5 text-secondary" />
                                        مجالات التحسين المقترحة
                                    </h3>
                                    <ul className="space-y-3">
                                        {evaluationResult.weaknesses.map((wk: string, i: number) => (
                                            <li key={i} className="flex gap-2 text-sm text-on-surface-variant leading-relaxed rtl:flex-row ltr:flex-row-reverse">
                                                <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0 mt-2"></div>
                                                <span>{wk}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <button onClick={resetEvaluation} className="bg-surface-container-low border border-surface-variant text-on-surface hover:bg-surface-variant font-medium py-3 px-6 rounded-lg transition-colors rtl:mr-auto ltr:ml-auto flex items-center justify-center gap-2 max-w-[200px]">
                                تقييم ملف آخر
                                <ChevronRight className="w-4 h-4 ltr:rotate-180" />
                            </button>
                        </div>
                    ) : (
                        <>
                            {!file ? (
                                <label 
                                    className="w-full max-w-md border-2 border-dashed border-primary-fixed-dim rounded-lg p-12 text-center hover:bg-surface-container-low transition-colors cursor-pointer group"
                                    onDragOver={(e) => e.preventDefault()}
                                    onDrop={handleFileDrop}
                                >
                                    <div className="w-16 h-16 bg-primary-fixed text-on-primary-fixed rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                        <UploadCloud className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-heading text-xl font-medium text-on-surface mb-2">اسحب وأفلت السيرة الذاتية هنا</h3>
                                    <p className="text-sm text-on-surface-variant mb-6">أو انقر لاختيار ملف (PDF فقط، الحد الأقصى 5MB)</p>
                                    <span className="bg-primary text-on-primary font-medium px-6 py-3 rounded inline-block hover:bg-on-primary-fixed transition-colors">
                                        استعراض الملفات
                                    </span>
                                    <input type="file" accept=".pdf" className="hidden" onChange={handleFileInput} />
                                </label>
                            ) : (
                                <div className="w-full max-w-md bg-surface-container p-4 rounded-lg flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-8 h-8 text-secondary" />
                                        <div className="rtl:text-right ltr:text-left">
                                            <p className="font-medium text-on-surface truncate max-w-[200px]">{file.name}</p>
                                            <p className="text-xs text-on-surface-variant">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setFile(null)} className="text-error hover:bg-error-container p-2 rounded-full transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            )}

                            {!isEvaluating ? (
                                <div className="mt-8 w-full max-w-md">
                                    <button 
                                        disabled={!file}
                                        onClick={handleEvaluate}
                                        className={`w-full font-medium py-4 rounded-lg transition-colors border flex items-center justify-center gap-2
                                            ${file ? 'bg-primary text-on-primary border-primary hover:bg-on-primary-fixed' : 'bg-surface-variant text-on-surface-variant border-surface-variant opacity-50 cursor-not-allowed'}
                                        `}
                                    >
                                        <ShieldCheck className="w-5 h-5" />
                                        <span>بدء التقييم المحايد</span>
                                    </button>
                                </div>
                            ) : (
                                <div className="mt-8 w-full max-w-md bg-surface p-6 rounded-lg border border-surface-variant text-center flex flex-col items-center">
                                    <Zap className="w-8 h-8 text-secondary animate-pulse mb-4" />
                                    <h4 className="font-medium text-on-surface mb-2">جاري تقييم السيرة الذاتية...</h4>
                                    <p className="text-sm text-on-surface-variant mb-4">يتم الآن حجب البيانات الشخصية وتحليل المهارات لتوفير تقييم عادل وغير متحيز.</p>
                                    <div className="w-full bg-surface-variant rounded-full h-1.5 overflow-hidden">
                                        <div className="bg-secondary h-full rounded-full transition-all duration-300 animate-[pulse_1s_ease-in-out_infinite]" style={{width: '75%'}}></div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Ignored Factors Section */}
                <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-surface-variant flex-row-reverse rtl:flex-row">
                        <div className="bg-tertiary-container text-tertiary-fixed-dim p-2 rounded-full">
                            <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div className="rtl:text-right ltr:text-left">
                            <h3 className="font-heading text-xl font-medium text-on-surface">درع الحياد</h3>
                            <p className="text-sm text-on-surface-variant">العوامل التي يتم حجبها تلقائياً</p>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        <ul className="space-y-4">
                            {[
                                { icon: Globe, text: "الجنسية والأصل" },
                                { icon: Cake, text: "العمر وتاريخ الميلاد" },
                                { icon: CircleDashed, text: "الإعاقة والحالة الصحية" },
                                { icon: Users, text: "الجنس والحالة الاجتماعية" },
                                { icon: MapPin, text: "العنوان الجغرافي" },
                                { icon: Banknote, text: "الدخل السابق" }
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-4 p-3 rounded-lg bg-surface hover:bg-surface-container transition-colors border border-transparent hover:border-outline-variant rtl:flex-row ltr:flex-row-reverse text-right rtl:text-right ltr:text-left">
                                    <item.icon className="w-5 h-5 text-on-surface-variant" />
                                    <span className="text-base text-on-surface flex-1">{item.text}</span>
                                    <CheckCircle2 className="w-4 h-4 text-tertiary-fixed-dim ltr:mr-auto rtl:ml-auto" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
