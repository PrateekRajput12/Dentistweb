
import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h4 className="text-clinic-600 font-bold tracking-widest uppercase text-sm mb-4">Location</h4>
        <h2 className="text-4xl font-serif text-slate-900 dark:text-white mb-6">Visit Our Clinic</h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="space-y-8">
          <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Details</h3>
            <div className="space-y-6">
              <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center text-clinic-600 shadow-sm group-hover:bg-clinic-600 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">Phone</p>
                  <p className="text-lg font-medium text-slate-900 dark:text-white">{CLINIC_INFO.phone}</p>
                </div>
              </a>
              <a href={`mailto:${CLINIC_INFO.email}`} className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center text-clinic-600 shadow-sm group-hover:bg-clinic-600 group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">Email</p>
                  <p className="text-lg font-medium text-slate-900 dark:text-white">{CLINIC_INFO.email}</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center text-clinic-600 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">Address</p>
                  <p className="text-lg font-medium text-slate-900 dark:text-white">{CLINIC_INFO.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-clinic-50 dark:bg-clinic-900/20 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Opening Hours</h3>
            <div className="space-y-4">
              {CLINIC_INFO.hours.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 border-b border-clinic-100 dark:border-clinic-800 last:border-0">
                  <span className="font-bold text-slate-700 dark:text-slate-300">{item.days}</span>
                  <span className="text-clinic-600 dark:text-clinic-400 font-medium">{item.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-green-600 font-bold animate-pulse">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Clinic is Open Now
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="h-full min-h-[400px] rounded-[2rem] overflow-hidden shadow-xl border-8 border-white dark:border-slate-800">
            {/* Updated Google Maps URL to be more reliable for the Mumbai Central area */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.344464309325!2d72.81744157520478!3d18.960920482464734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce0e2b4f993d%3A0xa292067d71001402!2sMumbai%20Central%20Station!5e0!3m2!1sen!2sin!4v1739811800000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title={`${CLINIC_INFO.name} Location`}
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
