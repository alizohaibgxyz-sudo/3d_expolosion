import React, { useState } from 'react';
import { Check, Sparkles, Eye, Shield, Award } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function ColorwayStudio({ onSelectFinish }) {
  const [selectedColor, setSelectedColor] = useState('black');

  const finishes = [
    {
      id: 'black',
      name: 'Matte Carbon Black',
      subtitle: 'The Iconic Signature',
      desc: 'Finished in an ultra-fine matte micro-powder coating that repels fingerprints while absorbing 99.4% of incident ambient light for an uncompromising stealth silhouette.',
      accentHex: '#121214',
      borderGlow: 'rgba(255, 255, 255, 0.15)',
      highlights: ['Anti-fingerprint Oleophobic Layer', 'Graphite Anodized Sliders', 'Matte Synthetic Leather'],
      bgGradient: 'from-zinc-900/60 via-black to-zinc-950/80',
      badge: 'Classic Flagship'
    },
    {
      id: 'silver',
      name: 'Platinum Smoke Silver',
      subtitle: 'Sculptural Elegance',
      desc: 'Infused with nanoscale mica flakes that shift subtly from cool titanium silver to warm champagne gold under direct lighting. Designed for contemporary architectural minimalism.',
      accentHex: '#D1D5DB',
      borderGlow: 'rgba(209, 213, 219, 0.3)',
      highlights: ['Mica-Infused Pearlescent Coat', 'Champagne Gold Emblems', 'Mist Gray Memory Foam'],
      bgGradient: 'from-slate-800/40 via-black to-zinc-900/60',
      badge: 'Luxury Edition'
    },
    {
      id: 'navy',
      name: 'Midnight Eclipse Navy',
      subtitle: 'Corporate Executive',
      desc: 'A rich, deep oceanic indigo that reveals subtle electric cyan undertones under directional spotlights. Precision-milled for executives who demand discreet distinction.',
      accentHex: '#1E293B',
      borderGlow: 'rgba(0, 160, 255, 0.4)',
      highlights: ['Deep Indigo PVD Coating', 'Electric Cyan Accent Rings', 'Midnight Blue Protein Cushions'],
      bgGradient: 'from-blue-950/40 via-black to-slate-950/80',
      badge: 'Limited Run'
    }
  ];

  const currentFinish = finishes.find((f) => f.id === selectedColor) || finishes[0];

  const handleSelect = (id) => {
    sound.playClick();
    setSelectedColor(id);
  };

  return (
    <section id="finishes" className="relative py-32 bg-[#050505] text-white px-6 sm:px-12 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md mb-4">
            <Sparkles size={13} className="text-sony-cyan" />
            <span className="text-[11px] font-mono tracking-widest text-sony-cyan uppercase">
              Bespoke Industrial Finishes
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Crafted for the senses.
          </h2>

          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed">
            Every contour is finished with aerospace-grade durability and soft-touch tactile materials engineered to feel invisible on your head.
          </p>
        </div>

        {/* Color Switcher Component */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual Presentation Card (7 Cols) */}
          <div className="lg:col-span-7 relative h-[450px] sm:h-[520px] rounded-3xl glass-panel p-8 flex flex-col justify-between overflow-hidden border border-white/10">
            {/* Dynamic Ambient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${currentFinish.bgGradient} transition-all duration-700 pointer-events-none`} />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-sony-cyan bg-sony-cyan/10 px-3 py-1 rounded-full border border-sony-cyan/20">
                {currentFinish.badge}
              </span>
              <span className="text-xs font-mono text-white/40">
                Sony Design Studio Tokyo
              </span>
            </div>

            {/* Central Visual Graphic / Headphone Silhouette Representation */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
              <div className="w-56 h-56 sm:w-64 sm:h-64 relative flex items-center justify-center">
                {/* Glow ring */}
                <div 
                  className="absolute inset-0 rounded-full blur-2xl transition-all duration-700 opacity-60"
                  style={{
                    background: selectedColor === 'silver' ? 'rgba(255,255,255,0.2)' : selectedColor === 'navy' ? 'rgba(0,100,255,0.3)' : 'rgba(0,214,255,0.15)'
                  }}
                />
                
                {/* Large visual finish disc */}
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-white/20 relative shadow-2xl overflow-hidden flex items-center justify-center transition-all duration-700 group hover:scale-105">
                  <div 
                    className="absolute inset-0 transition-colors duration-700"
                    style={{
                      background: selectedColor === 'silver' 
                        ? 'radial-gradient(circle at 30% 30%, #E2E8F0 0%, #94A3B8 50%, #475569 100%)' 
                        : selectedColor === 'navy' 
                        ? 'radial-gradient(circle at 30% 30%, #1E3A8A 0%, #0F172A 70%, #020617 100%)' 
                        : 'radial-gradient(circle at 30% 30%, #27272A 0%, #18181B 70%, #09090B 100%)'
                    }}
                  />
                  
                  <div className="relative z-10 text-center">
                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-white/90 block">
                      {currentFinish.name}
                    </span>
                    <span className="text-[11px] font-mono text-white/50 tracking-widest uppercase mt-1 block">
                      Matte Precision Texture
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Highlights Bar */}
            <div className="relative z-10 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {currentFinish.highlights.map((h, i) => (
                <div key={i} className="flex items-center space-x-2 text-white/70">
                  <Check size={13} className="text-sony-cyan shrink-0" />
                  <span className="truncate">{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Color Selector List (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-2">
              Select Your Finish
            </h3>

            {finishes.map((finish) => {
              const isSelected = selectedColor === finish.id;

              return (
                <button
                  key={finish.id}
                  onClick={() => handleSelect(finish.id)}
                  onMouseEnter={() => sound.playHover()}
                  className={`w-full text-left p-6 rounded-3xl transition-all duration-300 border relative overflow-hidden group ${
                    isSelected
                      ? 'bg-white/[0.08] border-white/40 shadow-2xl scale-[1.02]'
                      : 'bg-white/[0.02] border-white/[0.06] hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {/* Color swatch dot */}
                      <span 
                        className="w-6 h-6 rounded-full border-2 border-white/20 shadow-inner flex items-center justify-center shrink-0"
                        style={{
                          background: finish.id === 'silver' ? '#CBD5E1' : finish.id === 'navy' ? '#1E3A8A' : '#18181B'
                        }}
                      >
                        {isSelected && <Check size={12} className={finish.id === 'silver' ? 'text-black' : 'text-white'} />}
                      </span>

                      <div>
                        <h4 className="text-lg font-bold text-white tracking-tight">
                          {finish.name}
                        </h4>
                        <span className="text-xs text-white/40 font-light">
                          {finish.subtitle}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono text-white/40 uppercase">
                      {finish.badge}
                    </span>
                  </div>

                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {finish.desc}
                  </p>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
