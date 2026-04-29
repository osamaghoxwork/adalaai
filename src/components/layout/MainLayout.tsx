import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { AIAssistant } from '../AIAssistant';
import { useLanguage } from '../../contexts/LanguageContext';

export const MainLayout = () => {
    const { t } = useLanguage();
    
    return (
        <div className="flex flex-col min-h-screen bg-background text-on-background">
            <Header />
            <div className="flex flex-1 pt-16">
                <Sidebar />
                <main className="flex-1 w-full md:rtl:pr-64 md:ltr:pl-64 flex flex-col transition-all duration-300">
                    <div className="max-w-container-max w-full mx-auto px-margin py-margin flex flex-col gap-stack-lg flex-1">
                        <Outlet />
                    </div>
                    {/* Minimal Footer */}
                    <footer className="bg-white text-slate-400 font-heading text-xs w-full border-t border-slate-100 flex rtl:flex-row-reverse ltr:flex-row justify-between items-center px-12 py-6 mt-auto">
                        <div>© 2026 عدالة - للشفافية الخوارزمية</div>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-slate-900 transition-colors">الشروط والأحكام</a>
                            <a href="#" className="hover:text-slate-900 transition-colors">سياسة الخصوصية</a>
                            <a href="#" className="hover:text-slate-900 transition-colors">اتصل بنا</a>
                        </div>
                    </footer>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
};
