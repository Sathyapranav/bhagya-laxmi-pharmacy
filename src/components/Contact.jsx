import React, { useState } from 'react';
import { useApp } from '../App';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Truck, Send } from 'lucide-react';

export default function Contact() {
  const { t, showToast } = useApp();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id.replace('contact-', '')]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      showToast('Validation Error', 'Please fill in all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(t('toast.messageSentTitle'), t('toast.messageSentDesc'));
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0b0f19] relative">
      <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Side Info cards */}
        <motion.div 
          className="lg:col-span-5 flex flex-col justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 bg-brand-green-50 dark:bg-brand-green-950/30 text-brand-green-700 dark:text-brand-green-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4 self-start">
            {t('contact.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight">
            {t('contact.title')}
          </h2>

          <div className="flex flex-col gap-6">
            {/* Info Block 1 */}
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-green-50 dark:bg-brand-green-950/20 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-1">
                  {t('contact.infoAddressTitle')}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  36, Nagarjuna Sagar Road, Chaitanya Nagar, Hastinapuram, Hyderabad, Telangana 500079
                </p>
              </div>
            </div>

            {/* Info Block 2 */}
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-green-50 dark:bg-brand-green-950/20 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center shrink-0">
                <Phone className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-1">
                  {t('contact.infoPhoneTitle')}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  +91 99999 99999 <br />
                  +91 88888 88888
                </p>
              </div>
            </div>

            {/* Info Block 3 */}
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-green-50 dark:bg-brand-green-950/20 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center shrink-0">
                <Clock className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-1">
                  {t('contact.infoHoursTitle')}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  Monday - Sunday: 08:00 AM - 10:00 PM
                </p>
              </div>
            </div>

            {/* Info Block 4 */}
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-green-50 dark:bg-brand-green-950/20 text-brand-green-600 dark:text-brand-green-400 flex items-center justify-center shrink-0">
                <Truck className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base mb-1">
                  {t('contact.infoDeliveryTitle')}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t('contact.infoDeliveryDesc')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side Form Card */}
        <motion.div 
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-6 md:p-10 shadow-sm">
            <h3 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-white mb-6">
              {t('contact.formCardTitle')}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="contact-name" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    {t('contact.formName')} <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    id="contact-name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name" 
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="contact-phone" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    {t('contact.formPhone')} <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="tel" 
                    id="contact-phone" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number" 
                    className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-email" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('contact.formEmail')}
                </label>
                <input 
                  type="email" 
                  id="contact-email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address" 
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-message" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('contact.formMessage')} <span className="text-red-500">*</span>
                </label>
                <textarea 
                  id="contact-message" 
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4" 
                  placeholder="Enter details of your message..." 
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-green-600/10 cursor-pointer disabled:opacity-80 transition-all duration-200"
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 fill-white" />
                    <span>{t('contact.formSubmit')}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
