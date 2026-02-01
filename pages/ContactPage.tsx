
import React from 'react';
import Contact from '../components/Contact';
import { CLINIC_INFO } from '../constants';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-slate-100 dark:bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-6xl font-serif text-slate-900 dark:text-white mb-6">Contact & Location</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl">
            We are conveniently located in Mumbai Central, easily accessible via rail and road.
          </p>
        </div>
      </div>

      <div className="py-24 bg-white dark:bg-slate-950">
        <Contact />
      </div>

      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Emergency Care</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Dental pain can't wait. We provide priority appointments for emergency cases during clinic hours.
              </p>
              <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-clinic-600 font-bold flex items-center gap-2">
                <Phone className="w-5 h-5" /> {CLINIC_INFO.phone}
              </a>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Parking Info</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                Street parking is available near the clinic. We recommend arriving 10 minutes early to find a spot.
              </p>
              <div className="text-slate-500 font-medium">Station: Mumbai Central (WR)</div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Online Support</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8">
                For reports, billing inquiries, or general questions, feel free to drop us an email or WhatsApp message.
              </p>
              <a href={`mailto:${CLINIC_INFO.email}`} className="text-clinic-600 font-bold flex items-center gap-2">
                <Mail className="w-5 h-5" /> Send Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
