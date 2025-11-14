
import React from 'react';
import type { ExperienceItem } from '../types';

const experienceData: ExperienceItem[] = [
  {
    role: 'Tech Support & Lead Generation',
    company: 'S2 Payments and Tech Solutions',
    duration: 'May 2025 - Present',
    description: [
      'Daily Email Monitoring: Check and respond to client and internal emails promptly.',
      'Lead Generation: Identify and qualify potential leads through online research and coordinate with sales/marketing for follow-up.',
      'Service Explanation: Explain payment gateway services, pay-in/pay-out processes, and commercials to clients.'
    ]
  },
  {
    role: 'Software Testing & Transcation Monitorinr ',
    company: 'Neodigibiz Solutions & isoft IT Training (Training & Internship)',
    duration: '2022 - 2024 (2 Years)',
    description: [
      'Provided Merchant API Integration Support.',
      'Collaborated with the development team to resolve issues.',
      'Checked logs and resolved technical issues promptly.',
      'Conducted transaction monitoring to ensure system integrity.',
      'Performed daily backups of transaction data.'
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-4">Work Experience</h2>
      <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto mb-16"></div>
      <div className="relative max-w-5xl mx-auto">
        <div className="absolute left-0 md:left-1/2 w-0.5 h-full bg-slate-300 md:transform md:-translate-x-1/2"></div>
        {experienceData.map((item, index) => (
          <div key={index} className={`mb-12 md:mb-8 flex md:justify-between items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            {/* Right side empty on even, left side empty on odd */}
            <div className="hidden md:block w-5/12"></div>
            
            {/* Timeline Marker */}
            <div className="z-10 flex items-center order-1 bg-[var(--color-primary)] shadow-xl w-10 h-10 rounded-full absolute left-0 md:relative md:left-auto">
              <h1 className="mx-auto font-semibold text-lg text-white">{experienceData.length - index}</h1>
            </div>

            {/* Card Content */}
            <div className={`order-1 bg-white rounded-lg shadow-md w-full ml-10 md:ml-0 md:w-5/12 p-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl relative`}>
               {/* Arrow */}
              <div className={`absolute top-4 h-0 w-0 border-y-8 border-y-transparent ${index % 2 === 0 ? 'right-full border-r-8 border-r-white' : 'left-full border-l-8 border-l-white'} hidden md:block`}></div>
              
              <p className="mb-2 text-sm text-[var(--color-primary)] font-semibold">{item.duration}</p>
              <h3 className="mb-3 font-bold text-slate-900 text-xl">{item.role}</h3>
              <h4 className="mb-4 font-semibold text-slate-500 text-md">{item.company}</h4>
              <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm text-left">
                {item.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
