import React from 'react';

const STEPS = [
  {
    title: 'Audit',
    desc: 'We analyze your current workflows to find optimization points.',
    icon: '01'
  },
  {
    title: 'Architect',
    desc: 'Our engineers design a custom AI roadmap tailored to your goals.',
    icon: '02'
  },
  {
    title: 'Automate',
    desc: 'Seamless deployment of AI agents and digital infrastructure.',
    icon: '03'
  },
  {
    title: 'Ascend',
    desc: 'Continuous monitoring and optimization for maximum ROI.',
    icon: '04'
  }
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-32 px-4 bg-brand-deep">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-5xl md:text-8xl font-black text-brand-accent mb-8 tracking-tighter uppercase italic leading-[0.9]">How&nbsp;&nbsp;We <br/> Work</h2>
            <p className="text-lg text-brand-light/60 font-medium mb-12">We don't just build tech; we build revenue-generating assets for your organization.</p>
            <div className="p-10 border border-brand-accent/20 rounded-3xl bg-brand-brown/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 blur-3xl -mr-16 -mt-16"></div>
                <span className="text-[10px] uppercase font-black tracking-[0.4em] text-brand-accent">Implementation Speed</span>
                <div className="mt-6 flex items-baseline gap-4 text-brand-light">
                    <span className="text-8xl font-black italic">7</span>
                    <span className="text-2xl font-black opacity-40 italic">DAYS</span>
                </div>
                <p className="text-sm mt-4 text-brand-mid italic font-medium">From audit to initial deployment</p>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-10">
            {STEPS.map((step, idx) => (
              <div key={idx} className="relative p-12 rounded-3xl border border-brand-light/5 bg-brand-charcoal group hover:border-brand-accent/30 transition-all flex flex-col justify-end min-h-[300px]">
                <span className="text-[120px] font-black text-brand-light/[0.03] absolute top-4 left-4 group-hover:text-brand-accent/5 transition-colors leading-none italic">
                  {step.icon}
                </span>
                <div className="relative z-10">
                  <h4 className="text-3xl font-black mb-6 uppercase tracking-tighter text-brand-accent italic">{step.title}</h4>
                  <p className="text-brand-light/60 leading-relaxed text-lg font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;