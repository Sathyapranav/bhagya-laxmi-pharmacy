import React from 'react';
import { Phone, MessageSquare, Compass } from 'lucide-react';
import { config } from '../data/config';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-3" role="group" aria-label="Quick contact triggers">
      {/* WhatsApp Button */}
      <a 
        href={`https://wa.me/${config.contact.whatsapp}`}
        target="_blank" 
        rel="noopener noreferrer" 
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25d366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg shadow-[#25d366]/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 md:w-6 md:h-6 fill-white text-white" />
      </a>

      {/* Call Button */}
      <a 
        href={`tel:${config.contact.phone1}`}
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-brand-blue-600 hover:bg-brand-blue-750 text-white flex items-center justify-center shadow-lg shadow-brand-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        aria-label="Call Store"
        title="Call Store"
      >
        <Phone className="w-5 h-5 md:w-6 md:h-6 fill-white text-white" />
      </a>

      {/* Directions Button */}
      <a 
        href={config.location.googleMapsLink}
        target="_blank" 
        rel="noopener noreferrer" 
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-r from-brand-green-600 to-brand-green-700 hover:from-brand-green-700 hover:to-brand-green-900 text-white flex items-center justify-center shadow-lg shadow-brand-green-600/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
        aria-label="Get Directions on Google Maps"
        title="Get Directions"
      >
        <Compass className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </a>
    </div>
  );
}
