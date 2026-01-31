import React from 'react';

const Partners = () => {
  // Replace these with actual logo paths once you have them
  const partnerLogos = [
    { name: "Paystack", type: "Payments", logo: "https://cdn.brandfetch.io/idM5mrwtDs/theme/dark/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B" },
    { name: "GIG Logistics", type: "Logistics", logo: "https://cdn.brandfetch.io/idLoeMja5c/w/200/h/137/theme/dark/logo.png?c=1dxbfHSJFAPEGdCLU4o5B" },
    { name: "AWS", type: "Cloud Logic", logo: "https://cdn.brandfetch.io/idVoqFQ-78/theme/dark/logo.svg?c=1dxbfHSJFAPEGdCLU4o5B" },
    { name: "Moniepoint", type: "Settlements", logo: "https://cdn.brandfetch.io/id3TFiQ_Bi/w/1200/h/344/theme/dark/logo.png?c=1dxbfHSJFAPEGdCLU4o5B" },
  ];

  return (
    <section id="partners" className="py-20 bg-white border-y border-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-mono text-oja-green font-bold uppercase tracking-[0.2em]">The Ecosystem</h2>
          <p className="text-3xl font-black text-slate-900 mt-2 text-center mx-auto">
            Strategic Partners in <span className="text-oja-green">Logic.</span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
          {partnerLogos.map((partner, index) => (
            <div 
              key={index} 
              className="group flex flex-col items-center gap-4 transition-all duration-300 hover:opacity-100"
            >
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-12 w-auto grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                {partner.type}
              </span>
            </div>
          ))}
        </div>
        
        {/* Partnership CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm italic">
            Want to integrate your logic with the Ojalogic network? 
            <a href="#contact" className="ml-2 text-oja-green font-bold hover:underline underline-offset-4">
              Become a Partner →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Partners;