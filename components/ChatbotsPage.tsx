import React from 'react';

interface ChatbotsPageProps {
  onNavigate: (path: string) => void;
}

const ChatbotsPage: React.FC<ChatbotsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-deep text-brand-light min-h-screen">
      <section className="relative py-32 px-4 sm:px-8 lg:px-12 border-b border-brand-light/5 overflow-hidden">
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
            <span className="text-brand-accent text-xs font-bold tracking-[0.4em] uppercase italic">Service Deep-Dive</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-extrabold uppercase leading-[0.92] tracking-tighter mb-12">
            ELITE AI <br/> <span className="text-brand-accent italic">CHATBOTS</span>
          </h1>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <p className="text-2xl text-brand-light/70 leading-relaxed font-medium">
              Replace traditional sales, support, and reception workflows with smart AI chatbots. Our system manages inbound queries, lead qualification, bookings, and follow-ups around the clock with human-like conversations, instant responses, and uninterrupted service.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-brand-charcoal border border-brand-light/10 rounded-3xl">
                <h3 className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4">Technical Specs</h3>
                <ul className="space-y-3 text-brand-light/80 font-bold">
                  <li>• Custom Fine-tuned LLMs</li>
                  <li>• WhatsApp & Web Integration</li>
                  <li>• 99.8% Grounded Knowledge</li>
                </ul>
              </div>
              <div className="p-8 bg-brand-charcoal border border-brand-light/10 rounded-3xl">
                <h3 className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4">Operational Impact</h3>
                <ul className="space-y-3 text-brand-light/80 font-bold">
                  <li>• 24/7 Autonomous Support</li>
                  <li>• Direct Lead Qualification</li>
                  <li>• Continuous Self-Learning</li>
                </ul>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('contact')}
              className="bg-brand-accent text-brand-deep px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-brand-light transition-all shadow-2xl"
            >
              Request Implementation
            </button>
          </div>

          <div className="rounded-[3rem] overflow-hidden border border-brand-light/10 shadow-2xl h-[600px]">
            <img
              src="/images/ChatBot.png"
              alt="AI Chatbot Architecture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChatbotsPage;
