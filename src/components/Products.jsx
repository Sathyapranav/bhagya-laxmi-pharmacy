import React, { useState } from 'react';
import { useApp } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { medicinesData } from '../data/medicines';
import { Pill, Activity, Leaf, Heart, ArrowRight, Frown, ShoppingBag } from 'lucide-react';

export default function Products() {
  const { t, openEnquiry, activeFilter, setActiveFilter } = useApp();
  const [catalogSearch, setCatalogSearch] = useState('');

  // Map category code to Lucide Icon
  const getIcon = (catCode) => {
    switch (catCode) {
      case 'generic': return Pill;
      case 'otc': return Leaf;
      case 'device': return Activity;
      case 'baby': return Heart;
      default: return Pill;
    }
  };

  // Filter medicines based on Category Pill AND Catalog Search input
  const filteredMedicines = medicinesData.filter(med => {
    const matchesFilter = activeFilter === 'all' || med.category === activeFilter;
    const matchesSearch = med.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                          med.desc.toLowerCase().includes(catalogSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filterOptions = ['all', 'generic', 'otc', 'device', 'baby'];

  return (
    <section id="products" className="py-20 bg-white dark:bg-[#0b0f19] relative">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-12">
          <span className="inline-block px-3 py-1 bg-brand-green-50 dark:bg-brand-green-950/30 text-brand-green-700 dark:text-brand-green-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('products.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            {t('products.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('products.subtitle')}
          </p>
        </div>

        {/* Filter Navigation Bar + Local Catalog Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-6 mb-10">
          
          {/* Category Filter Pills */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none" role="tablist">
            {filterOptions.map(option => (
              <button
                key={option}
                onClick={() => setActiveFilter(option)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 ${activeFilter === option ? 'bg-brand-green-600 text-white shadow-md shadow-brand-green-600/10' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/30 dark:border-slate-700/20 hover:bg-slate-200/60 dark:hover:bg-slate-700/80'}`}
                role="tab"
                aria-selected={activeFilter === option}
              >
                {t(`products.filter${option.charAt(0).toUpperCase() + option.slice(1)}`)}
              </button>
            ))}
          </div>

          {/* Local search input inside Catalog */}
          <div className="w-full md:w-80 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/50 rounded-xl flex items-center gap-2">
            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text"
              value={catalogSearch}
              onChange={(e) => setCatalogSearch(e.target.value)}
              placeholder="Search stocked medicine list..."
              className="bg-transparent border-none outline-none text-xs font-bold text-slate-800 dark:text-white placeholder-slate-400 w-full"
            />
          </div>
        </div>

        {/* Medicines Grid list */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredMedicines.length > 0 ? (
              filteredMedicines.map(med => {
                const CategoryIcon = getIcon(med.category);
                return (
                  <motion.div
                    layout
                    key={med.id}
                    className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    whileHover={{ y: -3 }}
                  >
                    {/* Top image box / Category header */}
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider rounded-md ${med.badgeType === 'generic' ? 'bg-brand-green-50 dark:bg-brand-green-950/20 text-brand-green-700 dark:text-brand-green-400' : med.badgeType === 'otc' ? 'bg-brand-blue-50 dark:bg-brand-blue-950/20 text-brand-blue-700 dark:text-brand-blue-400' : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600'}`}>
                          {t(`categories.${med.categoryKey}`)}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 dark:text-slate-300">
                          <CategoryIcon className="w-4 h-4" />
                        </div>
                      </div>
                      
                      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                        {med.name}
                      </h3>
                      
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 h-12 overflow-hidden line-clamp-3">
                        {med.desc}
                      </p>
                    </div>

                    {/* Bottom Pricing & Enquire Actions */}
                    <div className="border-t border-slate-100 dark:border-slate-700/50 pt-4 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {t(`products.${med.priceLabel}`)} {med.priceVal}
                        </span>
                        <span className="text-base font-extrabold text-brand-green-600 dark:text-brand-green-400 mt-0.5">
                          {med.price}
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => openEnquiry(med.name)}
                        className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-700/60 hover:bg-brand-green-600 dark:hover:bg-brand-green-500 hover:text-white dark:text-slate-200 text-slate-600 flex items-center justify-center transition-all duration-200"
                        title={t('products.enquireTooltip')}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </motion.div>
                );
              })
            ) : (
              /* Fallback zero results */
              <motion.div 
                layout
                className="col-span-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-12 text-center flex flex-col items-center justify-center bg-slate-50/50 dark:bg-slate-800/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Frown className="w-12 h-12 text-slate-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
                  {t('products.searchNoResults')} "{catalogSearch}"
                </h3>
                <p className="text-sm text-slate-400 max-w-[420px] mb-6 leading-relaxed">
                  {t('products.searchNoResultsDesc')}
                </p>
                <button 
                  onClick={() => openEnquiry(catalogSearch)}
                  className="px-6 py-2.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-sm shadow-md transition-colors"
                >
                  {t('products.enquireBtn')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
