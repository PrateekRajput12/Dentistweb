
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Hi ${encodeURIComponent(CLINIC_INFO.name)}, I'd like to ask a question.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/30 hover:scale-110 active:scale-95 transition-all group"
      aria-label="Chat on WhatsApp"
    >
      <div className="absolute right-full mr-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2 rounded-xl shadow-xl font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
        Chat with us!
      </div>
      <MessageCircle className="w-8 h-8 fill-current" />
    </a>
  );
};

export default FloatingWhatsApp;
