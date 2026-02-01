
import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h4 className="text-clinic-600 font-bold tracking-widest uppercase text-sm mb-4">What we offer</h4>
        <h2 className="text-4xl font-serif text-slate-900 dark:text-white mb-6">Our Dental Services</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
          From basic cleaning to complex surgeries, we offer a wide range of specialized treatments tailored to your unique needs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => (
          <div 
            key={idx} 
            className="group bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:shadow-xl hover:shadow-clinic-500/10 hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-clinic-50 dark:bg-clinic-900/30 text-clinic-600 dark:text-clinic-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-clinic-600 group-hover:text-white transition-all duration-300">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{service.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
              {service.description}
            </p>
            <button className="flex items-center gap-2 text-clinic-600 font-bold text-sm uppercase tracking-wider group-hover:gap-4 transition-all">
              Learn More <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
