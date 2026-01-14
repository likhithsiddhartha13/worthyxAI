import React from 'react';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

const SERVICE_DETAILS = [
  {
    id: 'voice-agents',
    title: 'AI VOICE AGENTS',
    category: 'Communication Automation',
    description: 'Replace your entire cold calling, sales, and receptionist operations with ultra-realistic AI voice agents with human-grade emotional intelligence.',
    specs: ['Latency: < 400ms', 'Multi-lingual Support: 50+ Languages', 'Emotional Intelligence: Adaptive Tonal Response'],
    image: '/images/VoiceAgent.png',
    benefits: ['Scale to 10,000 concurrent calls', '0% turnover, 100% compliance', 'Instant CRM synchronization']
  },
  {
    id: 'web-dev',
    title: 'HIGH-PERFORMANCE WEB',
    category: 'Digital Infrastructure',
    description: 'Bespoke web platforms engineered for maximum conversion and lightning-fast loading speeds.',
    specs: ['Framework: Next.js & React.js', 'Core Web Vitals: 99+ Score', 'Edge Delivery: Global CDN Network'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1000',
    benefits: ['Sub-second page load speeds', 'Custom brutalist or modern UI/UX', 'SEO-first architecture']
  },
  {
    id: 'chatbots',
    title: 'ELITE AI CHATBOTS',
    category: 'Customer Success',
    description: 'Replace traditional sales, support, and reception workflows with smart AI chatbots that manage queries, leads, and bookings 24/7.',
    specs: ['Models: Custom Fine-tuned LLMs', 'Integration: WhatsApp, Slack, Custom Web', 'Accuracy: 99.8% Grounded Knowledge'],
    image: '/images/ChatBot.png',
    benefits: ['24/7 autonomous support', 'Direct lead qualification into CRM', 'Continuous learning from interaction']
  },
  {
    id: 'avatars',
    title: 'AI VIDEO AVATARS',
    category: 'Digital Presence',
    description: 'Replace traditional content creation with lifelike AI avatars that produce videos, explain ideas, and engage audiences at scale.',
    specs: ['Resolution: 4K Ultra HD', 'Sync: Frame-accurate lip-syncing', 'Voice: Studio-quality cloning'],
    image: '/images/AiAvatar.png',
    benefits: ['Personalized video for every lead', 'No camera, crew, or studio needed', 'Instant multi-language content generation']
  }
];

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-deep text-brand-light min-h-screen">
      {/* Services Hero */}
      <section className="relative h-[65vh] flex items-center px-4 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-brand-charcoal to-brand-deep">
        <div className="absolute inset-0 opacity-[0.05]">
          <div className="grid grid-cols-12 h-full w-full">
            {Array.from({length: 144}).map((_, i) => (
              <div key={i} className="border-[0.5px] border-brand-light"></div>
            ))}
          </div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-12 h-[2px] bg-brand-accent"></div>
            <span className="text-brand-accent text-xs font-bold tracking-[0.4em] uppercase">Professional Capabilities</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-extrabold uppercase leading-[0.92] tracking-tighter">
            SERVICES <br/> <span className="text-brand-accent">WE OFFER</span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg md:text-xl text-brand-light/60 font-medium border-l-4 border-brand-accent/40 pl-8 leading-relaxed">
            WorthyxAi provides the elite technical foundation for modern organizations aiming to dominate their industries through autonomous systems.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-48">
        {SERVICE_DETAILS.map((service, index) => (
          <div key={service.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 items-center`}>
            {/* Content */}
            <div className="flex-1 w-full">
              <span className="text-brand-accent font-bold text-[11px] tracking-[0.4em] uppercase mb-4 block">{service.category}</span>
              <h2 className="text-4xl md:text-6xl font-extrabold uppercase mb-8 tracking-tight leading-none">{service.title}</h2>
              <p className="text-xl text-brand-light/70 leading-relaxed mb-12 font-medium">{service.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-14">
                <div className="space-y-6">
                  <h4 className="text-brand-accent text-sm font-bold uppercase tracking-widest border-b border-brand-accent/20 pb-3">Technical Architecture</h4>
                  <ul className="space-y-4">
                    {service.specs.map((spec, i) => (
                      <li key={i} className="text-[14px] text-brand-light/90 font-bold tracking-wide flex items-start gap-4">
                        <span className="w-2 h-2 bg-brand-accent shrink-0 mt-1.5 rounded-full shadow-[0_0_8px_rgba(232,89,8,0.5)]"></span> 
                        <span className="leading-snug">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h4 className="text-brand-accent text-sm font-bold uppercase tracking-widest border-b border-brand-accent/20 pb-3">Operational Impact</h4>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="text-[14px] text-brand-light/90 font-bold tracking-wide flex items-start gap-4">
                        <span className="w-2 h-2 bg-brand-accent shrink-0 mt-1.5 rounded-full shadow-[0_0_8px_rgba(232,89,8,0.5)]"></span> 
                        <span className="leading-snug">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => {
                  const pathMap: Record<string, string> = {
                    'voice-agents': 'service-voice',
                    'web-dev': 'service-web',
                    'chatbots': 'service-chat',
                    'avatars': 'service-avatar'
                  };
                  onNavigate?.(pathMap[service.id]);
                }}
                className="bg-brand-accent text-brand-deep px-12 py-5 rounded-full font-bold uppercase text-sm tracking-widest hover:bg-brand-light hover:scale-105 transition-all shadow-2xl shadow-brand-accent/10"
              >
                View {service.title}
              </button>
            </div>

            {/* Image */}
            <div className="flex-1 w-full h-[450px] lg:h-[650px] relative group overflow-hidden rounded-[3rem] border border-brand-light/10 bg-brand-charcoal shadow-2xl">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute bottom-12 left-12 p-8 border-l-4 border-brand-accent bg-brand-charcoal/80 backdrop-blur-2xl rounded-r-2xl">
                <span className="text-[11px] font-bold uppercase tracking-widest block text-brand-light/70 mb-2">Live Status</span>
                <span className="text-3xl font-extrabold text-brand-accent uppercase tracking-tight">READY FOR DEPLOYMENT</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Global CTA */}
      <section className="py-40 px-4 text-center bg-brand-accent text-brand-deep relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h3 className="text-6xl md:text-[100px] font-extrabold uppercase tracking-tighter mb-12 leading-[0.85]">Built For <br/> Performance</h3>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl font-bold opacity-80 mb-20 leading-relaxed text-brand-deep">
            Our service architecture is modular, scalable, and designed for immediate ROI. 
            Stop managing manual tasks. Start managing systems.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-brand-deep text-brand-accent px-20 py-10 rounded-full text-3xl font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl active:scale-95"
          >
            Begin The Audit
          </button>
        </div>
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
           <div className="grid grid-cols-12 h-full w-full">
              {Array.from({length: 48}).map((_, i) => (
                  <div key={i} className="border border-brand-deep"></div>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;