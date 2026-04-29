import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Gavel, FileText, EyeOff, Settings, Info } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const Sidebar = () => {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', icon: Home, label: t('dashboard') },
    { to: '/audit', icon: Gavel, label: t('fairnessAudit') },
    { to: '/cv-evaluation', icon: FileText, label: t('cvEvaluation') },
    { to: '/anonymization', icon: EyeOff, label: t('anonymization') },
    { to: '/about', icon: Info, label: 'حول التطبيق' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-full bg-slate-50 border-l border-slate-200 w-64 fixed right-0 rtl:right-0 ltr:left-0 ltr:border-r ltr:border-l-0 z-40 pt-20 pb-8">
      <div className="px-6 mb-8 mt-4 rtl:text-right ltr:text-left">
        <h2 className="text-xl font-black text-slate-900">{t('ethicalOfficer')}</h2>
        <p className="text-xs text-slate-500 mt-1">{t('controlPanel')}</p>
      </div>

      <nav className="flex flex-col space-y-2 flex-1 px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `
              flex items-center gap-3 px-6 py-3 w-full transition-all duration-200 rounded-lg outline-none
              ${isActive 
                ? 'bg-white text-teal-600 border-r-4 rtl:border-r-teal-600 ltr:border-r-0 ltr:border-l-4 ltr:border-l-teal-600 font-bold shadow-sm scale-95' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <NavLink
            to="/settings"
            className={({ isActive }) => `
              flex items-center gap-3 px-6 py-3 w-full transition-all duration-200 rounded-lg outline-none mt-auto
              ${isActive 
                ? 'bg-white text-teal-600 border-r-4 rtl:border-r-teal-600 ltr:border-r-0 ltr:border-l-4 ltr:border-l-teal-600 font-bold shadow-sm scale-95' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}
            `}
          >
            <Settings className="w-5 h-5" />
            <span>{t('settings')}</span>
        </NavLink>
      </nav>
    </aside>
  );
};
