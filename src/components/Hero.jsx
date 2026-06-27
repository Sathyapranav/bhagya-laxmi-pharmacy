import React, { useState } from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { Search, MapPin, MessageSquare, Award, Truck, Star } from 'lucide-react';
import heroImage from '../assets/hero_pharmacist.png';

export default function Hero() {
  const { t, openEnquiry } = useApp();
  const [localSearch, setLocalSearch] = useState('');

  // Form submit handler - passes the search keyword to enquiry modal
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    openEnquiry(localSearch);
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-[#0b0f19] dark:via-[#111827] dark:to-[#0b0f19] overflow-hidden">
      
      {/* 3D Flying Pill/Capsule Animations in background */}
      <div className="capsule-animation-container">
        <div className="capsule-item capsule-item-1"></div>
        <div className="capsule-item capsule-item-2"></div>
        <div className="capsule-item capsule-item-3"></div>
        <div className="capsule-item capsule-item-4"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content details */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/50 rounded-full shadow-sm mb-6 hover:scale-102 transition-transform duration-200">
            <div className="flex gap-0.5 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <Star className="w-3.5 h-3.5 fill-amber-500" />
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {t('hero.ratingBadge')}
            </span>
          </div>

          {/* Headline Title */}
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-heading font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6">
            {t('hero.title').split('at ')[0]} <br className="hidden md:inline" />
            <span className="text-gradient-green-blue">
              {t('hero.title').split('at ')[1] || 'at Affordable Prices'}
            </span>
          </h1>

          {/* Subheading Details */}
          <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-[620px] mb-8 leading-relaxed">
            {t('hero.subtitle')}
          </p>

          {/* Interactive Lookup search bar */}
          <form 
            onSubmit={handleSearchSubmit}
            className="w-full max-w-[600px] bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 focus-within:border-brand-green-600 dark:focus-within:border-brand-green-500 rounded-2xl p-1.5 flex flex-col md:flex-row items-center gap-2 shadow-lg dark:shadow-black/20 transition-all duration-300 mb-8"
          >
            <div className="flex items-center gap-2 flex-grow w-full px-3 py-2 md:py-0">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input 
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder={t('hero.searchPlaceholder')}
                className="w-full bg-transparent border-none outline-none text-slate-800 dark:text-white placeholder-slate-400 text-sm md:text-base font-semibold"
                aria-label="Search medicines"
              />
            </div>
            <button 
              type="submit"
              className="w-full md:w-auto px-6 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 dark:bg-brand-green-500 dark:hover:bg-brand-green-600 text-white font-bold text-sm shadow-md transition-all duration-200 whitespace-nowrap"
            >
              {t('hero.searchBtn')}
            </button>
          </form>

          {/* CTA Group buttons */}
          <div className="flex flex-wrap gap-4 mb-10 w-full md:w-auto">
            <a 
              href="https://wa.me/919999999999?text=Hello%20Bhagya%20Laxmi%20Pharmacy,%20I'd%20like%20to%20order%20medicines." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-1 md:flex-none py-3.5 px-6 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-brand-green-600/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>{t('hero.ctaOrder')}</span>
            </a>
            <a 
              href="https://maps.google.com/?q=36,+Nagarjuna+Sagar+Road,+Chaitanya+Nagar,+Hastinapuram,+Hyderabad" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-1 md:flex-none py-3.5 px-6 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all duration-200"
            >
              <MapPin className="w-4 h-4 text-slate-500" />
              <span>{t('hero.ctaDirections')}</span>
            </a>
          </div>

          {/* Statistics Counters */}
          <div className="w-full border-t border-slate-200 dark:border-slate-800/80 pt-8 grid grid-cols-3 gap-6">
            <div>
              <span className="block text-2xl md:text-3xl font-extrabold text-brand-green-600 dark:text-brand-green-500">4.9 ★</span>
              <span className="text-xs font-bold text-slate-400 mt-1 block">{t('hero.statRating')}</span>
            </div>
            <div>
              <span className="block text-2xl md:text-3xl font-extrabold text-brand-green-600 dark:text-brand-green-500">224+</span>
              <span className="text-xs font-bold text-slate-400 mt-1 block">{t('hero.statReviews')}</span>
            </div>
            <div>
              <span className="block text-2xl md:text-3xl font-extrabold text-brand-green-600 dark:text-brand-green-500">Up to 80%</span>
              <span className="text-xs font-bold text-slate-400 mt-1 block">{t('hero.statSavings')}</span>
            </div>
          </div>

        </motion.div>

        {/* Right pharmacist illustration Area */}
        <motion.div 
          className="lg:col-span-5 flex justify-center relative select-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Circular backdrop halo glowing elements */}
          <div className="absolute w-[120%] h-[120%] bg-radial-gradient from-brand-green-500/10 via-brand-blue-500/5 to-transparent rounded-full z-0 blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-[400px] xl:max-w-[450px]">
            {/* Main pharmacist image card */}
            <div className="border-[6px] border-white dark:border-slate-800 rounded-[28px] overflow-hidden shadow-2xl rotate-1 hover:rotate-0 hover:scale-102 transition-all duration-500">
              <img 
                src={heroImage} 
                alt="Friendly Pharmacist" 
                className="w-full h-auto object-cover" 
                loading="eager"
              />
            </div>

            {/* Float Badge 1 - 100% Generic */}
            <motion.div 
              className="absolute -left-10 top-1/4 glass-float px-4 py-3 rounded-2xl flex items-center gap-3 animate-float pointer-events-none"
              style={{ animationDuration: '7s' }}
            >
              <div className="w-9 h-9 rounded-full bg-brand-green-50 dark:bg-brand-green-950/30 flex items-center justify-center text-brand-green-600 dark:text-brand-green-400">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-heading font-extrabold text-slate-800 dark:text-white leading-tight">
                  {t('hero.floatGenericTitle')}
                </span>
                <span className="text-[9px] font-bold text-slate-400 mt-0.5">
                  {t('hero.floatGenericSub')}
                </span>
              </div>
            </motion.div>

            {/* Float Badge 2 - Free Home Delivery */}
            <motion.div 
              className="absolute -right-8 bottom-1/4 glass-float px-4 py-3 rounded-2xl flex items-center gap-3 animate-float-delayed pointer-events-none"
              style={{ animationDuration: '6s' }}
            >
              <div className="w-9 h-9 rounded-full bg-brand-blue-50 dark:bg-brand-blue-950/30 flex items-center justify-center text-brand-blue-600 dark:text-brand-blue-400">
                <Truck className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-heading font-extrabold text-slate-800 dark:text-white leading-tight">
                  {t('hero.floatDeliveryTitle')}
                </span>
                <span className="text-[9px] font-bold text-slate-400 mt-0.5">
                  {t('hero.floatDeliverySub')}
                </span>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>

    </section>
  );
}
