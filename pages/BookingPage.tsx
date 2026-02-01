
import React from 'react';
import BookingForm from '../components/BookingForm';
import { Calendar, MessageSquare, Clock } from 'lucide-react';

const BookingPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 min-h-[80vh] flex flex-col">
      <div className="bg-clinic-50 dark:bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-serif text-slate-900 dark:text-white mb-6">Schedule Visit</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Choose your preferred time and service. We'll verify and confirm your slot instantly.
          </p>
        </div>
      </div>

      <div className="py-20 flex-grow bg-white dark:bg-slate-950">
        <BookingForm />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            { icon: <Clock />, title: "Quick & Easy", desc: "Takes less than a minute to book." },
            { icon: <MessageSquare />, title: "WhatsApp Confirm", desc: "Get details right on your phone." },
            { icon: <Calendar />, title: "Live Updates", desc: "We sync your booking with our live calendar." }
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-clinic-100 dark:bg-clinic-900/30 text-clinic-600 rounded-xl flex items-center justify-center flex-shrink-0">
                {/* Fixed TypeScript error by using React.ReactElement<any> to allow className prop injection */}
                {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-6 h-6" })}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
