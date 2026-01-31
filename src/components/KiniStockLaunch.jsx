import React from 'react';

const KiniStockLaunch = () => {
  return (
    <section id="kinistock" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Visual: The KiniStock Interface */}
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 bg-oja-green rounded-full blur-3xl opacity-20"></div>
              
              <div className="relative bg-slate-800 border border-slate-700 rounded-[40px] p-8 shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                  <span className="bg-oja-green text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    V1 Launching Soon
                  </span>
                  <div className="text-oja-green/80 font-mono text-xs">STATUS: TRACKING_ACTIVE</div>
                </div>
                
                {/* Simulated Stock Logic UI */}
                <div className="space-y-6">
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                    <p className="text-xs text-slate-400 uppercase font-bold">Daily Brief Alert</p>
                    <p className="text-sm mt-1 text-oja-green/70 italic">"Oluwatobi, 12 items expire in 3 days. Action suggested."</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-slate-700/30 rounded-2xl flex flex-col items-center justify-center border border-slate-600">
                      <span className="text-2xl font-bold">142</span>
                      <span className="text-[10px] text-slate-400 uppercase">Total SKU</span>
                    </div>
                    <div className="h-24 bg-oja-green/20 rounded-2xl flex flex-col items-center justify-center border border-oja-green/50">
                      <span className="text-2xl font-bold text-oja-green/80">98%</span>
                      <span className="text-[10px] text-slate-400 uppercase">Accuracy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* KiniStock Content */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Meet <span className="text-oja-green">KiniStock</span>
            </h2>
            <h3 className="text-xl text-slate-400 mt-2 font-medium italic">The Intelligent Eyes of Ojalogic.</h3>
            
            <p className="mt-6 text-slate-300 text-lg leading-relaxed">
              KiniStock is the first specialized tool in the Ojalogic family. 
              Designed for the Nigerian retail landscape, it eliminates the 
              uncertainty of manual inventory. No more expired products on 
              shelves and no more "out of stock" surprises.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-oja-green font-bold">✓</span>
                <span><b>Expiry Logic:</b> Automated alerts before your products lose value.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-oja-green font-bold">✓</span>
                <span><b>The Daily Brief:</b> A concise 50-word summary sent to your phone every morning.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-oja-green font-bold">✓</span>
                <span><b>Offline Sync:</b> Specifically built for Lagos bandwidth fluctuations.</span>
              </li>
            </ul>

            <button className="mt-10 bg-oja-green hover:bg-oja-green/90 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-xl shadow-oja-green/20">
              Get KiniStock for your Business
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default KiniStockLaunch;