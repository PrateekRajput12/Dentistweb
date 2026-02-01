
import React from 'react';
import Testimonials from '../components/Testimonials';
import { Star, MessageSquare } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const ReviewsPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <Star className="w-6 h-6 text-yellow-400 fill-current" />
            <Star className="w-6 h-6 text-yellow-400 fill-current" />
            <Star className="w-6 h-6 text-yellow-400 fill-current" />
            <Star className="w-6 h-6 text-yellow-400 fill-current" />
            <Star className="w-6 h-6 text-yellow-400 fill-current" />
          </div>
          <h1 className="text-4xl lg:text-6xl font-serif mb-6">Patient Stories</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Nothing makes us happier than seeing our patients walk out with a confident, healthy smile.
          </p>
        </div>
      </div>

      <div className="py-24 bg-white dark:bg-slate-950">
        <Testimonials />
      </div>

      <section className="py-24 bg-clinic-50 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white dark:bg-slate-800 p-12 rounded-[3rem] shadow-xl">
            <MessageSquare className="w-16 h-16 text-clinic-600 mx-auto mb-8" />
            <h2 className="text-3xl font-bold mb-6">Share Your Experience</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10">
              Have you visited {CLINIC_INFO.name} recently? Your feedback helps us grow and helps other patients choose the right care.
            </p>
            <a 
              href={`https://www.google.com/search?q=${encodeURIComponent(CLINIC_INFO.name + ' Mumbai Central')}`} 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-clinic-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-clinic-700 transition-all shadow-lg"
            >
              Write a Google Review
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsPage;
