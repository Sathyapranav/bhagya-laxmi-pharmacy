import React from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { UploadCloud, ClipboardCheck, CheckCircle2, PackageCheck } from 'lucide-react';

export default function HowItWorks() {
  const { t } = useApp();

  const steps = [
    { number: 1, icon: UploadCloud, key: 'step1' },
    { number: 2, icon: ClipboardCheck, key: 'step2' },
    { number: 3, icon: CheckCircle2, key: 'step3' },
    { number: 4, icon: PackageCheck, key: 'step4' }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="py-20 bg-white dark:bg-[#070b13] relative overflow-hidden">
      
      {/* Visual background accents */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-brand-blue-500/5 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-20">
          <span className="inline-block px-3 py-1 bg-brand-blue-50 dark:bg-brand-blue-950/20 text-brand-blue-700 dark:text-brand-blue-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('howItWorks.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
            {t('howItWorks.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        {/* Process Steps List */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Connecting dashed line helper for Desktop viewports */}
          <div className="hidden md:block absolute top-[36px] left-[12%] w-[76%] h-0.5 border-t-2 border-dashed border-slate-200 dark:border-slate-800/80 z-0"></div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={step.number}
                className="flex flex-col items-center text-center relative z-10 group"
                variants={itemVariants}
              >
                {/* Step Node Circle */}
                <div className="w-18 h-18 rounded-full bg-gradient-to-br from-brand-green-600 to-brand-blue-600 dark:from-brand-green-500 dark:to-brand-blue-500 text-white font-extrabold text-lg flex items-center justify-center shadow-md shadow-brand-green-500/10 mb-6 border-4 border-white dark:border-[#070b13] group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-5.5 h-5.5 text-white" />
                </div>
                
                {/* Step Number Badge */}
                <span className="text-[10px] font-bold text-brand-green-600 dark:text-brand-green-400 uppercase tracking-widest mb-2 block">
                  Step 0{step.number}
                </span>

                <h3 className="text-lg font-heading font-extrabold text-slate-900 dark:text-white mb-2 leading-tight">
                  {t(`howItWorks.${step.key}Title`)}
                </h3>
                
                <p className="text-xs md:text-sm text-slate-550 dark:text-slate-400 leading-relaxed max-w-[220px]">
                  {t(`howItWorks.${step.key}Desc`)}
                </p>

                {/* Mobile vertical line helper */}
                {idx < steps.length - 1 && (
                  <div className="md:hidden w-0.5 h-8 border-l-2 border-dashed border-slate-200 dark:border-slate-800/80 my-4"></div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
