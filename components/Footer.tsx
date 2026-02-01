
import React from 'react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../constants';
import { Instagram, Facebook, Twitter, Mail, Smile } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white py-20 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-clinic-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">32</div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 rounded-full p-1">
                  <Smile className="w-3 h-3" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{CLINIC_INFO.name}</h2>
                <p className="text-xs text-slate-500 tracking-widest font-medium uppercase">{CLINIC_INFO.nameHindi}</p>
              </div>
            </div>
            <p className="text-slate-400 text-lg max-w-md mb-8">
              Providing premium dental care at Mumbai Central since 2014. Committed to delivering beautiful smilies and superior clinical results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-clinic-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-clinic-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-clinic-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href={`mailto:${CLINIC_INFO.email}`} className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-clinic-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/" className="hover:text-clinic-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-clinic-400 transition-colors">About Dr. Shaikh</Link></li>
              <li><Link to="/services" className="hover:text-clinic-400 transition-colors">Services</Link></li>
              <li><Link to="/reviews" className="hover:text-clinic-400 transition-colors">Patient Reviews</Link></li>
              <li><Link to="/book" className="hover:text-clinic-400 transition-colors">Book Online</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Newsletter</h4>
            <p className="text-slate-400 mb-6">Get dental health tips and offers delivered to your inbox.</p>
            <div className="flex bg-slate-900 rounded-xl overflow-hidden p-1">
              <input 
                type="email" 
                placeholder="Your Email"
                className="bg-transparent border-0 px-4 py-2 w-full focus:ring-0 text-sm"
              />
              <button className="bg-clinic-600 hover:bg-clinic-700 px-4 py-2 rounded-lg font-bold text-sm transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm font-medium">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
