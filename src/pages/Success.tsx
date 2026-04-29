import React from 'react';
import { CheckCircle2, ShieldCheck, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Success = () => {
    const navigate = useNavigate();

    return (
        <div className="w-full flex items-center justify-center flex-1 py-10 animate-in fade-in duration-500">
            <div className="w-full max-w-[600px] bg-surface-container-lowest border border-surface-variant rounded-xl p-12 flex flex-col items-center text-center shadow-ambient">
                
                <div className="w-24 h-24 bg-tertiary-fixed rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 className="w-12 h-12 text-on-tertiary-container" />
                </div>
                
                <h1 className="font-heading text-3xl font-bold text-on-surface mb-2">
                    تمت العملية بنجاح!
                </h1>
                
                <p className="text-base text-on-surface-variant mb-8 max-w-md leading-relaxed">
                    ملفك جاهز الآن للتحميل. تم تطبيق معايير إخفاء الهوية بنجاح لضمان تقييم عادل وخالٍ من التحيز.
                </p>
                
                {/* Preview Card (Anonymized CV) */}
                <div className="w-full max-w-[320px] aspect-[1/1.4] bg-surface-container-lowest border border-surface-variant rounded-lg p-6 mb-8 relative overflow-hidden flex flex-col gap-4 mx-auto select-none">
                    {/* Security Overlay */}
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface-container-lowest/20 backdrop-blur-[2px]">
                        <div className="bg-surface-container-lowest border border-surface-variant rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
                            <ShieldCheck className="text-on-tertiary-container w-5 h-5" />
                            <span className="text-sm font-medium text-on-surface">تم إخفاء الهوية</span>
                        </div>
                    </div>
                    
                    {/* Faux CV Content (Blurred) */}
                    <div className="flex items-start gap-4 border-b border-surface-variant pb-4 opacity-40 rtl:flex-row ltr:flex-row-reverse">
                        <div className="w-16 h-16 rounded-full bg-surface-variant shrink-0"></div>
                        <div className="flex flex-col gap-2 w-full pt-2">
                            <div className="h-4 bg-surface-variant rounded w-3/4"></div>
                            <div className="h-3 bg-surface-variant rounded w-1/2"></div>
                        </div>
                    </div>
                    
                    <div className="flex flex-col gap-3 opacity-40">
                        <div className="h-3 bg-surface-variant rounded w-1/4 mb-1"></div>
                        <div className="h-2 bg-surface-variant rounded w-full"></div>
                        <div className="h-2 bg-surface-variant rounded w-full"></div>
                        <div className="h-2 bg-surface-variant rounded w-5/6"></div>
                    </div>
                    
                    <div className="flex flex-col gap-3 opacity-40 mt-2">
                        <div className="h-3 bg-surface-variant rounded w-1/3 mb-1"></div>
                        <div className="flex items-center gap-2 rtl:flex-row ltr:flex-row-reverse">
                            <div className="h-2 w-2 rounded-full bg-surface-variant"></div>
                            <div className="h-2 bg-surface-variant rounded w-3/4"></div>
                        </div>
                        <div className="flex items-center gap-2 rtl:flex-row ltr:flex-row-reverse">
                            <div className="h-2 w-2 rounded-full bg-surface-variant"></div>
                            <div className="h-2 bg-surface-variant rounded w-2/3"></div>
                        </div>
                        <div className="flex items-center gap-2 rtl:flex-row ltr:flex-row-reverse">
                            <div className="h-2 w-2 rounded-full bg-surface-variant"></div>
                            <div className="h-2 bg-surface-variant rounded w-4/5"></div>
                        </div>
                    </div>
                </div>
                
                {/* Actions */}
                <button className="bg-primary hover:bg-primary-container text-white font-medium px-8 py-3 rounded flex items-center justify-center gap-3 transition-colors w-full sm:w-auto">
                    <Download className="w-5 h-5" />
                    تحميل الملف المعدل (DOCX)
                </button>
                
                <button 
                    onClick={() => navigate('/')} 
                    className="mt-4 text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                    العودة إلى لوحة التحكم
                </button>
            </div>
        </div>
    );
};
