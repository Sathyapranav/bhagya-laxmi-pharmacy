import React, { useState, useEffect, createContext, useContext } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Categories from './components/Categories';
import Products from './components/Products';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import Contact from './components/Contact';
import Faq from './components/Faq';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import FloatingActions from './components/FloatingActions';
import translations from './translations/translations.json';

// Create App Context for Shared States
export const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export default function App() {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Language State
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang');
    return saved || 'en';
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [enquiryMedicine, setEnquiryMedicine] = useState('');

  // Active Category Filter State
  const [activeFilter, setActiveFilter] = useState('all');

  // Toast Notification State
  const [toast, setToast] = useState({ show: false, title: '', message: '' });

  // Update Theme class on HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Update Language in localStorage
  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  // Helper to resolve translation paths (e.g. "hero.title")
  const t = (path) => {
    const keys = path.split('.');
    let currentObj = translations[lang];
    for (const key of keys) {
      if (!currentObj || currentObj[key] === undefined) {
        return path;
      }
      currentObj = currentObj[key];
    }
    return currentObj;
  };

  // Trigger Toast Alert
  const showToast = (title, message) => {
    setToast({ show: true, title, message });
    setTimeout(() => {
      setToast({ show: false, title: '', message: '' });
    }, 4000);
  };

  // Open Availability Modal with optional prefilled name
  const openEnquiry = (medicineName = '') => {
    setEnquiryMedicine(medicineName);
    setIsModalOpen(true);
  };

  return (
    <AppContext.Provider value={{
      theme,
      setTheme,
      lang,
      setLang,
      t,
      showToast,
      isModalOpen,
      setIsModalOpen,
      enquiryMedicine,
      setEnquiryMedicine,
      openEnquiry,
      activeFilter,
      setActiveFilter
    }}>
      <div className="min-h-screen transition-colors duration-300 bg-white dark:bg-[#0b0f19] text-slate-800 dark:text-slate-200">
        {/* Sticky Header Navbar */}
        <Header />

        {/* Content Sections */}
        <main className="overflow-hidden">
          <Hero />
          <WhyChooseUs />
          <Categories />
          <Products />
          <Services />
          <HowItWorks />
          <Testimonials />
          <MapSection />
          <Contact />
          <Faq />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Actions Drawer (CTA triggers) */}
        <FloatingActions />

        {/* Medicine Availability Modal popup */}
        <EnquiryModal />

        {/* Dynamic Toast Alert Notification popup */}
        {toast.show && (
          <div 
            className="fixed bottom-6 left-6 z-[2002] bg-white dark:bg-slate-800 border-l-4 border-brand-green-600 dark:border-brand-green-500 rounded-lg py-4 px-6 shadow-xl flex items-center gap-4 animate-bounce"
            role="alert"
          >
            <div className="w-8 h-8 rounded-full bg-brand-green-50 dark:bg-brand-green-950/30 flex items-center justify-center text-brand-green-600 dark:text-brand-green-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">{toast.title}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{toast.message}</div>
            </div>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}
