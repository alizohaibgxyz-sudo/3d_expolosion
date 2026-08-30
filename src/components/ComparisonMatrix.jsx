import React, { useState } from 'react';
import { Check, X, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function ComparisonMatrix({ onOpenPreorder }) {
  const [filterCategory, setFilterCategory] = useState('all');

  const specs = [
    {
      category: 'noise-cancelling',
      feature: 'Noise Cancelling Engine',
      xm6: 'Dual QNe3 Neural (700k cycles/s)',
      xm5: 'Dual V1 + QN1 Processor',
      airpods: 'Apple H1 Chip (Dual)',
      bose: 'Custom Bose Immersive DSP',
      highlight: true
    },
    {
      category: 'noise-cancelling',
      feature: 'Microphone Array',
      xm6: '8 Beamforming + 2 Bone Conduction',
      xm5: '8 Microphones',
      airpods: '8 Microphones',
      bose: '6 Microphones',
      highlight: false
    },
    {
      category: 'audio',
      feature: 'Lossless Audio Codecs',
      xm6: 'LDAC (990kbps), LC3, AAC, SBC',
      xm5: 'LDAC (990kbps), AAC, SBC',
      airpods: 'AAC, SBC (No Hi-Res Lossless)',
      bose: 'aptX Adaptive, AAC, SBC',
      highlight: true
    },
    {
      category: 'audio',
      feature: 'Driver Composition',
      xm6: '30mm Carbon-Composite Dome + TPU Edge',
      xm5: '30mm Carbon Fiber Composite',
      airpods: '40mm Dynamic Driver',
      bose: '35mm Proprietary Bio-Cellulose',
      highlight: true
    },
    {
      category: 'audio',
      feature: 'AI Audio Upscaling',
      xm6: 'DSEE Ultimate Real-Time AI',
      xm5: 'DSEE Extreme',
      airpods: 'Adaptive EQ',
      bose: 'Custom EQ only',
      highlight: false
    },
    {
      category: 'battery',
      feature: 'Battery Playtime (ANC On)',
      xm6: '38 Hours',
      xm5: '30 Hours',
      airpods: '20 Hours',
      bose: '24 Hours',
      highlight: true
    },
    {
      category: 'battery',
      feature: 'Rapid Charge Speed',
      xm6: '3 min = 5 hours',
      xm5: '3 min = 3 hours',
      airpods: '5 min = 1.5 hours',
      bose: '15 min = 2.5 hours',
      highlight: true
    },
    {
      category: 'design',
      feature: 'Weight & Ergonomics',
      xm6: '245g (Zero-Pressure Headband)',
      xm5: '250g',
      airpods: '384.8g (Heavy)',
      bose: '252g',
      highlight: false
    },
    {
      category: 'connectivity',
      feature: 'Simultaneous Multipoint',
      xm6: '3 Devices Auto-Routing',
      xm5: '2 Devices',
      airpods: 'Apple Ecosystem Only',
      bose: '2 Devices',
      highlight: true
    },
  ];

  const filteredSpecs = filterCategory === 'all' 
    ? specs 
    : specs.filter(s => s.category === filterCategory);

  return (
    <section id="specs" className="relative py-32 bg-[#050505] text-white px-6 sm:px-12 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md mb-4">
            <Sparkles size={12} className="text-sony-cyan" />
            <span className="text-[11px] font-mono tracking-widest text-sony-cyan uppercase">
              Flagship Head-to-Head
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            How the XM6 leads the industry.
          </h2>

          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed">
            See how the Sony WH-1000XM6 stacks up against previous generations and category rivals.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center space-x-2 mb-10 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Specifications' },
            { id: 'noise-cancelling', label: 'Noise Cancelling' },
            { id: 'audio', label: 'Acoustic Fidelity' },
            { id: 'battery', label: 'Battery & Charging' },
            { id: 'connectivity', label: 'Connectivity' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setFilterCategory(tab.id);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                filterCategory === tab.id
                  ? 'bg-sony-blue text-white shadow-glow-blue border border-sony-cyan/30'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Matrix Table Container */}
        <div className="overflow-x-auto rounded-3xl border border-white/10 glass-panel shadow-2xl">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="p-5 text-xs font-mono uppercase tracking-wider text-white/50 w-1/3">
                  Specification
                </th>
                <th className="p-5 text-sm font-bold text-sony-cyan bg-sony-blue/10 border-x border-sony-cyan/30 relative">
                  <div className="flex items-center space-x-1.5">
                    <span>Sony WH-1000XM6</span>
                    <span className="text-[9px] px-1.5 py-0.2 bg-sony-cyan text-black font-extrabold rounded">NEW</span>
                  </div>
                </th>
                <th className="p-5 text-xs font-medium text-white/70">
                  Sony WH-1000XM5
                </th>
                <th className="p-5 text-xs font-medium text-white/70">
                  AirPods Max
                </th>
                <th className="p-5 text-xs font-medium text-white/70">
                  Bose QC Ultra
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-sm">
              {filteredSpecs.map((row, idx) => (
                <tr 
                  key={idx} 
                  className={`hover:bg-white/[0.02] transition-colors ${row.highlight ? 'bg-sony-blue/[0.02]' : ''}`}
                >
                  <td className="p-5 font-medium text-white/90">
                    {row.feature}
                  </td>
                  <td className="p-5 font-semibold text-white bg-sony-blue/10 border-x border-sony-cyan/20">
                    <span className="text-sony-cyan font-bold">{row.xm6}</span>
                  </td>
                  <td className="p-5 text-white/60">
                    {row.xm5}
                  </td>
                  <td className="p-5 text-white/60">
                    {row.airpods}
                  </td>
                  <td className="p-5 text-white/60">
                    {row.bose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Pre-order Banner */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-sony-blue/20 via-black to-sony-cyan/10 border border-sony-cyan/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-bold text-white mb-1">
              Ready to experience the new acoustic benchmark?
            </h4>
            <p className="text-sm text-white/60 font-light">
              Includes 30-day risk-free trial, custom engraving, and complimentary luxury hardshell case.
            </p>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onOpenPreorder();
            }}
            onMouseEnter={() => sound.playHover()}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-sony-blue to-sony-cyan text-white font-medium text-sm shadow-glow-blue hover:shadow-glow-cyan transition-all flex items-center space-x-2 shrink-0"
          >
            <span>Pre-order for $449.99</span>
            <ArrowRight size={15} />
          </button>
        </div>

      </div>
    </section>
  );
}
