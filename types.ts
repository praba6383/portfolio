import React from 'react';

export interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
}