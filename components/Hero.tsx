
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, MessageCircle, Smile } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-12 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-clinic-100 dark:bg-clinic-900/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-teal-100 dark:bg-teal-900/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-clinic-100 dark:bg-clinic-900/50 text-clinic-700 dark:text-clinic-300 font-semibold text-sm mb-6 animate-fade-in">
              <Smile className="w-4 h-4 mr-2 text-yellow-500" />
              Over 1,500 Happy Smilies Created
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif text-slate-900 dark:text-white mb-6 leading-[1.1]">
              {CLINIC_INFO.tagline}
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0">
              Experience world-class dental care at <span className="font-bold text-clinic-600 dark:text-clinic-400">{CLINIC_INFO.name}</span>. Located in the heart of Mumbai Central, we provide advanced treatments with a gentle touch.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/book"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-clinic-600 hover:bg-clinic-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-clinic-600/20 transform hover:-translate-y-1"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-80">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900" src={`https://picsum.photos/32/32?random=${i}`} alt="Patient" />
                  ))}
                </div>
                <div className="text-sm font-medium">
                  <span className="text-clinic-600 dark:text-clinic-400">5.0 ⭐</span> (22+ reviews)
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
                alt="Modern Dental Clinic" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 rounded-xl shadow-xl">
                  <p className="font-bold text-slate-800 dark:text-white">{CLINIC_INFO.doctor}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Chief Dental Surgeon</p>
                </div>
              </div>
            </div>
            
            {/* Abstract floating elements */}
            <div className="absolute -top-6 -left-6 bg-yellow-400 text-slate-900 p-4 rounded-2xl shadow-lg hidden sm:block animate-bounce">
              <Smile className="w-8 h-8" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-clinic-600 text-white py-3 px-6 rounded-2xl shadow-lg hidden sm:block">
              <p className="font-bold text-sm">Gentle & Painless Care</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
