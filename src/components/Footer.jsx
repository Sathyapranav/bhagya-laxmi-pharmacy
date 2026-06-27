import React from 'react';
import { useApp } from '../App';
import { MapPin, Phone, Mail, AlertCircle } from 'lucide-react';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 border-t border-slate-800">
      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 pb-12">
        
        {/* Brand Info Column */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-green-600 to-brand-blue-600 rounded-xl flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 fill-white">
                <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
              </svg>
            </div>
            <span className="font-heading font-extrabold text-lg text-white leading-none">Bhagya Laxmi</span>
          </div>
          
          <p className="text-sm leading-relaxed mb-6">
            {t('footer.desc')}
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-green-600 hover:text-white flex items-center justify-center transition-colors duration-200" aria-label="Facebook Link">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-green-600 hover:text-white flex items-center justify-center transition-colors duration-200" aria-label="Twitter Link">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-brand-green-600 hover:text-white flex items-center justify-center transition-colors duration-200" aria-label="Instagram Link">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 lg:pl-4">
          <h3 className="font-heading font-bold text-white text-sm mb-6 uppercase tracking-wider">
            {t('footer.quickLinks')}
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#products" className="hover:text-white transition-colors">Medicines</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#faqs" className="hover:text-white transition-colors">FAQs</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Store Details Column */}
        <div className="lg:col-span-3">
          <h3 className="font-heading font-bold text-white text-sm mb-6 uppercase tracking-wider">
            {t('footer.storeDetails')}
          </h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-4.5 h-4.5 text-brand-green-600 mt-0.5 shrink-0" />
              <span>36, Nagarjuna Sagar Road, Chaitanya Nagar, Hastinapuram, Hyderabad, TS, 500079</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-4.5 h-4.5 text-brand-green-600 shrink-0" />
              <span className="font-semibold">+91 99999 99999</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-4.5 h-4.5 text-brand-green-600 shrink-0" />
              <span>info@bhagyalaxmigeneric.com</span>
            </li>
          </ul>
        </div>

        {/* Opening Hours Column */}
        <div className="lg:col-span-3">
          <h3 className="font-heading font-bold text-white text-sm mb-6 uppercase tracking-wider">
            {t('footer.openingHours')}
          </h3>
          <div className="space-y-2 text-sm mb-5">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span>{t('footer.days')}</span>
              <span className="text-white font-bold">{t('footer.hours')}</span>
            </div>
          </div>
          
          <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-800 flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs font-bold text-white uppercase tracking-wider mb-1">
                {t('footer.emergency')}
              </span>
              <p className="text-[11px] leading-relaxed text-slate-400">
                {t('footer.emergencyDesc')}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-850 py-8 bg-slate-950 text-xs">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <span>&copy; 2026 Bhagya Laxmi Generic Medical & General Stores. All rights reserved.</span>
          <span className="opacity-60 max-w-[480px]">
            {t('footer.disclaimer')}
          </span>
        </div>
      </div>

    </footer>
  );
}
