
import React from 'react';
import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import About from '../components/About';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      <StatsSection />
      
      <section className="py-24 bg-white dark:bg-slate-900">
        <About />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Link to="/about" className="inline-flex items-center gap-2 text-clinic-600 font-bold hover:gap-3 transition-all">
            Read more about Dr. Shaikh <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <Services />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Link to="/services" className="inline-flex items-center gap-2 bg-clinic-600 text-white px-8 py-3 rounded-full font-bold hover:bg-clinic-700 transition-colors shadow-lg shadow-clinic-600/20">
            View All Services
          </Link>
        </div>
      </section>
      
      <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
        <Testimonials />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
          <Link to="/reviews" className="inline-flex items-center gap-2 text-clinic-600 font-bold hover:gap-3 transition-all">
            View Patient Stories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <Contact />
      </section>
    </div>
  );
};

export default HomePage;
