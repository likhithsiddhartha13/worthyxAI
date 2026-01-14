import React, { useEffect, useState, useRef } from 'react';

const AnimatedCounter: React.FC<{ value: string, duration?: number }> = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);

  // Extract number and suffix (e.g., "450" and "%" from "450%")
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, '');
  const isDecimal = value.includes('.');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(progress * numericValue);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, numericValue, duration]);

  return (
    <span ref={countRef}>
      {isDecimal ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
};

interface HeroProps {
  onNavigate?: (path: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden py-24 md:py-40 flex flex-col items-center justify-center bg-brand-deep min-h-screen">
      {/* Background Image Container */}
      <div className="absolute inset-0 -z-20">
        <img 
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2000" 
          alt="AI Human Integration" 
          className="w-full h-full object-cover opacity-60 scale-105"
        />
      </div>

      {/* Overlay Layers - lightened to show more image */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/70 via-brand-deep/40 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#010000_100%)] opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#E85908_0%,_transparent_60%)] opacity-[0.05]"></div>
      </div>

      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.1] pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
            {Array.from({length: 144}).map((_, i) => (
                <div key={i} className="border-[0.5px] border-brand-light/10"></div>
            ))}
        </div>
      </div>

      <div className="w-full px-4 sm:px-12 lg:px-20 xl:px-24 flex flex-col items-start relative z-10">
        <div className="max-w-5xl text-left">
          <h1 className="text-5xl md:text-8xl lg:text-[105px] font-extrabold mb-8 leading-[0.9] tracking-tighter text-brand-light uppercase drop-shadow-2xl">
            Integrate <br/>
            AI&nbsp;&nbsp;&nbsp;into <br/>
            <span className="text-brand-accent">your&nbsp;&nbsp;&nbsp;Business</span>
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mb-12 font-medium leading-relaxed text-brand-light drop-shadow-lg bg-brand-deep/10 backdrop-blur-[2px] rounded-lg">
            WorthyxAi builds the automated workforce of tomorrow. High-performance voice agents and intelligent digital ecosystems.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-start items-start">
            <a href="#services" className="bg-brand-accent text-brand-deep px-12 py-5 rounded-full font-extrabold text-base shadow-2xl shadow-brand-accent/20 hover:bg-brand-light transition-all text-center uppercase tracking-widest">
              Explore Services
            </a>
            <button
              onClick={() => onNavigate?.('contact')}
              className="px-12 py-5 rounded-full font-extrabold border-2 border-brand-light/20 text-brand-light hover:border-brand-accent hover:text-brand-accent transition-all text-base uppercase tracking-widest backdrop-blur-md"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-24 w-full max-w-7xl self-center rounded-[2.5rem] border border-brand-light/10 bg-brand-charcoal/40 backdrop-blur-2xl p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'Efficiency Boost', value: '450%' },
              { label: 'Calls Automated', value: '2M+' },
              { label: 'Success Rate', value: '99.9%' },
              { label: 'Active Clients', value: '150+' },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-start border-l-2 border-brand-accent/40 pl-6">
                <span className="text-4xl md:text-5xl font-extrabold text-brand-light mb-2 tracking-tight">
                  <AnimatedCounter value={stat.value} />
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-brand-mid">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;