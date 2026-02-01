
import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

const FestivalBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-orange-500 via-white to-green-500 text-slate-900 px-4 py-2 relative z-[100] text-center font-bold text-sm flex items-center justify-center gap-3">
      <Sparkles className="w-4 h-4 text-orange-600" />
      <span>Celebrating the spirit of India! Flat 10% Off on Teeth Whitening this week.</span>
      <button 
        onClick={() => setIsVisible(false)}
        className="p-1 hover:bg-black/5 rounded-full transition-colors ml-4"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default FestivalBanner;
