import React from 'react';
import { Download, ShieldCheck, Database, AlertTriangle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ReferenceLine } from 'recharts';

export const AuditResults = () => {
    
    const donutData = [
        { name: 'ذكور', value: 65, color: '#006492' },
        { name: 'إناث', value: 30, color: '#cae6ff' },
        { name: 'غير محدد', value: 5, color: '#e0e3e5' },
    ];

    const barData = [
        { name: '18-24', fpr: 3.2 },
        { name: '25-34', fpr: 2.8 },
        { name: '35-44', fpr: 3.9 },
        { name: '45-54', fpr: 7.2 }, // outlier over 5%
        { name: '55-64', fpr: 4.8 },
        { name: '65+', fpr: 4.5 },
    ];

    return (
        <div className="w-full flex flex-col gap-8 animate-in fade-in duration-500">
            {/* Page Header & Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="font-heading text-3xl font-bold text-primary mb-2">نتائج تحليل العدالة</h1>
                    <p className="text-sm text-on-surface-variant">تحليل شامل للتحيزات الخوارزمية في مجموعة بيانات "متقدمي التوظيف ٢٠٢٤"</p>
                </div>
                <button className="bg-primary text-on-primary font-medium px-6 py-3 rounded flex items-center gap-2 hover:bg-on-primary-fixed-variant transition-colors">
                    <Download className="w-5 h-5" />
                    تحميل التقرير التفصيلي (DOCX)
                </button>
            </div>

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-6 flex flex-col justify-between shadow-ambient">
                    <div className="flex justify-between items-start mb-4 flex-row-reverse rtl:flex-row">
                        <ShieldCheck className="w-6 h-6 text-secondary" />
                        <span className="text-sm text-on-surface-variant">مؤشر العدالة العام</span>
                    </div>
                    <div className="flex items-end gap-3 rtl:flex-row-reverse ltr:flex-row">
                        <span className="bg-tertiary-fixed text-on-tertiary-fixed text-xs px-2 py-1 rounded-full mb-1 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" />
                            اجتياز
                        </span>
                        <span className="font-heading text-4xl font-bold text-primary">94.2%</span>
                    </div>
                </div>

                <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4 flex-row-reverse rtl:flex-row">
                        <Database className="w-6 h-6 text-outline" />
                        <span className="text-sm text-on-surface-variant">السجلات المدققة</span>
                    </div>
                    <div className="flex items-end gap-3 rtl:flex-row-reverse ltr:flex-row">
                        <span className="text-on-surface-variant text-sm mb-1">سجل</span>
                        <span className="font-heading text-4xl font-bold text-primary">124,500</span>
                    </div>
                </div>

                <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4 flex-row-reverse rtl:flex-row">
                        <AlertTriangle className="w-6 h-6 text-error" />
                        <span className="text-sm text-on-surface-variant">التباينات المكتشفة</span>
                    </div>
                    <div className="flex items-end gap-3 rtl:flex-row-reverse ltr:flex-row">
                        <span className="text-error text-xs mb-1 bg-error-container px-2 py-1 rounded-full">تحتاج مراجعة</span>
                        <span className="font-heading text-4xl font-bold text-primary">3</span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Donut Chart: Bias by Gender */}
                <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-6 lg:col-span-4 flex flex-col">
                    <h3 className="font-heading text-xl font-medium text-primary mb-1">التحيز حسب الجنس</h3>
                    <p className="text-xs text-on-surface-variant mb-8">نسبة قبول النموذج بناءً على الفئة</p>
                    
                    <div className="flex-1 flex flex-col items-center justify-center">
                        <div className="h-48 w-full mb-6 text-center text-sm relative" style={{ direction: 'ltr' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={donutData}
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {donutData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip formatter={(value) => `${value}%`} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="font-heading text-xl font-medium text-primary">1.2%</span>
                                <span className="text-xs text-on-surface-variant">فجوة</span>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex flex-col gap-2 w-full px-4">
                            {donutData.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                                        <span className="text-on-surface">{item.name}</span>
                                    </div>
                                    <span className="text-primary font-medium">{item.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bar Chart: Bias by Age Group */}
                <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-6 lg:col-span-8 flex flex-col">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h3 className="font-heading text-xl font-medium text-primary mb-1">التحيز حسب الفئة العمرية</h3>
                            <p className="text-xs text-on-surface-variant">معدلات الدقة الإيجابية الخاطئة (FPR) عبر الفئات</p>
                        </div>
                        <span className="bg-surface-container text-on-surface-variant text-xs px-3 py-1 rounded font-medium">المعيار: &lt; 5%</span>
                    </div>
                    
                    <div className="flex-1 w-full h-80" style={{ direction: 'ltr' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e3e5" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#74777d', fontSize: 12, direction: 'rtl' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#74777d', fontSize: 12 }} dx={-10} tickFormatter={(val) => `${val}%`} />
                                <RechartsTooltip 
                                    cursor={{fill: '#f2f4f6'}}
                                    contentStyle={{ borderRadius: '8px', border: '1px solid #c4c6cd', direction: 'rtl', textAlign: 'right' }} 
                                    formatter={(value) => [`${value}%`, 'نسبة FPR']} 
                                    labelStyle={{ color: '#041627', fontWeight: 600, marginBottom: '4px' }}
                                />
                                <ReferenceLine y={5} stroke="#ba1a1a" strokeDasharray="3 3" />
                                <Bar dataKey="fpr" radius={[4, 4, 0, 0]}>
                                    {barData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fpr > 5 ? '#ba1a1a' : '#006492'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                
            </div>
        </div>
    );
};
