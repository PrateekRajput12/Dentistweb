
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../constants';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const message = `Hello 32 Whites Dental, I would like to book an appointment.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Service:* ${formData.service}%0A*Preferred Date:* ${formData.date}%0A%0AThank you!`;
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);
    
    // Reset form after a delay
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', service: '', date: '' });
    }, 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-clinic-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
        <div className="flex-1 p-10 lg:p-16 text-white flex flex-col justify-center">
          <h2 className="text-4xl lg:text-5xl font-serif mb-6 leading-tight">Ready for your best smile?</h2>
          <p className="text-clinic-200 text-lg mb-10">
            Fill out the form to schedule your appointment. We'll confirm your timing via WhatsApp within 30 minutes.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-clinic-800 rounded-2xl flex items-center justify-center text-clinic-400">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="text-lg">Instant WhatsApp confirmation</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-clinic-800 rounded-2xl flex items-center justify-center text-clinic-400">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="text-lg">Flexible rescheduling options</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-clinic-800 rounded-2xl flex items-center justify-center text-clinic-400">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="text-lg">Free initial consultation</p>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white dark:bg-slate-800 p-10 lg:p-16">
          {isSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Request Sent!</h3>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Redirecting to WhatsApp... Please send the message to confirm your booking.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-8 text-clinic-600 font-bold"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl p-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-clinic-500 transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl p-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-clinic-500 transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Preferred Date</label>
                  <input 
                    type="date" 
                    required
                    className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl p-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-clinic-500 transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-widest mb-2">Select Service</label>
                <select 
                  required
                  className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl p-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-clinic-500 transition-all appearance-none"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((s, idx) => (
                    <option key={idx} value={s.title}>{s.title}</option>
                  ))}
                  <option value="General Consultation">General Consultation</option>
                </select>
              </div>
              <button 
                type="submit"
                className="w-full bg-clinic-600 hover:bg-clinic-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-clinic-600/20 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02]"
              >
                <Send className="w-5 h-5" />
                Book via WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
