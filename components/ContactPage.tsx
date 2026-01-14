import React, { useState } from 'react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'voice',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await fetch('https://hook.eu2.make.com/sfib6pqtmmvayobrt36scow7uikdqp58', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      // Still show success to user to maintain UX flow
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-deep flex items-center justify-center px-4">
        <div className="max-w-2xl w-full text-center border-2 border-brand-accent p-12 rounded-[3rem] bg-brand-charcoal shadow-[0_0_100px_rgba(232,89,8,0.1)]">
          <div className="w-24 h-24 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <svg className="w-12 h-12 text-brand-deep" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-5xl font-black text-brand-light uppercase tracking-tighter mb-6 italic">Transmission Received</h2>
          <p className="text-brand-mid text-xl font-medium mb-10">Our architects are reviewing your parameters. Expect a tactical response within 12 hours.</p>
          <button 
            onClick={() => onNavigate('home')}
            className="bg-brand-accent text-brand-deep px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-brand-light transition-all"
          >
            Return to Base
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-deep text-brand-light min-h-screen">
      {/* Contact Hero */}
      <section className="relative pt-32 pb-12 px-4 sm:px-8 lg:px-12 border-b border-brand-light/5 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="grid grid-cols-12 h-full w-full">
            {Array.from({length: 144}).map((_, i) => (
              <div key={i} className="border-[0.5px] border-brand-light"></div>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-12 h-[2px] bg-brand-accent"></div>
            <span className="text-brand-accent text-xs font-bold tracking-[0.4em] uppercase italic">Secure Uplink</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-extrabold uppercase leading-[0.92] tracking-tighter mb-12">
            INITIALIZE <br/> <span className="text-brand-accent italic">CONTACT</span>
          </h1>
        </div>
      </section>

      <section className="pt-12 pb-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Info Side */}
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-black uppercase italic text-brand-accent mb-6">Tactical Strategy</h3>
              <p className="text-brand-light/60 text-lg leading-relaxed font-medium">
                We don't do "discovery calls." We do strategic deep-dives. Tell us where the bottlenecks are, and we'll build the machine to break them.
              </p>
            </div>

            <div className="space-y-8">

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 bg-brand-charcoal border border-brand-light/10 flex items-center justify-center rounded-2xl group-hover:border-brand-accent transition-colors">
                  <svg className="w-6 h-6 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-brand-mid block mb-1">Headquarters</span>
                  <span className="text-xl font-bold tracking-tight">Hyderabad, India</span>
                </div>
              </div>
            </div>

            <div className="p-8 bg-brand-charcoal border border-brand-light/5 rounded-[2rem]">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-mid">Availability Matrix</span>
               </div>
               <p className="text-brand-light font-bold">Currently accepting Q3/Q4 implementation projects. Slots are limited.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-brand-charcoal p-8 md:p-12 rounded-[3rem] border border-brand-light/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-brand-mid ml-2">Your Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="E.g. Elon T." 
                    className="w-full bg-brand-deep border-2 border-brand-light/5 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors font-bold text-brand-light placeholder:text-brand-light/20"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase tracking-widest text-brand-mid ml-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="elon@mars.com" 
                    className="w-full bg-brand-deep border-2 border-brand-light/5 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors font-bold text-brand-light placeholder:text-brand-light/20"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-mid ml-2">Company / Organization</label>
                <input 
                  type="text" 
                  placeholder="X Corporation" 
                  className="w-full bg-brand-deep border-2 border-brand-light/5 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors font-bold text-brand-light placeholder:text-brand-light/20"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-mid ml-2">Primary Interest</label>
                <select 
                  className="w-full bg-brand-deep border-2 border-brand-light/5 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors font-bold text-brand-light appearance-none"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="voice">AI Voice Agents</option>
                  <option value="web">Web Development</option>
                  <option value="chat">AI Chatbots</option>
                  <option value="avatar">AI Video Avatars</option>
                  <option value="other">Full Spectrum Automation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-mid ml-2">Mission Brief</label>
                <textarea 
                  rows={4} 
                  placeholder="Describe your current bottleneck..." 
                  className="w-full bg-brand-deep border-2 border-brand-light/5 rounded-2xl p-4 focus:outline-none focus:border-brand-accent transition-colors font-bold text-brand-light placeholder:text-brand-light/20 resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-accent text-brand-deep py-6 rounded-2xl font-black uppercase tracking-[0.2em] italic hover:bg-brand-light hover:scale-[1.02] transition-all shadow-xl shadow-brand-accent/20 flex items-center justify-center gap-4"
              >
                Launch Implementation
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;