import React, { useState } from 'react';

interface HeaderProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPath }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (path.startsWith('#') && currentPath !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        const el = document.querySelector(path);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      onNavigate(path);
    }
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand-deep/95 backdrop-blur-xl border-b border-brand-light/10 w-full">
      <div className="px-4 sm:px-12 lg:px-20">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center cursor-pointer group ml-12 md:ml-32" onClick={(e) => handleNav('home', e)}>
            <span className="text-2xl font-extrabold tracking-tighter text-brand-accent uppercase group-hover:scale-105 transition-transform">
              WORTHYX<span className="text-brand-light italic">AI</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-12">
            <a 
              href="/" 
              onClick={(e) => handleNav('home', e)}
              className={`transition-colors font-bold uppercase tracking-widest text-[11px] ${currentPath === 'home' ? 'text-brand-accent' : 'text-brand-light/60 hover:text-brand-light'}`}
            >
              Home
            </a>
            <a 
              href="/services" 
              onClick={(e) => handleNav('services', e)}
              className={`transition-colors font-bold uppercase tracking-widest text-[11px] ${currentPath === 'services' ? 'text-brand-accent' : 'text-brand-light/60 hover:text-brand-light'}`}
            >
              Services
            </a>
            <a 
              href="/about" 
              onClick={(e) => handleNav('about', e)}
              className={`transition-colors font-bold uppercase tracking-widest text-[11px] ${currentPath === 'about' ? 'text-brand-accent' : 'text-brand-light/60 hover:text-brand-light'}`}
            >
              About Us
            </a>
            <a 
              href="/contact" 
              onClick={(e) => handleNav('contact', e)}
              className={`bg-brand-accent text-brand-deep px-8 py-3 rounded-full font-extrabold hover:bg-brand-light hover:scale-105 transition-all uppercase tracking-widest text-[11px] shadow-xl shadow-brand-accent/5 ${currentPath === 'contact' ? 'ring-2 ring-brand-accent ring-offset-2 ring-offset-brand-deep' : ''}`}
            >
              Get Started
            </a>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-light p-2 hover:text-brand-accent transition-colors"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-deep border-b border-brand-light/10 px-6 pb-10 pt-4 space-y-6">
          <a href="/" className="block text-brand-light/60 font-bold uppercase tracking-widest text-sm" onClick={(e) => handleNav('home', e)}>Home</a>
          <a href="/services" className="block text-brand-light/60 font-bold uppercase tracking-widest text-sm" onClick={(e) => handleNav('services', e)}>Services</a>
          <a href="/about" className="block text-brand-light/60 font-bold uppercase tracking-widest text-sm" onClick={(e) => handleNav('about', e)}>About Us</a>
          <div className="pt-4">
            <a href="/contact" className="inline-block w-full text-center bg-brand-accent text-brand-deep py-4 rounded-full font-extrabold uppercase tracking-widest text-sm" onClick={(e) => handleNav('contact', e)}>Get Started</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;