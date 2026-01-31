import React, { useState } from 'react';
import logo from './assets/logo.jpeg';
import Partners from './components/Partners';
import About from './components/About';
import KiniStockLaunch from './components/KiniStockLaunch';
import Founder from './components/Founder';
import Contact from './components/Contact';
import Legal from './components/Legal';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 py-6 md:px-12 bg-white sticky top-0 z-50 shadow-sm">
        <img src={logo} alt="Ojalogic" className="h-10 md:h-20 w-auto" />
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center font-medium">
          <a href="#about" className="hover:text-oja-green">About</a>
          <a href="#kinistock" className="hover:text-oja-green">KiniStock</a>
          <a href="#services" className="hover:text-oja-green">Services</a>
          <a href="#founder" className="hover:text-oja-green">Founder</a>
          <a href="#contact" className="hover:text-oja-green">Contact</a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-slate-900 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-slate-900 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-slate-900 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed inset-x-0 top-[73px] bg-white shadow-lg z-40 transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="flex flex-col px-6 py-6 space-y-4">
          <a 
            href="#about" 
            onClick={closeMenu}
            className="text-slate-900 font-medium hover:text-oja-green py-2"
          >
            About
          </a>
          <a 
            href="#kinistock" 
            onClick={closeMenu}
            className="text-slate-900 font-medium hover:text-oja-green py-2"
          >
            KiniStock
          </a>
          <a 
            href="#services" 
            onClick={closeMenu}
            className="text-slate-900 font-medium hover:text-oja-green py-2"
          >
            Services
          </a>
          <a 
            href="#founder" 
            onClick={closeMenu}
            className="text-slate-900 font-medium hover:text-oja-green py-2"
          >
            Founder
          </a>
          <a 
            href="#contact" 
            onClick={closeMenu}
            className="text-slate-900 font-medium hover:text-oja-green py-2"
          >
            Contact
          </a>
          <button 
            onClick={closeMenu}
            className="bg-oja-green text-white px-6 py-3 rounded-full font-bold mt-4 w-full"
          >
            Get Early Access
          </button>
        </div>
      </div>

      {/* HERO */}
      <header className="container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Market Intelligence <br />
            <span className="text-oja-green">Built on Logic.</span>
          </h1>
          <p className="mt-6 text-xl text-slate-600 leading-relaxed">
            Ojalogic is the intersection of ancestral marketplace wisdom and future-forward digital systems.
            We bridge the gap between local trade and global tech standards.
          </p>
          <button className="mt-10 bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold text-lg">
            Start Trading Smart
          </button>
        </div>
        <div className="lg:w-1/2 w-full aspect-square bg-slate-100 rounded-[40px] border-2 border-slate-200 flex items-center justify-center relative overflow-hidden">
          {/* This is a great spot for a tech-style illustration */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#15803d_1px,transparent_1px)] [background-size:20px_20px]"></div>
          <p className="font-mono text-oja-green text-sm">Initializing_Oja_Protocol...</p>
        </div>
      </header>

      {/* PARTNERS SECTION */}
      <Partners />

      {/* ABOUT SECTION */}
      <About />

      {/* KINISTOCK LAUNCH SECTION */}
      <KiniStockLaunch />

      {/* SERVICES GRID */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-slate-900">Market Infrastructure. Decoded.</h2>
              <p className="text-slate-500 mt-4 text-lg">
                We provide the technical backbone for modern African trade. From smart inventory
                syncing to secure payout logic, we handle the complexity so you can handle the growth.
              </p>
            </div>
            <button className="text-oja-green font-bold flex items-center gap-2 hover:underline">
              View full technical specs →
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon="📊"
              title="Predictive Inventory"
              desc="Our logic engines analyze market trends to tell you what will sell before it even hits the shelf."
            />
            <ServiceCard
              icon="🔐"
              title="Escrow-Based Logic"
              desc="Secure transaction protocols that ensure funds are only released when the 'Oja' promise is fulfilled."
            />
            <ServiceCard
              icon="🚛"
              title="Last-Mile Intelligence"
              desc="Smart routing for Lagos logistics, finding the fastest path from the market stall to the front door."
            />
            <ServiceCard
              icon="💳"
              title="Unified Payouts"
              desc="One dashboard to manage Naira, stablecoins, or credit. Settlement logic designed for the modern vendor."
            />
            <ServiceCard
              icon="📱"
              title="Mobile-First Nodes"
              desc="Manage your entire marketplace presence from a lightweight PWA designed for low-bandwidth areas."
            />
            <ServiceCard
              icon="📈"
              title="Growth Analytics"
              desc="Deep-dive data into customer behavior. Turn every click into a logical business decision."
            />
          </div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <Founder />

      {/* CONTACT SECTION */}
      <Contact />

      {/* LEGAL SECTION */}
      <Legal />

      {/* FOOTER */}
      <footer className="bg-white py-20 border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="max-w-sm">
            <img src={logo} alt="Ojalogic" className="h-10 mb-4 opacity-80" />
            <p className="text-sm text-slate-500 leading-relaxed">
              Built in Lagos, Ojalogic is a marketplace where tradition is the heart, 
              and logic is the engine. We are digitizing the 'Oja' experience for the global age.
            </p>
          </div>
          <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© 2026 Ojalogic. All Rights Reserved.</p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#legal" className="hover:text-oja-green">Privacy Policy</a>
              <a href="#legal" className="hover:text-oja-green">Terms of Service</a>
              <a href="#legal" className="hover:text-oja-green">Cookie Logic</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Sub-component for the Service Cards
const ServiceCard = ({ icon, title, desc }) => (
  <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-oja-green hover:shadow-lg transition-all group">
    <div className="text-4xl mb-4">{icon}</div>
    <h4 className="text-xl font-bold mb-3 text-slate-900">{title}</h4>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

export default App;