import React from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Compass } from 'lucide-react';

export default function MapSection() {
  const { t } = useApp();

  return (
    <section className="relative py-0 h-[500px] md:h-[600px] overflow-hidden flex flex-col md:block">
      
      {/* Map iframe container */}
      <iframe 
        className="w-full h-[350px] md:h-full border-none z-0 relative"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.248380290124!2d78.55027131487588!3d17.33719498810793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9f7831d102e3%3A0xe54d4ff46b7a9de!2sChaitanya%20Nagar%2C%20Hastinapuram%2C%20Hyderabad%2C%20Telangana%20500079!5e0!3m2!1sen!2sin!4v1624800000000!5m2!1sen!2sin" 
        allowFullScreen="" 
        loading="lazy" 
        title={t('map.title')}
      ></iframe>

      {/* Floating Detail Overlay card (Desktop: floats over map, Mobile: stacks below map) */}
      <motion.div 
        className="md:absolute top-12 left-12 z-10 w-full md:max-w-[400px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 rounded-none md:rounded-3xl p-6 md:p-8 shadow-xl"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-brand-green-600 dark:text-brand-green-400" />
          <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white">
            {t('map.title')}
          </h3>
        </div>

        {/* Address */}
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-6 leading-relaxed">
          {t('map.address')}
        </p>

        {/* CTAs */}
        <div className="grid grid-cols-2 gap-3">
          <a 
            href="https://maps.google.com/?q=36,+Nagarjuna+Sagar+Road,+Chaitanya+Nagar,+Hastinapuram,+Hyderabad" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="py-3 px-4 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-brand-green-600/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Compass className="w-4 h-4" />
            <span>{t('map.directions')}</span>
          </a>
          
          <a 
            href="tel:+919999999999" 
            className="py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-850 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Phone className="w-4 h-4 text-brand-blue-600" />
            <span>{t('map.callStore')}</span>
          </a>
        </div>

      </motion.div>
      
    </section>
  );
}
