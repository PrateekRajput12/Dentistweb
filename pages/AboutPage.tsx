
import React from 'react';
import About from '../components/About';
import { CLINIC_INFO } from '../constants';
import { Heart, Shield, Users, Award } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-clinic-50 dark:bg-slate-900 py-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-6xl font-serif text-slate-900 dark:text-white mb-6">About Us</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl">
            Established in 2014, {CLINIC_INFO.name} has been a beacon of dental excellence in Mumbai Central. 
            We combine high-tech equipment with a human touch to keep you smiling.
          </p>
        </div>
      </div>

      <section className="py-24 bg-white dark:bg-slate-950">
        <About />
      </section>

      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Heart />, title: "Care First", desc: "Every treatment plan is tailored to your comfort and health goals." },
              { icon: <Shield />, title: "Sterility", desc: "We follow international protocols for hygiene and sterilization." },
              { icon: <Users />, title: "Family Dental", desc: "From kids to seniors, we provide care for all age groups." },
              { icon: <Award />, title: "Quality", desc: "Using only premium materials and the latest dental technology." }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-clinic-100 dark:bg-clinic-900/30 text-clinic-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {/* Fixed TypeScript error by using React.ReactElement<any> to allow className prop injection */}
                  {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-8 h-8" })}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif mb-8">Our Vision</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed italic">
            "To be the most trusted name in dentistry in Mumbai, known for clinical precision, patient transparency, and spreading happiness through smilies."
          </p>
          <p className="mt-8 font-bold text-clinic-600">— Dr. Altaf Shaikh</p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
