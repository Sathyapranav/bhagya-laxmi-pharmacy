import React, { useState, useEffect } from 'react';
import { useApp } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, Check } from 'lucide-react';
import { config } from '../data/config';

export default function EnquiryModal() {
  const { 
    isModalOpen, 
    setIsModalOpen, 
    enquiryMedicine, 
    setEnquiryMedicine, 
    t, 
    showToast 
  } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [fileName, setFileName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Synchronize input fields
  const handleClose = () => {
    setIsModalOpen(false);
    setDetails('');
    setFileName('');
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !enquiryMedicine) {
      showToast('Validation Error', 'Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API request processing
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(t('enquiryModal.prepared'), t('enquiryModal.redirecting'));
      
      // WhatsApp message preparation
      const whatsappText = `Hello Bhagya Laxmi Generic Medical Store,\n\nI want to check medicine availability:\n*Name:* ${name}\n*Phone:* ${phone}\n*Medicine Needed:* ${enquiryMedicine}\n*Instructions:* ${details || 'None'}\n${fileName ? `*Prescription File:* ${fileName}` : ''}`;
      
      const whatsappUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(whatsappText)}`;
      
      // Redirect
      window.open(whatsappUrl, '_blank');
      handleClose();
      // Reset form
      setName('');
      setPhone('');
    }, 1200);
  };

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
          
          {/* Overlay Backdrop */}
          <motion.div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          ></motion.div>

          {/* Dialog Wrapper */}
          <motion.div 
            className="relative w-full max-w-[540px] bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <h3 id="modal-title" className="text-xl font-heading font-extrabold text-slate-900 dark:text-white mb-2">
                {t('enquiryModal.title')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {t('enquiryModal.desc')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="flex flex-col">
                <label htmlFor="enquiry-name" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('enquiryModal.formName')} <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  id="enquiry-name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="enquiry-phone" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('enquiryModal.formPhone')} <span className="text-red-500">*</span>
                </label>
                <input 
                  type="tel" 
                  id="enquiry-phone" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit WhatsApp number"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="enquiry-medicine" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('enquiryModal.formMedicine')} <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  id="enquiry-medicine" 
                  value={enquiryMedicine}
                  onChange={(e) => setEnquiryMedicine(e.target.value)}
                  placeholder="E.g. Paracetamol 650mg..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors"
                  required
                />
              </div>

              {/* Prescription upload mockup */}
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('enquiryModal.formPrescription')}
                </span>
                <div className="relative border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-brand-green-600 rounded-xl p-5 text-center bg-slate-50/50 dark:bg-slate-800/20 cursor-pointer transition-colors group">
                  <input 
                    type="file" 
                    id="enquiry-prescription" 
                    onChange={handleFileChange}
                    accept="image/*,.pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="w-8 h-8 text-slate-350 dark:text-slate-600 group-hover:text-brand-green-600 mx-auto mb-2 transition-colors" />
                  
                  {fileName ? (
                    <span className="text-xs font-semibold text-brand-green-600 flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      Ready: <strong>{fileName}</strong>
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">
                      {t('enquiryModal.formPrescriptionUpload')} <span className="text-brand-green-600 font-bold">{t('enquiryModal.formPrescriptionBrowse')}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="enquiry-details" className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {t('enquiryModal.formDetails')}
                </label>
                <textarea 
                  id="enquiry-details" 
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows="3" 
                  placeholder="Specify dosage, tablet quantity, etc..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 focus:border-brand-green-600 dark:focus:border-brand-green-500 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 dark:text-white outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-green-600/10 cursor-pointer disabled:opacity-85 transition-all duration-200 mt-2"
              >
                {isSubmitting ? (
                  <span>{t('enquiryModal.processing')}</span>
                ) : (
                  <span>{t('enquiryModal.formSubmit')}</span>
                )}
              </button>

            </form>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
