
import React from 'react';
import { 
  Smile, 
  Trash2, 
  Stethoscope, 
  Sparkles, 
  ShieldCheck, 
  Activity,
  Phone,
  MessageCircle,
  Clock,
  MapPin
} from 'lucide-react';

export const CLINIC_INFO = {
  name: "32 Smilies Dental",
  nameHindi: "32स्माइलीज डेंटल",
  tagline: "Spreading Happiness, One Smile at a Time",
  doctor: "Dr. Altaf Shaikh",
  location: "Shop No. 5, Near Mumbai Central Station, Mumbai Central, Maharashtra 400008",
  phone: "+91 91370 70624",
  phoneRaw: "919137070624",
  whatsapp: "919137070624",
  email: "info@32smiliesdental.com",
  stats: [
    { label: "Patient Rating", value: "5.0", suffix: "⭐" },
    { label: "Google Reviews", value: "22", suffix: "+" },
    { label: "Years Experience", value: "10", suffix: "+" },
    { label: "Happy Smilies", value: "1500", suffix: "+" }
  ],
  hours: [
    { days: "Mon - Sat", time: "10:00 AM - 09:00 PM" },
    { days: "Sunday", time: "Appointment Only" }
  ]
};

export const SERVICES = [
  {
    title: "General Dentistry",
    description: "Comprehensive check-ups and treatments for all your basic oral health needs.",
    icon: <Stethoscope className="w-8 h-8" />
  },
  {
    title: "Root Canal Treatment",
    description: "Painless procedures to save your natural teeth from infection and decay.",
    icon: <Activity className="w-8 h-8" />
  },
  {
    title: "Dental Implants",
    description: "Permanent solutions for missing teeth with a natural look and feel.",
    icon: <ShieldCheck className="w-8 h-8" />
  },
  {
    title: "Tooth Cleaning",
    description: "Professional scaling and polishing to keep your teeth bright and gums healthy.",
    icon: <Sparkles className="w-8 h-8" />
  },
  {
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, whitening, and aesthetic corrections.",
    icon: <Smile className="w-8 h-8" />
  },
  {
    title: "Dentures",
    description: "High-quality partial and complete dentures for comfort and functionality.",
    icon: <Trash2 className="w-8 h-8" />
  }
];

export const TESTIMONIALS = [
  {
    name: "Mohammad Yusuf",
    text: "Excellent service by Dr. Altaf. He explained the procedure clearly and it was painless.",
    rating: 5,
    date: "2 months ago"
  },
  {
    name: "Sarah Khan",
    text: "Very clean clinic and professional staff. Best dentist in Mumbai Central area.",
    rating: 5,
    date: "1 month ago"
  },
  {
    name: "Arjun Mehta",
    text: "I got my implants done here. Highly satisfied with the results and the care provided.",
    rating: 5,
    date: "3 weeks ago"
  },
  {
    name: "Fatimah Sayed",
    text: "Wonderful experience. Dr. Altaf is very patient and gentle. Highly recommended.",
    rating: 5,
    date: "4 months ago"
  }
];
