import React from 'react';
import tobiImage from '../assets/tobi.jpeg'; // Path to your photo

const Founder = () => {
  return (
    <section id="founder" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-12">
          
          {/* Founder Image */}
          <div className="w-full md:w-1/3">
            <div className="relative group">
              <div className="absolute -inset-2 bg-oja-green rounded-[32px] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img 
                src={tobiImage} 
                alt="Oluwatobi Daniels" 
                className="relative rounded-[30px] w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              />
            </div>
          </div>

          {/* Founder Details */}
          <div className="w-full md:w-2/3">
            <span className="text-oja-green font-mono font-bold tracking-tighter uppercase text-sm">
              Head of Architecture
            </span>
            <h2 className="text-4xl font-black text-slate-900 mt-2">
              Oluwatobi Daniels
            </h2>
            
            {/* Founder Synopsis */}
            <p className="mt-6 text-lg text-slate-600 leading-relaxed italic">
              "Building Ojalogic isn't just about code; it's about translating the 
              vibrant energy of our Lagos markets into a language that technology 
              can understand and scale."
            </p>

            <p className="mt-4 text-slate-500">
              With a deep-rooted IT orientation and a lifelong passion for systems 
              optimization, Oluwatobi founded Ojalogic to empower local commerce. 
              By merging technical precision with the cultural heartbeat of the 
              'Oja,' he ensures that our platform remains as resilient as the people 
              it serves.
            </p>

            {/* IT Credentials / Tags */}
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600">Full-Stack Dev</span>
              <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600">IT Infrastructure</span>
              <span className="px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600">Lagos Startup Ecosystem</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;