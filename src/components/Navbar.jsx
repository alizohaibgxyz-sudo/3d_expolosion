import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function Navbar({ onOpenPreorder, scrollProgress }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const nextState = sound.toggle();
    setAudioEnabled(nextState);
  };

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Technology', href: '#technology' },
    { name: 'Noise Cancelling', href: '#anc-simulator' },
    { name: 'Soundstage', href: '#audio-demo' },
    { name: 'Finishes', href: '#finishes' },
    { name: 'Specs', href: '#specs' },
  ];

  const handleLinkClick = (e, href) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top micro progress line */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-sony-blue via-sony-cyan to-white z-50 transition-all duration-75"
        style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
      />

      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/[0.07] py-3.5 shadow-2xl' 
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand & Product Model */}
          <div className="flex items-center space-x-3">
            <a 
              href="#" 
              onClick={() => sound.playClick()} 
              className="group flex items-center space-x-2.5 text-white focus:outline-none"
            >
              <span className="font-extrabold tracking-tight text-lg group-hover:text-sony-cyan transition-colors">
                SONY
              </span>
              <span className="text-white/30 font-light">|</span>
              <span className="text-sm font-medium tracking-wide text-white/90 group-hover:text-white transition-colors">
                WH-1000XM6
              </span>
            </a>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sony-blue/20 text-sony-cyan border border-sony-blue/30 tracking-wider uppercase">
              Flagship 2026
            </span>
          </div>

          {/* Center Links (Apple minimal style) */}
          <nav className="hidden md:flex items-center space-x-8 text-[13px] font-medium text-white/70">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                onMouseEnter={() => sound.playHover()}
                className="hover:text-white transition-colors duration-200 relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-sony-cyan group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right Action: Sound Toggle & CTA */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Tactile Audio Toggle */}
            <button
              onClick={toggleSound}
              title={audioEnabled ? "Disable tactile UI audio" : "Enable tactile UI audio"}
              className={`p-2 rounded-full border transition-all duration-300 ${
                audioEnabled 
                  ? 'bg-sony-blue/20 border-sony-cyan/50 text-sony-cyan shadow-glow-cyan' 
                  : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20'
              }`}
            >
              {audioEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            {/* Apple/Sony Style Gradient CTA Button */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenPreorder();
              }}
              onMouseEnter={() => sound.playHover()}
              className="relative group overflow-hidden rounded-full p-[1px] font-medium text-xs sm:text-sm focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-sony-blue to-sony-cyan rounded-full transition-all duration-300 group-hover:opacity-100 opacity-80" />
              <span className="relative block px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#08080C] text-white transition-all duration-300 group-hover:bg-transparent font-medium tracking-tight">
                <span className="flex items-center space-x-1.5">
                  <span>Pre-order</span>
                  <ChevronRight size={13} className="inline transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => {
                sound.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2 text-white/70 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0A0E]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 transition-all animate-fadeIn">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-base font-medium text-white/80 hover:text-sony-cyan transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-white/50">Tactile Audio Experience</span>
                <button
                  onClick={toggleSound}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white flex items-center space-x-2"
                >
                  {audioEnabled ? <Volume2 size={13} className="text-sony-cyan" /> : <VolumeX size={13} />}
                  <span>{audioEnabled ? "Audio On" : "Audio Off"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
