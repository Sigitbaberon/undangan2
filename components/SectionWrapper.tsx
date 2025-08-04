
import React from 'react';

interface SectionWrapperProps {
  children: React.ReactNode;
  id: string;
  className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, id, className = '' }) => {
  return (
    <section id={id} className={`min-h-screen w-full py-20 px-4 md:px-8 flex items-center justify-center relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 opacity-80"></div>
      <div className="absolute inset-0 bg-no-repeat bg-center bg-cover opacity-10" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/arabesque.png')"}}></div>
      <div className="relative z-10 w-full max-w-4xl mx-auto text-center text-white">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
