import React, { useState } from 'react';

const Legal = () => {
  const [activeTab, setActiveTab] = useState('privacy');

  const sections = {
    privacy: {
      title: "Privacy Policy",
      content: `Ojalogic respects your business data. Under the Nigeria Data Protection Regulation (NDPR), we ensure that your KiniStock records—including inventory levels and expiry dates—are encrypted and never shared with unauthorized third parties. We collect data only to provide the 'Daily Brief' and optimize your market logic.`
    },
    terms: {
      title: "Terms of Service",
      content: `By using Ojalogic, you agree to our digital protocols. We provide the infrastructure (The Logic), but you maintain ownership of the trade (The Oja). Ojalogic is not liable for data inaccuracies caused by manual entry errors or local network downtime in the Lagos area.`
    },
    cookies: {
      title: "Cookie Logic",
      content: `We use essential session tokens to keep your dashboard secure. These small data nodes allow us to remember your preferences and ensure that your inventory synchronization remains seamless across devices.`
    }
  };

  return (
    <section id="legal" className="bg-slate-50 py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="text-4xl font-black text-slate-900 mb-10">Legal & <span className="text-oja-green">Compliance</span></h1>
        
        <div className="flex flex-col md:flex-row gap-12 bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
          {/* Sidebar Navigation */}
          <div className="md:w-1/3 flex flex-col gap-2">
            {Object.keys(sections).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`text-left px-6 py-4 rounded-2xl font-bold transition-all ${
                  activeTab === key 
                  ? 'bg-oja-green text-white shadow-lg' 
                  : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {sections[key].title}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{sections[activeTab].title}</h2>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
              {sections[activeTab].content}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Legal;