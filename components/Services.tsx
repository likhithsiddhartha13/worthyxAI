
import React from 'react';
import { Service } from '../types';

const SERVICES_DATA: Service[] = [
  {
    id: 'voice',
    title: 'AI Voice Agents',
    description: 'Autonomous voice systems that handle incoming and outgoing calls with perfect natural resonance.',
    icon: (
      <svg className="w-14 h-14 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    features: ['Receptionist', 'Support', 'Lead Qualify', 'Booking'],
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'High-performance, ultra-responsive digital platforms built with the latest modern frameworks.',
    icon: (
      <svg className="w-14 h-14 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    features: ['React SPAs', 'E-commerce', 'Dashboard Design', 'API Integration'],
  },
  {
    id: 'chat',
    title: 'AI Chatbots',
    description: 'Customized LLM-powered assistants that convert visitors into customers 24/7.',
    icon: (
      <svg className="w-14 h-14 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    features: ['WhatsApp/Web', 'CRM Sync', 'Multi-lingual', 'Auto-scheduling'],
  },
  {
    id: 'avatar',
    title: 'AI Avatars',
    description: 'Photo-realistic digital humans for your training videos, sales pitches, and social media.',
    icon: (
      <svg className="w-14 h-14 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ['Deep-fake Tech', 'Voice Cloning', 'Lip Sync', 'Expressive AI'],
  },
];

interface ServicesProps {
  onNavigate?: (path: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <section id="services" className="py-32 px-4 bg-brand-deep relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-3xl">
            <h2 className="text-brand-accent font-black text-5xl md:text-8xl mb-8 tracking-tighter uppercase italic">Our Expertise</h2>
            <p className="text-xl text-brand-light/60 font-medium">Tailored AI systems designed to eliminate bottlenecks and skyrocket productivity.</p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-[2px] bg-brand-accent mb-4"></div>
            <p className="text-xs uppercase tracking-[0.5em] font-bold text-brand-mid">Innovation First</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => {
                const pathMap: Record<string, string> = {
                  'voice': 'service-voice',
                  'web': 'service-web',
                  'chat': 'service-chat',
                  'avatar': 'service-avatar'
                };
                onNavigate?.(pathMap[service.id]);
              }}
              className="p-10 rounded-3xl border border-brand-light/5 bg-brand-charcoal hover:bg-brand-brown/10 hover:border-brand-accent/40 transition-all group cursor-pointer flex flex-col relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                  <span className="text-8xl font-black text-brand-light">{service.id[0].toUpperCase()}</span>
               </div>
              <div className="mb-8 group-hover:scale-110 transition-transform duration-500 relative z-10">
                {service.icon}
              </div>
              <h3 className="text-3xl font-black mb-6 text-brand-light uppercase italic tracking-tight relative z-10">{service.title}</h3>
              <p className="text-brand-light/60 leading-relaxed mb-10 flex-grow font-medium relative z-10">{service.description}</p>
              <div className="flex flex-wrap gap-2 relative z-10">
                {service.features.map((feat, i) => (
                  <span key={i} className="text-[9px] font-black bg-brand-deep border border-brand-light/10 px-4 py-1.5 rounded-full uppercase tracking-widest text-brand-mid group-hover:text-brand-accent group-hover:border-brand-accent/20">
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;