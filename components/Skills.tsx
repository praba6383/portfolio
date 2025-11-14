
import React from 'react';
import type { Skill } from '../types';

const SeleniumIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12.0001 2C12.5524 2 13.0001 2.44772 13.0001 3V11H21.0001C21.5524 11 22.0001 11.4477 22.0001 12C22.0001 17.5228 17.5229 22 12.0001 22C6.47724 22 2.00008 17.5228 2.00008 12C2.00008 6.47715 6.47724 2 12.0001 2ZM11.0001 4.04153C7.55837 4.54474 4.54482 7.55829 4.04161 11H11.0001V4.04153Z"></path></svg>
);
const TestNgIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
    <path d="M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8"></path>
    <line x1="12" y1="4" x2="12" y2="10"></line>
    <line x1="8" y1="4" x2="16" y2="4"></line>
    <polyline points="15 20 17 22 21 18"></polyline>
  </svg>
);
const JavaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm-2 5h-2V5h2v3zM4 19h16v2H4z" />
  </svg>
);
const JiraIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M11.29 2.26a1 1 0 0 1 1.42 0l9.03 9.03a1 1 0 0 1 0 1.42l-9.03 9.03a1 1 0 0 1-1.42 0l-9.03-9.03a1 1 0 0 1 0-1.42l9.03-9.03zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"></path></svg>
);
const PostmanIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M20.62 13.11c-.53-2.61-2.43-4.6-4.9-5.45-.61-.2-1.28-.29-1.95-.3V4.89c0-.66-.54-1.2-1.2-1.2s-1.2.54-1.2 1.2v2.47c-.67.01-1.34.1-1.95.3-2.47.86-4.37 2.84-4.9-5.45-.13.64-.19 1.3-.19 1.96s.06 1.32.19 1.96c.53 2.61 2.43 4.6 4.9 5.45.61.2 1.28.29 1.95.3v2.47c0 .66.54 1.2 1.2 1.2s1.2-.54 1.2-1.2v-2.47c.67-.01 1.34-.1 1.95-.3 2.47-.86 4.37-2.84 4.9-5.45.13-.64.19-1.3.19-1.96s-.06-1.32-.19-1.96zm-8.62 3.23c-1.3 0-2.35-1.05-2.35-2.35s1.05-2.35 2.35-2.35 2.35 1.05 2.35 2.35-1.05 2.35-2.35 2.35z"/>
  </svg>
);
const SqlIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
      <path d="M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zm0 2c4.42 0 8 1.79 8 4s-3.58 4-8 4-8-1.79-8-4 3.58-4 8-4zm0 16c-4.42 0-8-1.79-8-4v-1.55c1.47.9 3.99 1.55 7 1.55s5.53-.65 7-1.55V17c0 2.21-3.58 4-8 4z"/>
    </svg>
);
const MavenIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.23 14.23L7.4 12.85V18H5V6h2.4l3.38 3.38L14.15 6H16.6v12h-2.4v-5.15L10.77 16.23z"/>
  </svg>
);
const EclipseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM4 12a8 8 0 014.93-7.5-8.01 8.01 0 000 15A8 8 0 014 12z"/>
  </svg>
);
const GitIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M21.5 12.3c-.2-.2-.5-.3-.8-.3h-3.2l-1.9-1.9c.7-.6 1.1-1.4 1.1-2.4 0-1.8-1.5-3.3-3.3-3.3-1.8 0-3.3 1.5-3.3 3.3 0 1 .4 1.8 1.1 2.4l-1.9 1.9H6.1c-.3 0-.6.1-.8.3s-.3.5-.3.8c0 .3.1.6.3.8.2.2.5.3.8.3h3.2l1.9 1.9c-.7.6-1.1 1.4-1.1 2.4 0 1.8 1.5 3.3 3.3 3.3 1.8 0 3.3-1.5 3.3-3.3 0-1-.4-1.8-1.1-2.4l1.9-1.9h3.2c.3 0 .6-.1.8-.3s.3-.5.3-.8c0-.3-.1-.6-.3-.8zm-8.1 3.5c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zm0-10c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z"></path></svg>
);
const HtmlIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003L17.53 4.31l-13.106-.002.265 3.028h9.043l-.229 2.414H6.242l.245 2.76L12 17.41l5.51-1.464.453-5.196H7.03z"></path></svg>
);
const CssIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm16.582 7.64l.232-2.618H5.426l.265 3.028h9.043l-.23 2.484H6.15l.244 2.76L12 17.41l5.512-1.465.453-5.197h-4.32z"></path></svg>
);

const skills: Skill[] = [
  { name: 'Selenium', icon: <SeleniumIcon />, color: '#43B02A' },
  { name: 'TestNG', icon: <TestNgIcon />, color: '#F89824' },
  { name: 'Java', icon: <JavaIcon />, color: '#f89820' },
  { name: 'Jira', icon: <JiraIcon />, color: '#0052CC' },
  { name: 'Postman', icon: <PostmanIcon />, color: '#FF6C37' },
  { name: 'SQL', icon: <SqlIcon />, color: '#00758F' },
  { name: 'Maven', icon: <MavenIcon />, color: '#c71a36' },
  { name: 'Eclipse', icon: <EclipseIcon />, color: '#2C2255' },
  { name: 'Git', icon: <GitIcon />, color: '#F05032' },
  { name: 'HTML', icon: <HtmlIcon />, color: '#E34F26' },
  { name: 'CSS', icon: <CssIcon />, color: '#1572B6' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-14">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-4">Technical Skills</h2>
      <div className="w-24 h-1 bg-[var(--color-accent)] mx-auto mb-12"></div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div style={{ color: skill.color }} className="mb-4">{skill.icon}</div>
            <h3 className="text-lg font-semibold text-slate-800">{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;