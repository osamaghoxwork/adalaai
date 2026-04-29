import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertTriangle, BookOpen, ShieldCheck, Target } from 'lucide-react';

const biasData = [
  { name: 'تحيز ضد العمر', value: 45 },
  { name: 'تحيز ضد الإناث', value: 70 },
  { name: 'تحيز ضد الأقليات', value: 65 },
  { name: 'تحيز جغرافي', value: 30 },
];

const yearlyBiasData = [
  { year: '2020', 'اكتشافات التحيز': 120 },
  { year: '2021', 'اكتشافات التحيز': 250 },
  { year: '2022', 'اكتشافات التحيز': 480 },
  { year: '2023', 'اكتشافات التحيز': 810 },
  { year: '2024', 'اكتشافات التحيز': 1120 },
];

const COLORS = ['#0f766e', '#0284c7', '#c2410c', '#eab308'];

export const About = () => {
    return (
        <div className="animate-in fade-in duration-500 w-full max-w-6xl mx-auto flex flex-col space-y-10 text-right rtl:text-right ltr:text-left">
            <div className="text-center w-full bg-surface-container-lowest p-10 rounded-2xl border border-surface-variant">
                <h1 className="font-heading text-4xl font-bold text-primary mb-4">حول تطبيق العدالة الخوارزمية (Adala)</h1>
                <p className="text-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
                    تم إنشاء هذه المنصة لمواجهة التحدي المتزايد المتمثل في "التحيز الخوارزمي" في عمليات التوظيف. نهدف إلى الكشف عن التمييز المبطن الذي قد تمارسه أنظمة الذكاء الاصطناعي ونتيح أدوات تضمن تقييماً عادلاً لجميع المرشحين بناءً على كفاءاتهم المهنية فقط.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface p-8 rounded-xl border border-surface-variant shadow-sm hover:shadow-md transition-shadow">
                    <h2 className="font-heading text-xl font-bold text-on-surface flex items-center gap-3 mb-6 rtl:flex-row ltr:flex-row-reverse">
                        <BookOpen className="w-6 h-6 text-secondary" />
                        مشكلة الذكاء الاصطناعي في التوظيف
                    </h2>
                    <p className="text-on-surface-variant leading-relaxed mb-4">
                        مع تزايد استخدام الشركات لأنظمة الذكاء الاصطناعي لفرز السير الذاتية، برزت مشكلة خطيرة تتمثل في أن هذه الأنظمة تتعلم التحيز من البيانات البشرية السابقة.
                    </p>
                    <p className="text-on-surface-variant leading-relaxed">
                        مثال: إذا كانت شركة قد وظفت تقليدياً نسبة أقل من النساء في الأدوار التقنية، فقد يعتبر النظام الخوارزمي أن "الرجال" هم مرشحون أفضل، ويقوم باستبعاد النساء بشكل غير منصف حتى لو كنّ يمتلكن نفس الكفاءة. وينطبق ذلك على العمر والجنسية والانتماءات الأخرى.
                    </p>
                </div>

                <div className="bg-surface p-8 rounded-xl border border-surface-variant shadow-sm hover:shadow-md transition-shadow">
                    <h2 className="font-heading text-xl font-bold text-on-surface flex items-center gap-3 mb-6 rtl:flex-row ltr:flex-row-reverse">
                        <Target className="w-6 h-6 text-primary" />
                        رؤيتنا
                    </h2>
                    <ul className="space-y-4">
                        <li className="flex gap-3 text-on-surface-variant leading-relaxed rtl:flex-row ltr:flex-row-reverse">
                            <ShieldCheck className="w-6 h-6 text-green-600 shrink-0" />
                            <span>توفير أداة تقييم سير ذاتية محايدة تماماً ومبنية على الكفاءة فقط عبر فلترة أي مسميات قد تسبب تحيزاً.</span>
                        </li>
                        <li className="flex gap-3 text-on-surface-variant leading-relaxed rtl:flex-row ltr:flex-row-reverse">
                            <AlertTriangle className="w-6 h-6 text-error shrink-0" />
                            <span>فحص وتدقيق تقييمات خوارزميات الطرف الثالث لكشف أي ظلم ديموغرافي تم ممارسته بحق المرشح.</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Charts Section */}
            <h2 className="font-heading text-3xl font-bold text-on-surface text-center mb-2 mt-8">إحصائيات تحيز الذكاء الاصطناعي في التوظيف</h2>
            <p className="text-center text-on-surface-variant mb-8">نظرة على البيانات العالمية حول تأثير أدوات الفرز الآلي</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                <div className="bg-surface-container-lowest p-6 flex flex-col items-center justify-center rounded-xl border border-surface-variant rtl:text-right ltr:text-left h-96 pt-10">
                    <h3 className="font-heading text-lg font-bold text-on-surface mb-6 w-full text-center">أكثر أنواع التحيز شيوعاً في الخوارزميات (%)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={biasData}
                                cx="50%"
                                cy="50%"
                                labelLine={true}
                                label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {biasData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => [`${value}%`, 'نسبة الشيوع']} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-surface-container-lowest p-6 flex flex-col items-center justify-center rounded-xl border border-surface-variant h-96 pt-10">
                    <h3 className="font-heading text-lg font-bold text-on-surface mb-6 w-full text-center">تزايد الشكاوى من أنظمة التوظيف الآلي</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={yearlyBiasData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                            <XAxis dataKey="year" />
                            <YAxis />
                            <Tooltip formatter={(value) => [`${value} حالة محتملة`, 'الحالات المبلغ عنها']} />
                            <Legend />
                            <Bar dataKey="اكتشافات التحيز" fill="#0f766e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
