
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-14">
       <div className="max-w-5xl mx-auto text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
        <div className="w-24 h-1 bg-[var(--color-accent)] mb-6 mx-auto md:mx-0"></div>
        <div className="space-y-4 text-slate-600 text-lg">
           <p>
            I am proficient with modern QA tools and technologies, including Selenium for automation, Postman for API testing, and core Java for scripting. My goal is to leverage my skills in a challenging role to contribute to the delivery of flawless software.
          </p>
          <p>
            With my MCA background and knowledge of methodologies like Agile and Waterfall, I design comprehensive test strategies. I excel at creating detailed test cases based on user requirements, identifying and reporting bugs using Jira, and working closely with development teams to resolve them efficiently.
          </p>

           <p>
            As a passionate QA Engineer, I thrive on ensuring the highest standards of quality. My experience covers the full Software Testing Life Cycle (STLC), including test planning, creating and executing test scripts with frameworks like TestNG, and performing thorough regression testing to fix defects after code changes.
          </p> 
        </div>
      </div>
    </section>
  );
};

export default About;
