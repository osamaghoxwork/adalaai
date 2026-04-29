import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'ar' | 'en';

type Translations = {
  [key in Language]: {
    [key: string]: string;
  };
};

const translations: Translations = {
  ar: {
    dashboard: 'الرئيسية',
    fairnessAudit: 'تدقيق العدالة',
    cvEvaluation: 'تقييم السير الذاتية',
    anonymization: 'إخفاء الهوية',
    settings: 'الإعدادات',
    logout: 'تسجيل الخروج',
    ethicalOfficer: 'المسؤول الأخلاقي',
    controlPanel: 'لوحة التحكم',
    appTitle: 'عدالة',
    switchLang: 'Switch to English',
  },
  en: {
    dashboard: 'Dashboard',
    fairnessAudit: 'Fairness Audit',
    cvEvaluation: 'CV Evaluation',
    anonymization: 'Anonymization',
    settings: 'Settings',
    logout: 'Logout',
    ethicalOfficer: 'Ethical Officer',
    controlPanel: 'Control Panel',
    appTitle: 'Adala',
    switchLang: 'التبديل للعربية',
  }
};

interface LanguageContextType {
  language: Language;
  t: (key: string) => string;
  toggleLanguage: () => void;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [dir, language]);

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
