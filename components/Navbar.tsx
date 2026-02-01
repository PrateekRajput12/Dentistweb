
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Smile } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md py-2' 
        : 'bg-white/50 dark:bg-slate-900/50 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="relative">
              <div className="w-12 h-12 bg-clinic-600 rounded-xl flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-clinic-600/20">
                32
              </div>
              <div className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 rounded-full p-1 shadow-md border-2 border-white dark:border-slate-900">
                <Smile className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-clinic-700 dark:text-clinic-400 leading-tight flex items-center gap-1">
                {CLINIC_INFO.name}
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider">{CLINIC_INFO.nameHindi}</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'text-clinic-600 dark:text-clinic-400 border-b-2 border-clinic-600 pb-1'
                    : 'text-slate-600 dark:text-slate-300 hover:text-clinic-600 dark:hover:text-clinic-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
            <Link
              to="/book"
              className="bg-clinic-600 hover:bg-clinic-700 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-md shadow-clinic-600/20"
            >
              Book Now
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 dark:text-slate-200 p-1"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b dark:border-slate-800 animate-in fade-in slide-in-from-top-4 duration-300 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`block px-3 py-4 text-base font-bold rounded-md ${
                  isActive(link.href)
                    ? 'bg-clinic-50 dark:bg-clinic-900/20 text-clinic-600'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="p-3">
              <Link
                to="/book"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-clinic-600 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-clinic-600/20"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
