
import React from 'react';
import { CLINIC_INFO } from '../constants';

const StatsSection: React.FC = () => {
  return (
    <div className="bg-clinic-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {CLINIC_INFO.stats.map((stat, idx) => (
            <div key={idx} className="text-center text-white">
              <div className="text-4xl lg:text-5xl font-extrabold mb-2 tracking-tight">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-clinic-100 font-medium uppercase text-xs tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
