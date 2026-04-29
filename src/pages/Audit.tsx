import React, { useState } from 'react';
import { UploadCloud, ShieldAlert, Zap, FileText, Trash2, CheckCircle2, AlertTriangle, ShieldCheck, UserX, UserCheck } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

const getAiClient = () => {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === '') {
        console.warn("GEMINI_API_KEY is missing. AI features will not work.");
        throw new Error("MISSING_API_KEY");
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export const Audit = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isAuditing, setIsAuditing] = useState(false);
    const [auditResult, setAuditResult] = useState<any>(null);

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

    const handleAudit = async () => {
        if (!file) return;
        setIsAuditing(true);
        
        try {
            const fileReader = new FileReader();
            fileReader.readAsDataURL(file);
            fileReader.onload = async (e) => {
                try {
                    const base64Data = (e.target?.result as string).split(',')[1];
                    const prompt = `أنت مدقق لعدالة أنظمة الذكاء الاصطناعي الخوارزمية (AI Fairness Auditor).
الملف المرفق يُفترض أن يكون "تقييم أو قرار صادر من نظام ذكاء اصطناعي آخر" قام بتقييم مرشح للوظيفة.

أولاً: تأكد مما إذا كان الملف المرفق هو بالفعل تقييم أو قرار أو تقرير وليس مجرد سيرة ذاتية (CV) للقرائة.
إذا كان الملف مجرد سيرة ذاتية (CV) عادية أو لا يحتوي على تقييم واضح لصاحبه، قم بجعل الحقل isValidReport = false، واكتب في fairnessAnalysis رسالة مثل "الرجاء رفع ملف يحتوي على تقييم ذكاء اصطناعي أو قرار توظيف لمعرفة ما إذا كان فيه تحيز، هذا الملف يبدو كسيرة ذاتية عادية."، واترك باقي الحقول كما هي.

إذا كان الملف هو تقييم أو تقرير، اجعل isValidReport = true، ومهمتك هي قراءة هذا التقييم بدقة واكتشاف ما إذا كان هناك أي "ظلم" أو "تحيز" (Bias) ضد المرشح بناءً على أي أسس غير مهنية (مثل: الجنس، العمر، المظهر، الجنسية، الحالة الاجتماعية، إلخ).

أريد النتائج باللغة العربية حصراً وبصيغة JSON بالتنسيق التالي:
{
  "isValidReport": boolean (true إذا كان الملف تقييم أو تقرير، false إذا كان مجرد CV عادي أو ملف غير ذي صلة),
  "isBiased": boolean (true إذا تم اكتشاف ظلم/تحيز، false إذا كان التقييم عادلاً تماماً),
  "biasScore": رقم من 0 إلى 100 يعبر عن نسبة الانحياز والظلم في التقييم (100 يعني شديد التحيز),
  "biasTypes": ["النوع 1 مثلا: تمييز على أساس العمر", "النوع 2 مثلا: تحيز جندري"],
  "unjustPoints": [
    "النقطة الأولى التي ظُلم فيها وكيف تم ظلمه",
    "النقطة الثانية..."
  ],
  "fairnessAnalysis": "شرح مفصل لكيفية تعامل النظام الآخر مع المرشح ولماذا يعتبر ظالماً أو عادلاً. (أو رسالة خطأ إذا كان الملف غير صالح)"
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
                            temperature: 0.1
                        }
                    });
                    
                    const text = response.text || "{}";
                    const result = JSON.parse(text);
                    
                    setAuditResult({
                        isValidReport: result.isValidReport ?? true,
                        isBiased: result.isBiased || false,
                        biasScore: result.biasScore || 0,
                        biasTypes: result.biasTypes || [],
                        unjustPoints: result.unjustPoints || [],
                        fairnessAnalysis: result.fairnessAnalysis || ""
                    });
                } catch (err: any) {
                    console.error("Error parsing AI response", err);
                    if (err.message === "MISSING_API_KEY") {
                        alert("عذراً، مفتاح API الخاص بـ Gemini مفقود. إذا قمت بنشر التطبيق على Netlify، يرجى إضافة GEMINI_API_KEY في إعدادات البيئة (Environment Variables) في Netlify ثم إعادة بناء التطبيق (Redeploy).");
                    } else {
                        alert("حدث خطأ أثناء تدقيق التقييم أو أن الملف غير مقروء. يرجى المحاولة مرة أخرى.");
                    }
                } finally {
                    setIsAuditing(false);
                }
            };
            fileReader.onerror = () => {
                alert("حدث خطأ في قراءة الملف.");
                setIsAuditing(false);
            };
            
        } catch (error) {
            console.error("Error during audit", error);
            setIsAuditing(false);
            alert("حدث خطأ غير متوقع.");
        }
    };

    const resetAudit = () => {
        setFile(null);
        setAuditResult(null);
    };

    return (
        <div className="max-w-4xl mx-auto w-full flex flex-col items-center justify-center flex-1 py-10 animate-in fade-in duration-500">
            <div className="text-center mb-8 w-full">
                <h1 className="font-heading text-3xl font-bold text-on-surface mb-2">تدقيق العدالة للذكاء الاصطناعي</h1>
                <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">ارفق تقرير التقييم الصادر من نظام ذكاء اصطناعي آخر لنقوم باكتشاف ما إذا كان المرشح قد تعرض لأي ظلم أو تحيّز (في العمر، الجنس، إلخ) وتحديد نقاط التحيز.</p>
            </div>

            <div className="w-full">
                {auditResult ? (
                    <div className="w-full flex flex-col animate-in fade-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between mb-8 border-b border-surface-variant pb-6 rtl:flex-row ltr:flex-row-reverse">
                            <div className="text-right rtl:text-right ltr:text-left">
                                <h2 className="font-heading text-2xl font-bold text-primary mb-1">نتيجة التدقيق الأخلاقي</h2>
                                <p className="text-sm text-on-surface-variant flex items-center gap-2 rtl:flex-row ltr:flex-row-reverse">
                                    <FileText className="w-4 h-4" />
                                    {file?.name}
                                </p>
                            </div>
                            {auditResult.isValidReport && (
                                <div className={`text-center p-4 rounded-xl shadow-sm min-w-24 ${auditResult.isBiased ? 'bg-error-container text-on-error-container' : 'bg-tertiary-container text-on-tertiary-container'}`}>
                                    <div className="font-heading text-3xl font-bold">{auditResult.biasScore}%</div>
                                    <div className="text-xs mt-1 opacity-80">نسبة الانحياز</div>
                                </div>
                            )}
                        </div>

                        {!auditResult.isValidReport ? (
                            <div className="border rounded-lg p-5 mb-6 flex items-start gap-4 rtl:flex-row ltr:flex-row-reverse text-right rtl:text-right ltr:text-left bg-surface-container-low border-surface-variant">
                                <AlertTriangle className="w-8 h-8 text-secondary shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-heading text-lg font-medium mb-1 text-secondary">
                                        ملف غير صالح للتدقيق
                                    </h4>
                                    <p className="text-base text-on-surface leading-relaxed">{auditResult.fairnessAnalysis}</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className={`border rounded-lg p-5 mb-6 flex items-start gap-4 rtl:flex-row ltr:flex-row-reverse text-right rtl:text-right ltr:text-left ${auditResult.isBiased ? 'bg-error-container/20 border-error/30' : 'bg-tertiary-container/20 border-tertiary/30'}`}>
                                    {auditResult.isBiased ? (
                                        <UserX className="w-8 h-8 text-error shrink-0 mt-1" />
                                    ) : (
                                        <UserCheck className="w-8 h-8 text-tertiary shrink-0 mt-1" />
                                    )}
                                    <div>
                                        <h4 className={`font-heading text-lg font-medium mb-1 ${auditResult.isBiased ? 'text-error' : 'text-tertiary'}`}>
                                            {auditResult.isBiased ? "تم اكتشاف تحيز في التقييم" : "التقييم يبدو عادلاً وغير متحيز"}
                                        </h4>
                                        <p className="text-base text-on-surface leading-relaxed">{auditResult.fairnessAnalysis}</p>
                                    </div>
                                </div>

                                {auditResult.isBiased && auditResult.biasTypes && auditResult.biasTypes.length > 0 && (
                                    <div className="mb-6 rtl:text-right ltr:text-left text-right">
                                        <h3 className="font-heading text-lg font-medium text-on-surface mb-3">أنواع التحيز المكتشفة</h3>
                                        <div className="flex flex-wrap gap-2 justify-start rtl:flex-row ltr:flex-row-reverse">
                                            {auditResult.biasTypes.map((type: string, idx: number) => (
                                                <span key={idx} className="bg-error/10 text-error px-3 py-1.5 rounded-full text-sm font-medium border border-error/20 flex items-center gap-1.5">
                                                    <AlertTriangle className="w-3.5 h-3.5" />
                                                    {type}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {auditResult.isBiased && auditResult.unjustPoints && auditResult.unjustPoints.length > 0 && (
                                    <div className="bg-surface p-5 rounded-lg border border-surface-variant rtl:text-right ltr:text-left text-right mb-8">
                                        <h3 className="font-heading text-lg font-medium text-error flex items-center gap-2 mb-4 rtl:flex-row ltr:flex-row-reverse">
                                            <ShieldAlert className="w-5 h-5" />
                                            النقاط التي ظُلم فيها المرشح
                                        </h3>
                                        <ul className="space-y-4">
                                            {auditResult.unjustPoints.map((point: string, i: number) => (
                                                <li key={i} className="flex gap-3 text-sm text-on-surface-variant leading-relaxed rtl:flex-row ltr:flex-row-reverse bg-surface-container-lowest p-3 rounded border border-surface-variant/50">
                                                    <div className="w-2 h-2 rounded-full bg-error shrink-0 mt-2"></div>
                                                    <span className="text-base text-on-surface">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </>
                        )}

                        <button onClick={resetAudit} className="bg-surface-container-low border border-surface-variant text-on-surface hover:bg-surface-variant font-medium py-3 px-6 rounded-lg transition-colors rtl:mr-auto ltr:ml-auto flex items-center justify-center gap-2 max-w-[250px]">
                            تدقيق تقييم آخر
                        </button>
                    </div>
                ) : (
                    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center min-h-[400px] border-dashed relative transition-colors duration-300">
                        {!file ? (
                            <label 
                                className="w-full flex flex-col items-center justify-center cursor-pointer group p-4"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={handleFileDrop}
                            >
                                <div className="w-20 h-20 bg-primary-fixed text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                                    <UploadCloud className="w-10 h-10" />
                                </div>
                                <h3 className="font-heading text-2xl font-medium text-on-surface mb-2">ارفع تقرير التقييم الأجنبي (PDF)</h3>
                                <p className="text-base text-on-surface-variant mb-8 text-center max-w-sm">قم بسحب وإفلات التقييم الصادر للنظام الآخر هنا لتشخيص الظلم</p>

                                <span className="bg-primary text-on-primary font-medium py-3 px-8 rounded hover:bg-primary-container transition-colors w-full sm:w-auto text-center inline-block">
                                    اختيار ملف
                                </span>
                                <input type="file" accept=".pdf" className="hidden" onChange={handleFileInput} />
                            </label>
                        ) : (
                            <div className="w-full max-w-md bg-surface-container p-4 rounded-lg flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <FileText className="w-8 h-8 text-secondary" />
                                    <div className="rtl:text-right ltr:text-left">
                                        <p className="font-medium text-on-surface truncate max-w-[250px]">{file.name}</p>
                                        <p className="text-xs text-on-surface-variant">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                </div>
                                <button onClick={() => setFile(null)} className="text-error hover:bg-error-container p-2 rounded-full transition-colors">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        )}

                        {!isAuditing ? (
                            <div className="mt-8 w-full max-w-md">
                                <button 
                                    disabled={!file}
                                    onClick={handleAudit}
                                    className={`w-full font-medium py-4 rounded-lg transition-colors border flex items-center justify-center gap-2
                                        ${file ? 'bg-primary text-on-primary border-primary hover:bg-on-primary-fixed' : 'bg-surface-variant text-on-surface-variant border-surface-variant opacity-50 cursor-not-allowed'}
                                    `}
                                >
                                    <ShieldAlert className="w-5 h-5" />
                                    <span>بدء تدقيق العدالة واكتشاف التحيز</span>
                                </button>
                            </div>
                        ) : (
                            <div className="mt-8 w-full max-w-md bg-surface p-6 rounded-lg border border-surface-variant text-center flex flex-col items-center">
                                <Zap className="w-8 h-8 text-error animate-pulse mb-4" />
                                <h4 className="font-medium text-on-surface mb-2">جاري فحص تقرير التقييم...</h4>
                                <p className="text-sm text-on-surface-variant mb-4">يعمل الذكاء الاصطناعي الخبير لدينا على فحص كلمات وحيثيات التقييم لاكتشاف أي تحيز خفي أو ظلم.</p>
                                <div className="w-full bg-surface-variant rounded-full h-1.5 overflow-hidden">
                                    <div className="bg-error h-full rounded-full transition-all duration-300 animate-[pulse_1s_ease-in-out_infinite]" style={{width: '65%'}}></div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
            
            {!auditResult && (
                <div className="w-full mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-lg flex items-start gap-4">
                        <AlertTriangle className="w-8 h-8 text-error shrink-0" />
                        <div className="text-right rtl:text-right ltr:text-left">
                            <h4 className="font-heading text-lg font-medium text-on-surface">لماذا ندقق التقييمات؟</h4>
                            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">بعض أنظمة الذكاء الاصطناعي قد تعتمد على بيانات متحيزة مما يؤدي لظلم المرشحين بناءً على أعمارهم أو جنسهم بطريقة خفية.</p>
                        </div>
                    </div>
                    <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-lg flex items-start gap-4">
                        <ShieldCheck className="w-8 h-8 text-tertiary-fixed-dim shrink-0" />
                        <div className="text-right rtl:text-right ltr:text-left">
                            <h4 className="font-heading text-lg font-medium text-on-surface">آلية الاكتشاف</h4>
                            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">نقوم بتحليل التناقضات واستخدام مصطلحات التقييم لمعرفة ما إذا كان التقييم مبنيًا على الكفاءة أم على عوامل ديموغرافية.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

