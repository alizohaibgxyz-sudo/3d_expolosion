import React, { useState } from 'react';
import { Cpu, BatteryCharging, Radio, Layers, Volume2, ShieldCheck, Compass, Sparkles, Sliders } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function BentoGrid() {
  const [activeCard, setActiveCard] = useState(null);

  const features = [
    {
      id: 'qne3',
      badge: 'Silicon Innovation',
      title: 'Sony QNe3 Processor',
      desc: 'Dual-core proprietary neural audio chip running at 700,000 algorithmic cycles per second to eradicate high-frequency human speech and low-frequency engine rumbles before they reach your eardrum.',
      colSpan: 'md:col-span-2',
      icon: Cpu,
      accent: 'from-blue-500/20 to-cyan-500/10',
      metric: '0.02ms',
      metricLabel: 'Ultra-low latency cancellation',
      interactive: '700k operations / sec'
    },
    {
      id: 'battery',
      badge: 'All-Day Endurance',
      title: '38-Hour High-Efficiency Battery',
      desc: '38 hours of continuous playback with ANC activated. Rapid USB-C PD charging gives 5 hours of lossless playtime from a lightning-fast 3-minute charge.',
      colSpan: 'md:col-span-1',
      icon: BatteryCharging,
      accent: 'from-emerald-500/20 to-cyan-500/10',
      metric: '38 hrs',
      metricLabel: 'ANC continuous playback',
      interactive: '3 min charge = 5 hrs'
    },
    {
      id: 'driver',
      badge: 'Acoustic Architecture',
      title: 'Carbon-Composite Dome Drivers',
      desc: 'Specially molded 30mm carbon-fiber dome with soft thermoplastic polyurethane edge enhances high-frequency sensitivity up to 40kHz with pristine distortion-free transients.',
      colSpan: 'md:col-span-1',
      icon: Layers,
      accent: 'from-purple-500/20 to-blue-500/10',
      metric: '40 kHz',
      metricLabel: 'Extended frequency ceiling',
      interactive: 'Carbon-Fiber TPU'
    },
    {
      id: 'spatial',
      badge: 'Immersive Experience',
      title: '360 Reality Audio & Dynamic Head Tracking',
      desc: 'Transforms any stereo feed into a 3D spherical soundfield with spatial head tracking that anchors the soundstage in front of you as you turn your head naturally.',
      colSpan: 'md:col-span-2',
      icon: Compass,
      accent: 'from-cyan-500/20 to-blue-600/10',
      metric: '360°',
      metricLabel: 'Spherical binaural mapping',
      interactive: '6-Axis Gyro Tracking'
    },
    {
      id: 'multipoint',
      badge: 'Seamless Connectivity',
      title: '3-Device Smart Multipoint Handoff',
      desc: 'Smoothly pairs with your laptop, phone, and tablet simultaneously. The XM6 automatically routes calls and audio based on active playback priority without manual disconnection.',
      colSpan: 'md:col-span-2',
      icon: Radio,
      accent: 'from-blue-600/20 to-indigo-500/10',
      metric: '3 Devices',
      metricLabel: 'Simultaneous auto-switch',
      interactive: 'Bluetooth 5.4 + LE Audio'
    },
    {
      id: 'speak',
      badge: 'Intelligent Interaction',
      title: 'Speak-to-Chat & Beamforming Voice',
      desc: 'As soon as you speak, the headphones automatically pause your music and amplify ambient surroundings so you can order a coffee or talk to colleagues effortlessly.',
      colSpan: 'md:col-span-1',
      icon: Volume2,
      accent: 'from-sky-500/20 to-cyan-500/10',
      metric: '8 Mics',
      metricLabel: 'AI beamforming voice pickup',
      interactive: 'Bone-conduction sensors'
    }
  ];

  return (
    <section id="technology" className="relative py-32 bg-[#050505] text-white px-6 sm:px-12 border-t border-white/[0.06]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sony-blue/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md mb-4 shadow-inner-glow">
            <Sparkles size={12} className="text-sony-cyan" />
            <span className="text-[11px] font-mono tracking-widest text-sony-cyan uppercase">
              Engineered Without Compromise
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Next-generation acoustic architecture.
          </h2>

          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed">
            Every component inside the WH-1000XM6 has been redesigned from the silicon up, setting a new benchmark for wireless audio fidelity and silence.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            const isHovered = activeCard === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => {
                  sound.playHover();
                  setActiveCard(item.id);
                }}
                onMouseLeave={() => setActiveCard(null)}
                className={`${item.colSpan} relative rounded-3xl p-8 sm:p-10 glass-card glass-card-hover overflow-hidden flex flex-col justify-between group cursor-default`}
              >
                {/* Dynamic gradient background */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-40 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none`} 
                />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-sony-cyan/90 px-3 py-1 rounded-full bg-sony-cyan/10 border border-sony-cyan/20">
                      {item.badge}
                    </span>
                    <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10 text-white/80 group-hover:text-sony-cyan group-hover:scale-110 transition-all duration-300">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-white/65 font-light leading-relaxed mb-8">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom Stat / Interactive Tag */}
                <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
                  <div>
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white block group-hover:text-sony-cyan transition-colors">
                      {item.metric}
                    </span>
                    <span className="text-xs text-white/40 font-mono">
                      {item.metricLabel}
                    </span>
                  </div>

                  <span className="text-xs font-mono text-white/50 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5">
                    {item.interactive}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
