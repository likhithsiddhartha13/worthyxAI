import React from 'react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const PHILOSOPHY = [
  {
    title: 'Precision Architecture',
    desc: 'We don\'t guess. We engineer. Every automated system is built on a bedrock of data-driven logic and robust AI frameworks.',
    icon: '01'
  },
  {
    title: 'The Human Edge',
    desc: 'AI is the engine, but human intuition is the navigator. We blend synthetic efficiency with strategic empathy.',
    icon: '02'
  },
  {
    title: 'Infinite Scale',
    desc: 'Our solutions are designed to grow as you do. Modular, cloud-native, and ready for global deployment.',
    icon: '03'
  }
];

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-brand-deep text-brand-light min-h-screen">
      {/* About Hero */}
      <section className="relative h-[70vh] flex items-center px-4 sm:px-8 lg:px-12 overflow-hidden border-b border-brand-light/5">
        <div className="absolute inset-0 opacity-[0.05]">
          <div className="grid grid-cols-6 md:grid-cols-12 h-full w-full">
            {Array.from({length: 144}).map((_, i) => (
              <div key={i} className="border-[0.5px] border-brand-light"></div>
            ))}
          </div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-12 h-[2px] bg-brand-accent"></div>
            <span className="text-brand-accent text-xs font-bold tracking-[0.4em] uppercase">The Worthyx Standard</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-extrabold uppercase leading-[0.92] tracking-tighter mb-12">
            WE ARE <br/> <span className="text-brand-accent">WORTHYX</span><span className="text-brand-light italic">AI</span>
          </h1>
          <p className="max-w-3xl text-xl md:text-2xl text-brand-light/60 font-medium leading-relaxed">
            A high-performance collective of AI architects, engineers, and strategists dedicated to redefining the limits of business efficiency through advanced automation.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-brand-light/5">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-8 leading-none">
              OUR <span className="text-brand-accent">MISSION</span>
            </h2>
            <div className="space-y-6 text-lg md:text-xl text-brand-light/70 font-medium leading-relaxed">
              <p>
                Founded on the belief that manual repetition is the enemy of progress, WorthyxAi exists to liberate talent from the mundane.
              </p>
              <p>
                We build the systems that work while you sleep, the voices that speak when you can't, and the intelligence that learns as you scale. Our goal is simple: to make your organization truly autonomous.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full aspect-video bg-brand-charcoal border border-brand-light/10 rounded-[2rem] relative overflow-hidden group">
             <img
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000"
                alt="AI Laboratory"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
             />
             <div className="absolute bottom-8 left-8 right-8">
                <span className="text-brand-accent font-bold uppercase tracking-widest text-xs block mb-2">Research & Development</span>
                <p className="text-brand-light font-bold text-lg uppercase tracking-tight">The Frontier of Synthetic Intelligence</p>
             </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col-reverse lg:flex-row gap-20 items-center">
          <div className="lg:w-1/3 w-full aspect-[3/4] bg-brand-charcoal border border-brand-light/10 rounded-[3rem] relative overflow-hidden group">
             <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000"
                alt="Founder"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 grayscale hover:grayscale-0"
             />
          </div>
          <div className="lg:w-2/3">
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-brand-accent"></div>
              <span className="text-brand-accent text-xs font-bold tracking-[0.4em] uppercase italic">Visionary Leadership</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight mb-8 leading-none">
              Meet Our <span className="text-brand-accent">Visionary Founder</span>
            </h2>
            <div className="space-y-6 text-lg md:text-xl text-brand-light/70 font-medium leading-relaxed italic border-l-4 border-brand-accent/20 pl-8">
              <p>
                Meet Likhith Siddhartha Kathula, the Founder and CEO of an AI Automation Agency built on the belief that businesses should focus on growth, not repetitive work. Driven by a strong vision for the future, he recognized early that artificial intelligence would become a business necessity, not just a trend.
              </p>
              <p>
                Because of this vision, he created the agency to help companies of all sizes adopt practical, affordable, and results-driven automation. Likhith leads with a hands-on, business-first approach—working closely with clients to identify inefficiencies and replace manual processes with intelligent systems. His mission is simple: help businesses scale faster by turning AI into a tool for real action and measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="py-32 bg-brand-charcoal border-y border-brand-light/5 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24">
            <h3 className="text-xs font-bold text-brand-accent uppercase tracking-[0.5em] mb-4">Core Philosophy</h3>
            <h2 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tighter">THE PILLARS OF <br/> PERFORMANCE</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {PHILOSOPHY.map((item, idx) => (
              <div key={idx} className="p-12 border border-brand-light/10 bg-brand-deep rounded-[2.5rem] hover:border-brand-accent/40 transition-all group">
                <span className="text-6xl font-extrabold text-brand-light/5 mb-8 block group-hover:text-brand-accent/10 transition-colors">
                  {item.icon}
                </span>
                <h4 className="text-2xl font-extrabold uppercase tracking-tight text-brand-light mb-6 group-hover:text-brand-accent transition-colors">
                  {item.title}
                </h4>
                <p className="text-brand-light/60 font-medium leading-relaxed tracking-wide">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-40 px-4 text-center bg-brand-accent text-brand-deep relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <h3 className="text-xs font-black uppercase tracking-[0.5em] mb-8">The Future</h3>
          <h2 className="text-5xl md:text-[120px] font-extrabold uppercase tracking-tighter leading-[0.95] mb-16">
            AUTONOMY <br/> IS THE NEW <br/> STANDARD
          </h2>
          <p className="max-w-2xl mx-auto text-xl md:text-2xl font-bold opacity-80 mb-20 leading-relaxed text-brand-deep">
            We are not just an agency. We are the architects of your digital evolution. Join us at the edge of possibility.
          </p>
          <button 
            onClick={() => onNavigate('home')}
            className="bg-brand-deep text-brand-accent px-16 py-8 rounded-full text-2xl font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl active:scale-95"
          >
            Work with us
          </button>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none">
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

export default AboutPage;