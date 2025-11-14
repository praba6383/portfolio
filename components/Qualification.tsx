
import React from 'react';

const QualificationCard: React.FC<{
  degree: string;
  institution: string;
  years: string;
}> = ({ degree, institution, years }) => (
  <div className="bg-white p-8 rounded-lg shadow-md w-full h-full flex flex-col justify-center">
    <div className="flex justify-center mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20" />
      </svg>
    </div>
    <h3 className="text-2xl font-bold text-slate-900">{degree}</h3>
    <p className="text-slate-600 mt-2">{institution}</p>
    <p className="text-[var(--color-primary)] text-sm mt-1 font-semibold">{years}</p>
  </div>
);

const Qualification: React.FC = () => {
  return (
    <section id="qualification" className="py-14">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Qualification</h2>
        <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto mb-12"></div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <QualificationCard 
            degree="Master of Computer Applications (MCA)"
            institution="Rajiv Gandhi College of Engineering & Technology (Pondicherry University)"
            years="Completed 2021 | 73%"
          />
          <QualificationCard 
            degree="Bachelor of Computer Applications (BCA)"
            institution="St.Joseph's College of Arts & Science (Tiruvalluvar University)"
            years="Completed 2019 | 69%"
          />
        </div>
      </div>
    </section>
  );
};

export default Qualification;
