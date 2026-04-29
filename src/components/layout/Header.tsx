import React, { useState, useRef, useEffect } from 'react';
import { Bell, User, LogOut } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

export const Header = () => {
  const { t } = useLanguage();
  const { logout, userPhoto, userName, userEmail } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white text-slate-900 font-heading text-sm font-medium w-full fixed top-0 border-b border-slate-200 flex flex-row-reverse rtl:flex-row rtl:justify-between ltr:justify-between items-center px-8 h-16 z-50">
      
      <div className="flex items-center gap-4 ltr:flex-row-reverse rtl:flex-row">
        <button className="text-slate-500 hover:bg-slate-50 transition-colors p-2 rounded-full cursor-pointer relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full block border-2 border-white"></span>
        </button>
        
        <div className="relative" ref={dropdownRef}>
          <button 
            className="flex items-center justify-center p-0.5 rounded-full outline-none focus:ring-2 focus:ring-primary transition-all"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {userPhoto ? (
              <img src={userPhoto} alt="User profile" className="w-9 h-9 rounded-full object-cover border border-slate-200" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200 text-slate-500">
                <User className="w-5 h-5" />
              </div>
            )}
          </button>
          
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg shadow-black/5 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-4 border-b border-slate-100">
                <p className="font-semibold text-slate-900 truncate">{userName || 'المستخدم'}</p>
                <p className="text-xs text-slate-500 truncate mt-0.5" dir="ltr" style={{ textAlign: 'left' }}>{userEmail}</p>
              </div>
              <div className="p-1.5">
                <button 
                  onClick={() => {
                    setIsDropdownOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center rtl:justify-start rtl:flex-row ltr:justify-start ltr:flex-row-reverse gap-3 px-3 py-2 text-error hover:bg-error/5 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>تسجيل الخروج</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="text-2xl font-bold text-slate-900">
        {t('appTitle')}
      </div>
    </header>
  );
};
