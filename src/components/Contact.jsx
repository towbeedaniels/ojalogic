import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Contact Info & Map */}
          <div>
            <h2 className="text-4xl font-black text-slate-900">Connect with the <span className="text-oja-green">Hub.</span></h2>
            <p className="mt-4 text-slate-600 text-lg">
              Have questions about our market logic or technical infrastructure? 
              Reach out to our Lagos-based team.
            </p>

            {/* Map */}
            <div className="mt-10 w-full h-80 rounded-[32px] border border-slate-200 relative overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d703.6534222136185!2d3.5285351918363035!3d6.6093870241246995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sng!4v1767038243490!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 text-slate-700">
                <span className="bg-oja-green/10 p-3 rounded-full text-oja-green">📧</span>
                <span className="font-medium">hello@ojalogic.com.ng</span>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 shadow-sm">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-oja-green outline-none transition" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-oja-green outline-none transition" placeholder="name@ojalogic.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">How can we help?</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-oja-green outline-none transition appearance-none bg-white">
                  <option>Vendor Onboarding</option>
                  <option>Technical Partnership</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-oja-green outline-none transition" placeholder="Tell us what's on your mind..."></textarea>
              </div>
              <button className="w-full bg-oja-green text-white font-bold py-4 rounded-xl hover:bg-oja-green/90 transition-all shadow-lg">
                Send Logically
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;