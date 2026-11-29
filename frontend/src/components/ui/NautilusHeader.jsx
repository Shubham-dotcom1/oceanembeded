import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function NautilusHeader({ activeMode, setActiveMode }) {
  const [activeSection, setActiveSection] = useState('home');

  // Track scroll position to automatically highlight current section
  useEffect(() => {
    if (activeMode !== 'landing') return;

    const handleScroll = () => {
      const sections = ['home', 'technology', 'impact', 'about'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeMode]);

  const scrollTo = (id) => {
    setActiveSection(id);
    if (activeMode !== 'landing') {
      setActiveMode('landing');
      setTimeout(() => {
        if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between pointer-events-auto">
      {/* Brand Logo: Nautilus Circular Badge + NAUTILUS Text */}
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => scrollTo('home')}
      >
        <img 
          src="/images/nautilus-logo.jpg" 
          alt="NAUTILUS Logo" 
          className="w-10 h-10 rounded-full object-cover shadow-[0_0_16px_rgba(56,189,248,0.5)] border border-sky-400/50 group-hover:scale-105 transition-transform" 
        />
        <span className="font-extrabold text-xl tracking-[0.25em] text-white font-sans uppercase">
          NAUTILUS
        </span>
      </div>

      {/* Navigation Menu Links (Hidden when user is on dashboard) */}
      {activeMode !== 'dashboard' && (
        <nav className="hidden md:flex items-center gap-10 font-sans text-sm font-medium">
          {/* Home */}
          <button 
            onClick={() => scrollTo('home')}
            className={`relative py-1 transition-colors ${
              activeSection === 'home' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Home
            {activeSection === 'home' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full transition-all" />
            )}
          </button>

          {/* About */}
          <button 
            onClick={() => scrollTo('about')}
            className={`relative py-1 transition-colors ${
              activeSection === 'about' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            About
            {activeSection === 'about' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full transition-all" />
            )}
          </button>

          {/* Technology */}
          <button 
            onClick={() => scrollTo('technology')}
            className={`relative py-1 transition-colors ${
              activeSection === 'technology' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Technology
            {activeSection === 'technology' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full transition-all" />
            )}
          </button>

          {/* Impact */}
          <button 
            onClick={() => scrollTo('impact')}
            className={`relative py-1 transition-colors ${
              activeSection === 'impact' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Impact
            {activeSection === 'impact' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full transition-all" />
            )}
          </button>
        </nav>
      )}

      {/* CTA Button: Launch App -> */}
      <div>
        <button
          onClick={() => {
            if (activeMode === 'dashboard') {
              scrollTo('home');
            } else {
              setActiveMode('dashboard');
            }
          }}
          className="px-6 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#021029] font-bold text-sm tracking-wide flex items-center gap-2 shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          <span>{activeMode === 'dashboard' ? 'Back to Home' : 'Launch App'}</span>
          <ArrowRight className="w-4 h-4 text-[#021029]" />
        </button>
      </div>
    </header>
  );
}
