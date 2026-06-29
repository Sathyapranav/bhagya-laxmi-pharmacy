import React, { useState, useEffect } from 'react';
import { useApp } from '../App';
import { Moon, Sun, Menu, X, Globe, Phone, MessageSquare } from 'lucide-react';
import { config } from '../data/config';

export default function Header() {
  const { theme, setTheme, lang, setLang, t } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Toggle Dark/Light Mode
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Nav Items List
  const navItems = [
    { key: 'home', hash: '#home' },
    { key: 'about', hash: '#about' },
    { key: 'products', hash: '#products' },
    { key: 'services', hash: '#services' },
    { key: 'faqs', hash: '#faqs' },
    { key: 'contact', hash: '#contact' }
  ];

  // Languages List
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'hi', label: 'హిन्दी' }
  ];

  const currentLanguageLabel = languages.find(l => l.code === lang)?.label || 'English';

  const handleLanguageChange = (code) => {
    setLang(code);
    setIsLangDropdownOpen(false);
  };

  // Detect scroll to make navbar background more opaque
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${isScrolled ? 'bg-white/85 dark:bg-[#070b13]/85 backdrop-blur-md shadow-sm border-b border-slate-200/40 dark:border-slate-800/40' : 'bg-transparent border-b border-transparent'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 h-20 flex items-center justify-between">
        
        {/* Branding Logo */}
        <a href="#home" className="flex items-center gap-3 group" aria-label="Bhagya Laxmi Pharmacy Home">
          <div className="w-11 h-11 bg-gradient-to-br from-brand-green-600 to-brand-blue-600 dark:from-brand-green-500 dark:to-brand-blue-500 rounded-xl flex items-center justify-center shadow-sm shadow-brand-green-500/10 group-hover:scale-105 transition-transform duration-300">
            {/* Medical Cross Vector */}
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
              <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg text-slate-900 dark:text-white leading-none tracking-tight">Bhagya Laxmi</span>
            <span className="text-[9px] font-bold uppercase tracking-wider text-brand-green-600 dark:text-brand-green-500 mt-1.5">Generic Medical & General Stores</span>
          </div>
        </a>

        {/* Desktop Navigation Link items */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          {navItems.map(item => (
            <a 
              key={item.key} 
              href={item.hash} 
              className="text-xs xl:text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-350 hover:text-brand-green-600 dark:hover:text-brand-green-500 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-green-600 dark:after:bg-brand-green-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        {/* Action Controls & Dropdowns */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Custom Dropdown Language Selector */}
          <div className="relative">
            <button 
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-800/80 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200 shadow-sm transition-colors duration-200 cursor-pointer"
              aria-expanded={isLangDropdownOpen}
              aria-haspopup="true"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentLanguageLabel}</span>
            </button>
            
            {isLangDropdownOpen && (
              <>
                <div className="fixed inset-0 z-[1008]" onClick={() => setIsLangDropdownOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/70 rounded-2xl shadow-lg py-1.5 animate-fadeIn z-[1010]">
                  {languages.map(l => (
                    <button 
                      key={l.code}
                      onClick={() => handleLanguageChange(l.code)}
                      className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 ${lang === l.code ? 'text-brand-green-600 dark:text-brand-green-400 bg-slate-50/50 dark:bg-slate-800/20 font-bold' : 'text-slate-600 dark:text-slate-350'}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/80 flex items-center justify-center text-slate-650 dark:text-slate-250 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm active:scale-95 transition-all duration-200 cursor-pointer"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          {/* Quick Contact Buttons */}
          <a href={`tel:${config.contact.phone1}`} className="button-premium-outline text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-brand-blue-600 dark:text-brand-blue-500" />
            <span>{t('nav.callNow')}</span>
          </a>

          <a href={`https://wa.me/${config.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="button-premium-green text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 fill-white" />
            <span>{t('nav.whatsApp')}</span>
          </a>
        </div>

        {/* Mobile controls group */}
        <div className="flex lg:hidden items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 flex items-center justify-center text-slate-600 dark:text-slate-200"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
          </button>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 flex items-center justify-center text-slate-600 dark:text-slate-200"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer menu overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-white dark:bg-[#070b13] border-t border-slate-200/40 dark:border-slate-800/40 z-[999] py-6 px-6 overflow-y-auto flex flex-col justify-between animate-slideDown">
          
          <nav className="flex flex-col gap-4">
            {navItems.map(item => (
              <a 
                key={item.key} 
                href={item.hash} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-bold text-slate-700 dark:text-slate-200 hover:text-brand-green-600 dark:hover:text-brand-green-500 py-1.5 border-b border-slate-100 dark:border-slate-800/20"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}

            {/* Language selectors mapping inside Mobile view */}
            <div className="pt-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Select Language</span>
              <div className="flex gap-2">
                {languages.map(l => (
                  <button 
                    key={l.code}
                    onClick={() => handleLanguageChange(l.code)}
                    className={`flex-1 py-2.5 text-xs font-bold rounded-xl border text-center transition-all ${lang === l.code ? 'border-brand-green-600 dark:border-brand-green-500 text-brand-green-600 dark:text-brand-green-500 bg-brand-green-50/50 dark:bg-brand-green-950/20' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-350 bg-slate-50 dark:bg-slate-800/50'}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Quick contact buttons at bottom of drawer */}
          <div className="flex flex-col gap-3 pt-6 border-t border-slate-100 dark:border-slate-800/20">
            <a href={`tel:${config.contact.phone1}`} className="w-full py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2">
              <Phone className="w-4 h-4 text-brand-blue-600" />
              <span>{t('nav.callNow')}</span>
            </a>
            <a href={`https://wa.me/${config.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-full py-3.5 rounded-xl bg-brand-green-600 text-white text-center font-bold flex items-center justify-center gap-2 shadow-lg shadow-brand-green-600/10">
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>{t('nav.whatsApp')}</span>
            </a>
          </div>

        </div>
      )}
    </header>
  );
}
