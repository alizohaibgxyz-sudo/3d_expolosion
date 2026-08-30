import React from 'react';
import { ChevronDown, Cpu, Mic, Volume2, Sparkles, Shield, Zap, ArrowRight, Crosshair } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function ScrollyStoryBeats({ progress, onOpenPreorder }) {
  // Helper to calculate opacity and transform based on scroll progress window
  const getBeatState = (start, peakStart, peakEnd, end) => {
    if (progress < start || progress > end) {
      return { opacity: 0, transform: 'translateY(20px)', pointerEvents: 'none', active: false };
    }
    let opacity = 1;
    let translateY = 0;

    if (progress < peakStart) {
      const t = (progress - start) / (peakStart - start);
      opacity = t;
      translateY = (1 - t) * 20;
    } else if (progress > peakEnd) {
      const t = (progress - peakEnd) / (end - peakEnd);
      opacity = 1 - t;
      translateY = -t * 20;
    }

    return {
      opacity,
      transform: `translateY(${translateY}px)`,
      pointerEvents: opacity > 0.25 ? 'auto' : 'none',
      active: opacity > 0.25
    };
  };

  // Beat 1: 0% - 16% (Hero Intro)
  const beat1 = getBeatState(0, 0.02, 0.12, 0.17);

  // Beat 2: 18% - 39% (Engineering Reveal)
  const beat2 = getBeatState(0.18, 0.22, 0.34, 0.39);

  // Beat 3: 41% - 63% (Adaptive ANC & Microphones)
  const beat3 = getBeatState(0.41, 0.46, 0.58, 0.63);

  // Beat 4: 65% - 84% (Sound & AI Upscaling)
  const beat4 = getBeatState(0.65, 0.69, 0.80, 0.84);

  // Beat 5: 86% - 100% (Reassembly & Final CTA)
  const beat5 = getBeatState(0.86, 0.90, 1.0, 1.0);

  return (
    <div className="relative w-full h-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col justify-center pointer-events-none select-none">
      
      {/* ================= BEAT 1: HERO INTRO (0 - 15%) ================= */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-between py-24 sm:py-28 text-center transition-all duration-300 ease-out pointer-events-none"
        style={{
          opacity: beat1.opacity,
          transform: beat1.transform,
          pointerEvents: beat1.pointerEvents
        }}
      >
        {/* Top Hero Text Overlay */}
        <div className="flex flex-col items-center max-w-4xl mx-auto mt-4 sm:mt-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md mb-6 shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-sony-cyan animate-pulse" />
            <span className="text-[11px] font-mono tracking-widest text-sony-cyan uppercase font-semibold">
              Sony Flagship // 2026 Edition
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white mb-3 leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] text-gradient-hero">
            Sony WH-1000XM6
          </h1>

          <p className="text-2xl sm:text-4xl font-light text-white tracking-tight mb-3 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            Silence, perfected.
          </p>

          <p className="text-sm sm:text-base text-white/70 max-w-xl font-light leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Flagship wireless noise cancelling, re-engineered for a world that never stops.
          </p>
        </div>

        {/* Telemetry Corner Badges */}
        <div className="w-full flex items-end justify-between px-2 sm:px-6">
          <div className="text-left font-mono text-[11px] text-white/50 space-y-1 drop-shadow-md hidden sm:block">
            <div>ACOUSTICS: <span className="text-white font-medium">30mm Carbon Dome</span></div>
            <div>PROCESSOR: <span className="text-sony-cyan font-medium">Dual QNe3 Neural</span></div>
          </div>

          {/* Center Scroll Prompt */}
          <div className="flex flex-col items-center space-y-2 opacity-80 animate-bounce mx-auto sm:mx-0">
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-white/60 uppercase">
              Scroll to explode engineering
            </span>
            <ChevronDown size={18} className="text-sony-cyan" />
          </div>

          <div className="text-right font-mono text-[11px] text-white/50 space-y-1 drop-shadow-md hidden sm:block">
            <div>WEIGHT: <span className="text-white font-medium">245g Cloud-Fit</span></div>
            <div>ANC RATING: <span className="text-sony-cyan font-medium">-42dB Peak Isolation</span></div>
          </div>
        </div>
      </div>

      {/* ================= BEAT 2: ENGINEERING REVEAL (15 - 40%) ================= */}
      <div
        className="absolute inset-0 flex items-center justify-between pointer-events-none transition-all duration-300 ease-out"
        style={{
          opacity: beat2.opacity,
          transform: beat2.transform,
          pointerEvents: beat2.pointerEvents
        }}
      >
        {/* Left Side: Clean Editorial Typography (No opaque box blocking the frames) */}
        <div className="max-w-md sm:max-w-lg pl-4 sm:pl-8 z-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sony-blue/20 border border-sony-cyan/30 backdrop-blur-md mb-4">
            <Cpu size={13} className="text-sony-cyan" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-sony-cyan font-bold">
              01 // Deconstructed Architecture
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.08] drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
            Precision-engineered<br />for silence.
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-white/80 font-light leading-relaxed drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <p>
              Custom carbon-composite drivers, sealed acoustic chambers, and optimized internal airflow deliver studio-grade clarity.
            </p>
            <p className="text-white/60 text-xs sm:text-sm">
              Every floating component is balanced to the sub-millimeter for non-fatiguing, cloud-weight comfort hour after hour.
            </p>
          </div>
        </div>

        {/* Floating Interactive Telemetry Pins pointing to exploded components */}
        <div className="hidden lg:flex flex-col space-y-6 pr-8 z-20">
          {/* Pin 1: Headband Suspension */}
          <div className="flex items-center space-x-3 text-right">
            <div>
              <span className="text-[10px] font-mono text-sony-cyan uppercase tracking-widest block font-bold">
                [ 01 ] Resin Suspension Yoke
              </span>
              <span className="text-xs text-white/90 drop-shadow-md">
                Zero-pressure weight distribution
              </span>
            </div>
            <div className="w-8 h-8 rounded-full border border-sony-cyan/60 bg-sony-cyan/10 flex items-center justify-center text-sony-cyan shadow-glow-cyan animate-pulse">
              <Crosshair size={14} />
            </div>
          </div>

          {/* Pin 2: Carbon Driver Dome */}
          <div className="flex items-center space-x-3 text-right">
            <div>
              <span className="text-[10px] font-mono text-sony-cyan uppercase tracking-widest block font-bold">
                [ 02 ] 30mm Carbon Composite Dome
              </span>
              <span className="text-xs text-white/90 drop-shadow-md">
                Ultra-stiff diaphragm up to 40kHz
              </span>
            </div>
            <div className="w-8 h-8 rounded-full border border-sony-cyan/60 bg-sony-cyan/10 flex items-center justify-center text-sony-cyan shadow-glow-cyan animate-pulse">
              <Crosshair size={14} />
            </div>
          </div>

          {/* Pin 3: Acoustic Cavity */}
          <div className="flex items-center space-x-3 text-right">
            <div>
              <span className="text-[10px] font-mono text-sony-cyan uppercase tracking-widest block font-bold">
                [ 03 ] Sealed Acoustic Chamber
              </span>
              <span className="text-xs text-white/90 drop-shadow-md">
                Pressure-equalized bass response
              </span>
            </div>
            <div className="w-8 h-8 rounded-full border border-sony-cyan/60 bg-sony-cyan/10 flex items-center justify-center text-sony-cyan shadow-glow-cyan animate-pulse">
              <Crosshair size={14} />
            </div>
          </div>
        </div>
      </div>

      {/* ================= BEAT 3: NOISE CANCELLING & MICROPHONES (40 - 65%) ================= */}
      <div
        className="absolute inset-0 flex items-center justify-between pointer-events-none transition-all duration-300 ease-out"
        style={{
          opacity: beat3.opacity,
          transform: beat3.transform,
          pointerEvents: beat3.pointerEvents
        }}
      >
        {/* Left Side: Micro-pins for microphones and chip */}
        <div className="hidden lg:flex flex-col space-y-6 pl-8 z-20">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-8 h-8 rounded-full border border-sony-cyan/60 bg-sony-cyan/10 flex items-center justify-center text-sony-cyan shadow-glow-cyan animate-pulse">
              <Mic size={14} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-sony-cyan uppercase tracking-widest block font-bold">
                [ 01 ] 8-Mic Beamforming Array
              </span>
              <span className="text-xs text-white/90 drop-shadow-md">
                Multi-directional ambient sound sampling
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-left">
            <div className="w-8 h-8 rounded-full border border-sony-cyan/60 bg-sony-cyan/10 flex items-center justify-center text-sony-cyan shadow-glow-cyan animate-pulse">
              <Cpu size={14} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-sony-cyan uppercase tracking-widest block font-bold">
                [ 02 ] Dual QNe3 Neural Silicon
              </span>
              <span className="text-xs text-white/90 drop-shadow-md">
                700,000 real-time calculations / sec
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Clean Editorial Typography (No opaque box) */}
        <div className="max-w-md sm:max-w-lg pr-4 sm:pr-8 ml-auto z-20 text-left sm:text-right">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sony-cyan/20 border border-sony-cyan/40 backdrop-blur-md mb-4">
            <Mic size={13} className="text-sony-cyan" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-sony-cyan font-bold">
              02 // Neural Noise Isolation
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.08] drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
            Adaptive noise cancelling,<br />redefined.
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-white/80 font-light leading-relaxed drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <p>
              Multi-microphone array listens in every direction with 8 precision sensors.
            </p>
            <p>
              Real-time noise analysis adjusts to atmospheric pressure and your environment 700,000 times per second.
            </p>
            <p className="text-sony-cyan font-normal text-xs sm:text-sm">
              Your music stays pure—planes, trains, and crowds instantly fade away.
            </p>
          </div>
        </div>
      </div>

      {/* ================= BEAT 4: SOUND & AI UPSCALING (65 - 85%) ================= */}
      <div
        className="absolute inset-0 flex items-center justify-between pointer-events-none transition-all duration-300 ease-out"
        style={{
          opacity: beat4.opacity,
          transform: beat4.transform,
          pointerEvents: beat4.pointerEvents
        }}
      >
        {/* Left Side: Clean Editorial Typography (No opaque box) */}
        <div className="max-w-md sm:max-w-lg pl-4 sm:pl-8 z-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sony-blue/20 border border-sony-cyan/30 backdrop-blur-md mb-4">
            <Volume2 size={13} className="text-sony-cyan" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-sony-cyan font-bold">
              03 // Acoustic Master & Upscaling
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.08] drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)]">
            Immersive,<br />lifelike sound.
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-white/80 font-light leading-relaxed drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <p>
              High-performance carbon drivers unlock microscopic detail, visceral bass depth, and lifelike texture in every track.
            </p>
            <p className="text-white/60 text-xs sm:text-sm">
              AI-enhanced DSEE Ultimate upscaling restores high-frequency harmonics to compressed streaming audio in real-time.
            </p>
          </div>
        </div>

        {/* Right Side: Audio Codec Badges floating cleanly */}
        <div className="hidden lg:flex flex-col space-y-4 pr-8 z-20 font-mono text-xs text-right">
          <div className="p-3 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md shadow-2xl">
            <span className="text-sony-cyan font-bold text-sm block">LDAC™ Lossless</span>
            <span className="text-white/50 text-[10px]">990 kbps / 96kHz / 24-bit</span>
          </div>
          <div className="p-3 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md shadow-2xl">
            <span className="text-sony-cyan font-bold text-sm block">360 Reality Audio</span>
            <span className="text-white/50 text-[10px]">Spherical spatial head-tracking</span>
          </div>
          <div className="p-3 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md shadow-2xl">
            <span className="text-sony-cyan font-bold text-sm block">DSEE Ultimate™</span>
            <span className="text-white/50 text-[10px]">Edge-AI audio upscaling</span>
          </div>
        </div>
      </div>

      {/* ================= BEAT 5: REASSEMBLY & FINAL CTA (85 - 100%) ================= */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-300 ease-out pointer-events-none"
        style={{
          opacity: beat5.opacity,
          transform: beat5.transform,
          pointerEvents: beat5.pointerEvents
        }}
      >
        <div className="max-w-3xl mx-auto flex flex-col items-center z-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sony-cyan/15 border border-sony-cyan/30 backdrop-blur-md mb-6 shadow-glow-cyan">
            <Sparkles size={13} className="text-sony-cyan" />
            <span className="text-[11px] font-mono tracking-widest text-sony-cyan uppercase font-bold">
              Harmonically Reassembled
            </span>
          </div>

          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white mb-4 leading-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
            Hear everything.<br />
            <span className="text-gradient-hero">Feel nothing else.</span>
          </h2>

          <p className="text-xl sm:text-2xl text-white/90 font-normal mb-2 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            WH-1000XM6. Designed for focus, crafted for comfort.
          </p>
          <p className="text-xs sm:text-sm text-white/50 font-light mb-8 max-w-md mx-auto drop-shadow-md">
            Engineered for airports, offices, and everything in between.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => {
                sound.playClick();
                onOpenPreorder();
              }}
              onMouseEnter={() => sound.playHover()}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-sony-blue to-sony-cyan text-white font-bold text-sm shadow-glow-blue hover:shadow-glow-cyan hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer pointer-events-auto"
            >
              <span>Experience WH-1000XM6</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="#specs"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/60 hover:bg-black/80 text-white font-medium text-sm border border-white/20 hover:border-white/40 backdrop-blur-md transition-all text-center cursor-pointer pointer-events-auto shadow-2xl"
            >
              See full specs
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
