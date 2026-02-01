
import React from 'react';
import { TESTIMONIALS, CLINIC_INFO } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
        <div className="text-left">
          <h4 className="text-clinic-600 font-bold tracking-widest uppercase text-sm mb-4">Reviews</h4>
          <h2 className="text-4xl font-serif text-slate-900 dark:text-white mb-4">What Our Patients Say</h2>
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-bold text-slate-900 dark:text-white">5.0 Out of 5.0</span>
            <span className="text-slate-500">(22+ Google Reviews)</span>
          </div>
        </div>
        <a 
          href={`https://www.google.com/search?q=${encodeURIComponent(CLINIC_INFO.name + ' Mumbai Central')}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
        >
          View all on Google
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((review, idx) => (
          <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl relative">
            <Quote className="absolute top-8 right-8 w-12 h-12 text-clinic-200 dark:text-slate-700 opacity-50" />
            <div className="flex gap-1 mb-4 text-yellow-400">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 italic">
              "{review.text}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-clinic-200 rounded-full flex items-center justify-center text-clinic-700 font-bold text-xl">
                {review.name.charAt(0)}
              </div>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white">{review.name}</h5>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-medium">{review.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
