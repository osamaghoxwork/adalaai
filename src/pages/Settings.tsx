import React from 'react';
import { Settings as SettingsIcon, Globe, Bell, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Settings = () => {
    const { t, language, toggleLanguage, dir } = useLanguage();

    return (
        <div className="max-w-4xl w-full animate-in fade-in duration-500">
            <h1 className="font-heading text-3xl font-bold text-primary mb-8">{t('settings')}</h1>

            <div className="bg-surface-container-lowest border border-surface-variant rounded-xl divide-y divide-surface-variant">

                <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 rtl:flex-row ltr:flex-row-reverse">
                        <div className="p-2 bg-surface-container-low rounded-lg text-secondary">
                            <Bell className="w-6 h-6" />
                        </div>
                        <div className="rtl:text-right ltr:text-left">
                            <h3 className="font-heading text-lg font-medium text-on-surface">الإشعارات</h3>
                            <p className="text-sm text-on-surface-variant mt-1">إدارة تنبيهات تقارير التدقيق.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer ltr:mr-auto rtl:ml-auto">
                        <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-secondary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] rtl:after:right-[2px] rtl:after:left-auto after:bg-white after:border-surface-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                    </label>
                </div>

                 <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 rtl:flex-row ltr:flex-row-reverse">
                        <div className="p-2 bg-surface-container-low rounded-lg text-secondary">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div className="rtl:text-right ltr:text-left">
                            <h3 className="font-heading text-lg font-medium text-on-surface">إعدادات الخصوصية</h3>
                            <p className="text-sm text-on-surface-variant mt-1">خيارات مشاركة البيانات للتدقيق الأخلاقي.</p>
                        </div>
                    </div>
                    <button className="text-secondary font-medium text-sm hover:underline transition-all">
                        تعديل
                    </button>
                </div>
            </div>
        </div>
    );
};
