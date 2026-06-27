import React, { useState } from 'react';
import { useApp } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const { t } = useApp();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { key: 'q1' },
    { key: 'q2' },
    { key: 'q3' },
    { key: 'q4' }
  ];

  const handleToggle = (idx) => {
    setOpenIndex(prev => prev === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-20 bg-slate-50 dark:bg-[#111827] relative">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-brand-green-50 dark:bg-brand-green-950/30 text-brand-green-700 dark:text-brand-green-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('faq.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            {t('faq.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* Accordions */}
        <div className="max-w-[800px] mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={faq.key}
                className={`bg-white dark:bg-slate-800 border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-brand-green-600 dark:border-brand-green-500 shadow-md' : 'border-slate-200/60 dark:border-slate-700/50'}`}
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-base text-slate-900 dark:text-white hover:text-brand-green-600 dark:hover:text-brand-green-500 transition-colors duration-250 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{t(`faq.${faq.key}`)}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-green-600' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-700/50 pt-4">
                        {t(`faq.a${idx + 1}`)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
