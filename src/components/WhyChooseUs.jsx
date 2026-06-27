import React from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { Pill, Truck, UserCheck, Heart, Activity, Star } from 'lucide-react';

export default function WhyChooseUs() {
  const { t } = useApp();

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#070b13] relative overflow-hidden">
      
      {/* Decorative background glow grids */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-radial-gradient from-brand-green-500/5 to-transparent rounded-full z-0 blur-3xl pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-brand-green-50 dark:bg-brand-green-950/20 text-brand-green-700 dark:text-brand-green-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('whyUs.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
            {t('whyUs.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('whyUs.subtitle')}
          </p>
        </div>

        {/* Premium Bent Grid (Asymmetric Grid Layout) */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          
          {/* Card 1: Large Featured Card (Spans 2 columns on desktop) */}
          <motion.div 
            className="md:col-span-2 group bg-gradient-to-br from-brand-green-50/50 to-white dark:from-brand-green-950/10 dark:to-slate-900 border border-brand-green-500/20 dark:border-brand-green-500/10 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            variants={itemVariants}
          >
            {/* Visual element graphic */}
            <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 w-44 h-44 rounded-full bg-brand-green-500/5 blur-xl pointer-events-none group-hover:scale-110 transition-transform duration-500"></div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-green-600/10 dark:bg-brand-green-500/20 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Pill className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-white mb-3">
                {t('whyUs.card1Title')}
              </h3>
              
              <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-[500px]">
                {t('whyUs.card1Desc')}
              </p>
            </div>

            <div className="mt-8 flex gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span>WHO-GMP Certified</span>
              <span className="text-brand-green-600 dark:text-brand-green-400">Save up to 80%</span>
            </div>
          </motion.div>

          {/* Card 2: Regular 1 Column Card - Delivery */}
          <motion.div 
            className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 hover:shadow-lg hover:border-slate-350 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
            variants={itemVariants}
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/20 text-brand-blue-600 dark:text-brand-blue-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Truck className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white mb-3">
                {t('whyUs.card2Title')}
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {t('whyUs.card2Desc')}
              </p>
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-6 uppercase tracking-wider">Direct Doorstep Delivery</span>
          </motion.div>

          {/* Card 3: Regular 1 Column Card - Guidance */}
          <motion.div 
            className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 hover:shadow-lg hover:border-slate-350 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
            variants={itemVariants}
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <UserCheck className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white mb-3">
                {t('whyUs.card3Title')}
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {t('whyUs.card3Desc')}
              </p>
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-6 uppercase tracking-wider">Licensed Pharmacists</span>
          </motion.div>

          {/* Card 4: Regular 1 Column Card - Local Trust */}
          <motion.div 
            className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 hover:shadow-lg hover:border-slate-350 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
            variants={itemVariants}
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Heart className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white mb-3">
                {t('whyUs.card4Title')}
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {t('whyUs.card4Desc')}
              </p>
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-6 uppercase tracking-wider">Neighborhood Focus</span>
          </motion.div>

          {/* Card 5: Regular 1 Column Card - Essentials */}
          <motion.div 
            className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 hover:shadow-lg hover:border-slate-350 dark:hover:border-slate-700 hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
            variants={itemVariants}
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Activity className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white mb-3">
                {t('whyUs.card5Title')}
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {t('whyUs.card5Desc')}
              </p>
            </div>
            <span className="text-[10px] font-bold text-slate-400 mt-6 uppercase tracking-wider">Stocked Daily</span>
          </motion.div>

          {/* Card 6: Large Featured Rating Card (Spans 2 columns on desktop) */}
          <motion.div 
            className="md:col-span-2 group bg-gradient-to-br from-amber-50/20 to-white dark:from-slate-900 dark:to-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            variants={itemVariants}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100/50 dark:bg-amber-950/30 text-amber-500 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Star className="w-6 h-6 fill-amber-500" />
              </div>
              
              <h3 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-white mb-3">
                {t('whyUs.card6Title')}
              </h3>
              
              <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-[520px]">
                {t('whyUs.card6Desc')}
              </p>
            </div>

            <div className="mt-8 flex gap-6 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <span className="flex items-center gap-1"><span className="text-amber-500">★★★★★</span> 4.9 Score</span>
              <span>224+ Verified Customers</span>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
