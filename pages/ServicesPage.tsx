
import React from 'react';
import { SERVICES } from '../constants';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-clinic-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-4xl lg:text-6xl font-serif mb-6">Our Services</h1>
          <p className="text-xl text-clinic-100 max-w-3xl">
            From preventive check-ups to aesthetic smile makeovers, we provide a complete range of dental solutions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid gap-20">
          {SERVICES.map((service, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 w-full">
                <div className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white dark:border-slate-800">
                  <img 
                    src={`https://images.unsplash.com/photo-${1588776814546 + idx}?auto=format&fit=crop&q=80&w=1200`} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="w-16 h-16 bg-clinic-50 dark:bg-clinic-900/30 text-clinic-600 rounded-2xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h2 className="text-3xl font-bold mb-6">{service.title}</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  {service.description} We use modern diagnostics and biocompatible materials to ensure your treatment is safe, durable, and aesthetic.
                </p>
                <ul className="grid sm:grid-cols-2 gap-4 mb-10">
                  {["Painless procedure", "Expert consultation", "Digital X-rays", "Quick recovery"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <Check className="w-5 h-5 text-clinic-600" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/book" className="bg-clinic-600 text-white px-8 py-3 rounded-full font-bold hover:bg-clinic-700 transition-colors shadow-lg">
                  Inquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
