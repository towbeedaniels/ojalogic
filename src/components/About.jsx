import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Visual Element: The "Logic" Graphic */}
          <div className="lg:w-1/2 relative">
            <div className="w-full h-[450px] bg-oja-green/5 rounded-[40px] flex items-center justify-center border-2 border-oja-green/20 relative overflow-hidden">
              {/* Background pattern for tech feel */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
              
              <div className="z-10 text-center p-8">
                <div className="text-6xl mb-4">🇳🇬</div>
                <h3 className="text-2xl font-bold text-oja-green">Born in Lagos</h3>
                <p className="text-oja-green/80 font-mono mt-2">v1.0.2025_Stable</p>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl">
              <p className="text-3xl font-black">100%</p>
              <p className="text-xs uppercase tracking-widest opacity-70">IT Oriented</p>
            </div>
          </div>

          {/* Content Element */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-black text-slate-900 leading-tight">
              Bridging the gap between <br/>
              <span className="text-oja-green">Tradition and Algorithm.</span>
            </h2>

            {/* BRAND SYNOPSIS (Under 300 Words) */}
            <p className="mt-8 text-lg text-slate-600 leading-relaxed">
              Ojalogic represents the next evolution of African commerce, where the organic 
              flow of the traditional market meets the precision of modern technology. 
              We are digitizing the <b>"Oja"</b> experience not by replacing it, but by 
              enhancing it with intelligent systems that simplify discovery, logistics, and trust. 
              Step into a marketplace where tradition is the heart, and logic is the engine.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold text-slate-900 border-l-4 border-oja-green pl-4">Our Mission</h4>
                <p className="mt-2 text-slate-500">To provide the high-performance infrastructure required for local vendors to compete in a global digital economy.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-slate-900 border-l-4 border-oja-green pl-4">Our Vision</h4>
                <p className="mt-2 text-slate-500">A future where every market transaction in Nigeria is powered by secure, transparent, and logical data.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;