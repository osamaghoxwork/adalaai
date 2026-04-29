import React from 'react';
import { Rocket, ShieldCheck, BarChart4, UserSearch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-stack-lg max-w-5xl mx-auto py-stack-lg animate-in fade-in duration-500 w-full">
            {/* Hero Section */}
            <section className="mb-stack-lg text-right">
                <h1 className="font-heading text-4xl lg:text-5xl font-bold text-on-surface mb-stack-md max-w-3xl leading-tight">
                    مرحباً بك في عدالة - نحو توظيف أكثر إنصافاً
                </h1>
                <p className="text-lg text-on-surface-variant max-w-2xl mb-stack-lg leading-relaxed">
                    منصة متقدمة لتقييم السير الذاتية وتدقيق نماذج الذكاء الاصطناعي لضمان بيئة عمل خالية من التحيز وتعزيز الشفافية الخوارزمية.
                </p>
                <div className="flex gap-4 justify-start flex-row-reverse">
                    <button onClick={() => navigate('/cv-evaluation')} className="bg-primary text-on-primary font-medium px-6 py-3 rounded flex items-center gap-2 transition-opacity hover:opacity-90">
                        <Rocket className="w-5 h-5" />
                        ابدأ التقييم
                    </button>
                    <button onClick={() => navigate('/about')} className="border border-secondary text-secondary font-medium px-6 py-3 rounded flex items-center gap-2 transition-colors hover:bg-surface-container-low">
                        تعرف المزيد
                    </button>
                </div>
            </section>

            {/* Bento Grid Features */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div onClick={() => navigate('/cv-evaluation')} className="bg-surface-container-lowest border border-surface-variant rounded-xl p-6 flex flex-col items-start text-right transition-transform hover:-translate-y-1 hover:shadow-ambient group cursor-pointer">
                    <div className="bg-primary-fixed text-on-primary-fixed p-3 rounded-full mb-4 group-hover:scale-110 transition-transform">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-xl font-medium text-on-surface mb-2">التقييم المحايد</h3>
                    <p className="text-sm text-on-surface-variant flex-1 leading-relaxed">
                        تحليل السير الذاتية باستخدام معايير موحدة ومجردة من المؤشرات الديموغرافية لضمان تقييم مبني على الكفاءة فقط.
                    </p>
                </div>

                {/* Card 2 */}
                <div onClick={() => navigate('/audit')} className="bg-surface-container-lowest border border-surface-variant rounded-xl p-6 flex flex-col items-start text-right transition-transform hover:-translate-y-1 hover:shadow-ambient md:col-span-2 cursor-pointer group">
                    <div className="flex w-full justify-between items-start mb-4 flex-row-reverse">
                        <div className="bg-secondary-fixed text-on-secondary-fixed p-3 rounded-full group-hover:scale-110 transition-transform">
                            <BarChart4 className="w-8 h-8" />
                        </div>
                        <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" />
                            موثق
                        </span>
                    </div>
                    <h3 className="font-heading text-xl font-medium text-on-surface mb-2 w-full text-right">تدقيق عدالة الذكاء الاصطناعي</h3>
                    <p className="text-sm text-on-surface-variant mb-6 w-full text-right leading-relaxed">
                        أدوات متقدمة لفحص النماذج الخوارزمية واكتشاف التحيزات المحتملة قبل تطبيقها في عمليات التوظيف. نقيس الشفافية والإنصاف بمقاييس دقيقة.
                    </p>
                    {/* Mini visualization placeholder */}
                    <div className="w-full mt-auto pt-4 border-t border-surface-variant flex gap-8 justify-end">
                        <div className="text-right">
                            <div className="text-xs text-on-surface-variant">درجة الإنصاف</div>
                            <div className="font-heading text-2xl font-medium text-on-surface">94%</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-on-surface-variant">الشفافية</div>
                            <div className="font-heading text-2xl font-medium text-on-surface">98%</div>
                        </div>
                    </div>
                </div>

                {/* Card 3 */}
                <div onClick={() => navigate('/anonymization')} className="bg-primary-container text-on-primary-container rounded-xl p-6 flex flex-col items-start text-right transition-transform hover:-translate-y-1 hover:shadow-ambient md:col-span-3 lg:col-span-1 border border-transparent cursor-pointer group">
                    <div className="bg-surface-tint/20 text-white p-3 rounded-full mb-4 group-hover:scale-110 transition-transform">
                        <UserSearch className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-xl font-medium text-white mb-2">إخفاء الهوية الذكي</h3>
                    <p className="text-sm text-white/80 mb-8 leading-relaxed">
                        نظام آلي يقوم بحجب الأسماء، الصور، والتواريخ التي قد تؤدي إلى تحيز لاشعوري أثناء الفرز الأولي للمرشحين.
                    </p>
                    <button className="mt-auto bg-transparent border border-white text-white font-medium px-6 py-2 rounded w-full transition-colors hover:bg-white/10">
                        جرب الآن
                    </button>
                </div>
            </section>

            {/* Trust Section */}
            <section className="mt-8 bg-surface-container-low rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 border border-surface-variant">
                <div className="flex-1 text-right">
                    <h2 className="font-heading text-2xl font-medium text-on-surface mb-2">معايير الشفافية الخوارزمية</h2>
                    <p className="text-base text-on-surface-variant leading-relaxed">
                        تم بناء منصة عدالة وفق أحدث المعايير العالمية لضمان عدم التمييز في أنظمة التوظيف المؤتمتة، مما يوفر للشركات الثقة في قراراتها وللمرشحين فرصاً متكافئة.
                    </p>
                </div>
                <div 
                    className="w-full md:w-1/3 aspect-[4/3] rounded-lg bg-surface-dim border border-surface-variant relative overflow-hidden" 
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAfrH1BrLoRMFv5k_PTZ2gBzmAXkhuGpJ63OdeLJk78IrjU8MHBTNxxkmRMDNXfO3ZWZcHd8-J3AbPuCPGrFsHWom_ZK15aY-19CBae8wXr5y8CzJX03vH1n_hPlHsV2uvsAmAdGunt9qLcWUQzvIaq_eQ5s4Qw0VnWRfcv-yvWj--w4PYyVqBAe-1w5MJwfh0FGYO_O917NgJwUS9EK4c81DyNxkWyTmHCygzNUHkmENYch5QOEraEL5NAmySbbj9LQz_cGcWuOk')", backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                </div>
            </section>
        </div>
    );
};
