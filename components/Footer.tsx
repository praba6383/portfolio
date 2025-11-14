
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-200 border-t border-slate-300">
      <div className="container mx-auto px-6 md:px-10 py-6 text-center text-slate-600">
        <p>&copy; {new Date().getFullYear()} Prabakaran. All Rights Reserved.</p>
        <p className="text-sm mt-1">Designed & Built with React and Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
