import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import VoiceAgentsPage from './components/VoiceAgentsPage';
import WebDevPage from './components/WebDevPage';
import ChatbotsPage from './components/ChatbotsPage';
import AvatarsPage from './components/AvatarsPage';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('home');

  // Simple router logic
  const navigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentPath) {
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'service-voice':
        return <VoiceAgentsPage onNavigate={navigate} />;
      case 'service-web':
        return <WebDevPage onNavigate={navigate} />;
      case 'service-chat':
        return <ChatbotsPage onNavigate={navigate} />;
      case 'service-avatar':
        return <AvatarsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      default:
        return (
          <>
            <Hero onNavigate={navigate} />
            <Services onNavigate={navigate} />
            <Process />
            <section id="cta" className="py-32 bg-brand-accent text-brand-deep text-center px-4 relative overflow-hidden">
              <div className="max-w-5xl mx-auto relative z-10">
                <h2 className="text-5xl md:text-8xl font-extrabold mb-10 uppercase tracking-tight leading-none">
                  Ready to automate <br/> your future?
                </h2>
                <p className="text-xl md:text-2xl mb-16 opacity-90 font-bold max-w-2xl mx-auto leading-relaxed text-brand-deep">
                  Join the elite businesses leveraging WorthyxAi to scale exponentially.
                </p>
                <button 
                  onClick={() => navigate('contact')}
                  className="inline-block bg-brand-deep text-brand-accent px-14 py-7 rounded-full text-xl font-bold hover:scale-105 transition-transform duration-300 shadow-2xl uppercase tracking-widest"
                >
                  Book a Strategy Session
                </button>
              </div>
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <div className="grid grid-cols-12 h-full w-full">
                    {Array.from({length: 48}).map((_, i) => (
                        <div key={i} className="border border-brand-deep/20"></div>
                    ))}
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-deep flex flex-col selection:bg-brand-accent selection:text-brand-deep">
      <Header onNavigate={navigate} currentPath={currentPath} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;