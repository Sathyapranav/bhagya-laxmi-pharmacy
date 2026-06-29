import React from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { FileText, CheckSquare, MessageSquare, Truck, ShoppingBag, Calendar, ArrowRight } from 'lucide-react';
import { config } from '../data/config';

export default function Services() {
  const { t, openEnquiry } = useApp();

  const services = [
    { key: 'card1', icon: FileText, action: () => openEnquiry() },
    { key: 'card2', icon: CheckSquare, action: () => {
        const catalog = document.getElementById('products');
        if (catalog) catalog.scrollIntoView({ behavior: 'smooth' });
    }},
    { key: 'card3', icon: MessageSquare, action: () => window.open(`https://wa.me/${config.contact.whatsapp}?text=Hello,%20I'd%20like%20to%2520order%2520medicines.`, "_blank") },
    { key: 'card4', icon: Truck, action: () => {
        const contact = document.getElementById('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    }},
    { key: 'card5', icon: ShoppingBag, action: () => {
        const catalog = document.getElementById('products');
        if (catalog) catalog.scrollIntoView({ behavior: 'smooth' });
    }},
    { key: 'card6', icon: Calendar, action: () => openEnquiry('Monthly Medicine Pack Sub') }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-[#111827] relative">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-brand-green-50 dark:bg-brand-green-950/30 text-brand-green-700 dark:text-brand-green-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('services.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            {t('services.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map(srv => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={srv.key}
                className="bg-white dark:bg-slate-800 border border-slate-200/40 dark:border-slate-700/40 rounded-2xl p-8 flex flex-col justify-between hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 group"
                variants={itemVariants}
              >
                <div>
                  <div className="w-12 h-12 bg-brand-blue-50 dark:bg-brand-blue-950/20 text-brand-blue-600 dark:text-brand-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  
                  <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-blue-600 dark:group-hover:text-brand-blue-500 transition-colors duration-200">
                    {t(`services.${srv.key}Title`)}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {t(`services.${srv.key}Desc`)}
                  </p>
                </div>

                <button 
                  onClick={srv.action}
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-blue-600 dark:text-brand-blue-400 hover:text-brand-blue-700 hover:underline text-left cursor-pointer"
                >
                  <span>{t(`services.${srv.key}Btn`)}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
