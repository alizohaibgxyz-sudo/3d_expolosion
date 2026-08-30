import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ScrollyHeroCanvas from './components/ScrollyHeroCanvas';
import ScrollyStoryBeats from './components/ScrollyStoryBeats';
import BentoGrid from './components/BentoGrid';
import AudioVisualizerSection from './components/AudioVisualizerSection';
import ColorwayStudio from './components/ColorwayStudio';
import ComparisonMatrix from './components/ComparisonMatrix';
import PreorderModal from './components/PreorderModal';
import Footer from './components/Footer';
import { sound } from './utils/audioSynthesizer';
import { Headphones, Sparkles, ChevronRight, Activity } from 'lucide-react';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPreorderOpen, setIsPreorderOpen] = useState(false);
  const [showFloatingHud, setShowFloatingHud] = useState(false);

  // Monitor scroll for floating quick HUD
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const globalProgress = scrollY / (docHeight || 1);
      
      // Show floating quick HUD when scrolled past initial hero
      if (scrollY > 350) {
        setShowFloatingHud(true);
      } else {
        setShowFloatingHud(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleProgressUpdate = (progress, frameIndex) => {
    setScrollProgress(progress);
    setCurrentFrameIndex(frameIndex);
  };

  return (
    <div className="min-h-screen bg-void text-white selection:bg-sony-blue selection:text-white font-sans antialiased">
      
      {/* 1. Apple-style Minimal Glassmorphic Navbar */}
      <Navbar 
        onOpenPreorder={() => setIsPreorderOpen(true)} 
        scrollProgress={scrollProgress}
      />

      {/* 2. Core 120-Frame Scrollytelling Canvas Section */}
      <main id="overview" className="relative">
        <ScrollyHeroCanvas onProgressUpdate={handleProgressUpdate}>
          <ScrollyStoryBeats 
            progress={scrollProgress} 
            onOpenPreorder={() => setIsPreorderOpen(true)}
          />
        </ScrollyHeroCanvas>
      </main>

      {/* 3. Bento Grid Showcase of Innovations */}
      <BentoGrid />

      {/* 4. Interactive DSP Noise Cancelling & Audio Waveform Simulator */}
      <AudioVisualizerSection />

      {/* 5. Colorways & Finish Customization Studio */}
      <ColorwayStudio onSelectFinish={() => setIsPreorderOpen(true)} />

      {/* 6. Comparison Matrix against Rivals */}
      <ComparisonMatrix onOpenPreorder={() => setIsPreorderOpen(true)} />

      {/* 7. Sony Luxury Editorial Footer */}
      <Footer onOpenPreorder={() => setIsPreorderOpen(true)} />

      {/* 8. Pre-order Configurator Modal */}
      <PreorderModal 
        isOpen={isPreorderOpen} 
        onClose={() => setIsPreorderOpen(false)} 
      />

      {/* 9. Floating Minimal Quick-Action HUD (Appears during deeper scroll) */}
      <div 
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-30 transition-all duration-500 transform ${
          showFloatingHud && !isPreorderOpen ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="glass-panel px-4 py-2.5 rounded-full shadow-2xl flex items-center space-x-3 border border-white/10">
          <div className="flex items-center space-x-2 pr-2 border-r border-white/10 hidden sm:flex">
            <span className="w-2 h-2 rounded-full bg-sony-cyan animate-pulse" />
            <span className="text-xs font-medium text-white/90">Sony WH-1000XM6</span>
            <span className="text-[10px] font-mono text-white/40">$449.99</span>
          </div>

          <a
            href="#anc-simulator"
            onClick={() => sound.playClick()}
            className="text-xs text-white/70 hover:text-white transition-colors flex items-center space-x-1 px-2 py-1"
          >
            <Activity size={12} className="text-sony-cyan" />
            <span>ANC Sim</span>
          </a>

          <button
            onClick={() => {
              sound.playClick();
              setIsPreorderOpen(true);
            }}
            onMouseEnter={() => sound.playHover()}
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-sony-blue to-sony-cyan text-white text-xs font-semibold shadow-glow-blue hover:shadow-glow-cyan transition-all flex items-center space-x-1"
          >
            <span>Pre-order</span>
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

    </div>
  );
}
