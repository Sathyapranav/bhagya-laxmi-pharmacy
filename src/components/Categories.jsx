import React from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { 
  FileText, Award, Layers, Activity, Heart, 
  Sparkles, Leaf, ShieldAlert, Scissors, PlusCircle, ArrowRight
} from 'lucide-react';

export default function Categories() {
  const { t, setActiveFilter } = useApp();

  // Major Prominent Categories
  const majorCategories = [
    { key: 'prescription', icon: FileText, filter: 'generic', gradient: 'from-brand-green-500/10 to-teal-500/5 dark:from-brand-green-950/20 dark:to-teal-950/5', iconBg: 'bg-brand-green-100 dark:bg-brand-green-950/30 text-brand-green-600 dark:text-brand-green-400' },
    { key: 'generic', icon: Award, filter: 'generic', gradient: 'from-brand-green-500/10 to-brand-blue-500/5 dark:from-brand-green-950/20 dark:to-brand-blue-950/5', iconBg: 'bg-brand-green-100 dark:bg-brand-green-950/30 text-brand-green-600 dark:text-brand-green-400' },
    { key: 'otc', icon: Layers, filter: 'otc', gradient: 'from-brand-blue-500/10 to-indigo-500/5 dark:from-brand-blue-950/20 dark:to-indigo-950/5', iconBg: 'bg-brand-blue-100 dark:bg-brand-blue-950/30 text-brand-blue-600 dark:text-brand-blue-400' }
  ];

  // Secondary Wellness/Device Categories
  const secondaryCategories = [
    { key: 'diabetic', icon: Activity, filter: 'generic' },
    { key: 'baby', icon: Heart, filter: 'baby' },
    { key: 'personal', icon: Sparkles, filter: 'otc' },
    { key: 'vitamins', icon: Leaf, filter: 'otc' },
    { key: 'devices', icon: ShieldAlert, filter: 'device' },
    { key: 'surgical', icon: Scissors, filter: 'device' },
    { key: 'accessories', icon: PlusCircle, filter: 'otc' }
  ];

  const handleCategoryClick = (filterCode) => {
    if (setActiveFilter) {
      setActiveFilter(filterCode);
    }
    const catalogSection = document.getElementById('products');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-slate-50 dark:bg-[#111827] relative">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-brand-blue-50 dark:bg-brand-blue-950/20 text-brand-blue-700 dark:text-brand-blue-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('categories.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
            {t('categories.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('categories.subtitle')}
          </p>
        </div>

        {/* 1. Major Categories (Asymmetric Large Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {majorCategories.map(cat => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.key}
                onClick={() => handleCategoryClick(cat.filter)}
                className={`group text-left p-8 rounded-3xl bg-gradient-to-br ${cat.gradient} border border-slate-200/40 dark:border-slate-800/30 hover:border-brand-green-500/30 dark:hover:border-brand-green-500/20 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-[220px] cursor-pointer`}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${cat.iconBg} group-hover:scale-105 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                
                <div className="w-full flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Department</span>
                    <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      {t(`categories.${cat.key}`)}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-350 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-brand-green-600" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Divider text */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px bg-slate-200 dark:bg-slate-800/80 flex-grow"></div>
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Wellness & Specialized Care</span>
          <div className="h-px bg-slate-200 dark:bg-slate-800/80 flex-grow"></div>
        </div>

        {/* 2. Secondary Categories Grid (Compact Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {secondaryCategories.map(cat => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.key}
                onClick={() => handleCategoryClick(cat.filter)}
                className="group bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/70 hover:border-brand-green-500/20 dark:hover:border-brand-green-500/20 rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center cursor-pointer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800/80 group-hover:bg-brand-green-500/10 text-slate-400 group-hover:text-brand-green-600 dark:group-hover:text-brand-green-400 rounded-xl flex items-center justify-center mb-3 transition-colors duration-250">
                  <Icon className="w-5 h-5 transition-transform group-hover:scale-105 duration-250" />
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-350 leading-tight">
                  {t(`categories.${cat.key}`)}
                </span>
              </motion.button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
