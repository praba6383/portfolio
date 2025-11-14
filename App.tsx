import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Qualification from './components/Qualification';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 text-slate-700 antialiased">
      <div className="relative min-h-screen">
        <Header />
        <main id="content" className="pt-24">
          <div className="px-6 md:px-10 lg:px-20 xl:px-24 2xl:px-32 space-y-20 md:space-y-28">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Qualification />
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;