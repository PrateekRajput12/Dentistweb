
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Award, GraduationCap, Heart } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" alt="Clinic Interior" className="rounded-3xl h-64 w-full object-cover shadow-lg" />
            <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800" alt="Dental Equipment" className="rounded-3xl h-48 w-full object-cover shadow-lg" />
          </div>
          <div className="space-y-4 pt-12">
            <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800" alt="Dental Procedure" className="rounded-3xl h-48 w-full object-cover shadow-lg" />
            <img src="https://images.unsplash.com/photo-1593060547154-2886d6717567?auto=format&fit=crop&q=80&w=800" alt="Smiling Patient" className="rounded-3xl h-64 w-full object-cover shadow-lg" />
          </div>
        </div>

        <div className="flex-1">
          <h4 className="text-clinic-600 font-bold tracking-widest uppercase text-sm mb-4">About the Clinic</h4>
          <h2 className="text-4xl font-serif text-slate-900 dark:text-white mb-6 leading-tight">
            Meet {CLINIC_INFO.doctor}, Leading the Future of Dentistry
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Dr. Altaf Shaikh is dedicated to providing the highest quality dental care using state-of-the-art technology. With over 10 years of experience, he believes in a patient-first approach that prioritizes comfort, transparency, and clinical excellence.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="flex items-start gap-3">
              <div className="bg-clinic-100 dark:bg-clinic-900/30 p-2 rounded-lg">
                <GraduationCap className="w-5 h-5 text-clinic-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white">Certified Specialist</h5>
                <p className="text-sm text-slate-500">Expertise in advanced dental surgery.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-clinic-100 dark:bg-clinic-900/30 p-2 rounded-lg">
                <Award className="w-5 h-5 text-clinic-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white">Award Winning</h5>
                <p className="text-sm text-slate-500">Recognized for patient care excellence.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-clinic-100 dark:bg-clinic-900/30 p-2 rounded-lg">
                <Heart className="w-5 h-5 text-clinic-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white">Patient First</h5>
                <p className="text-sm text-slate-500">Dedicated to painless & comfortable visits.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-clinic-100 dark:bg-clinic-900/30 p-2 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-clinic-600" />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 dark:text-white">Hygiene Focused</h5>
                <p className="text-sm text-slate-500">Ultra-sterile clinical environment.</p>
              </div>
            </div>
          </div>

          <Link to="/book" className="inline-block bg-clinic-600 text-white px-8 py-3 rounded-full font-bold hover:bg-clinic-700 transition-colors shadow-lg">
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
