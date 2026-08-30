import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, Radio, Sliders, Activity, Headphones, Play, Pause, RefreshCw } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function AudioVisualizerSection() {
  const [activeMode, setActiveMode] = useState('anc'); // 'anc' | 'ambient' | 'studio'
  const [isPlaying, setIsPlaying] = useState(true);
  const [bassLevel, setBassLevel] = useState(6);
  const [trebleLevel, setTrebleLevel] = useState(4);
  const [noiseReductionDb, setNoiseReductionDb] = useState(-42);
  const canvasRef = useRef(null);

  const modes = [
    {
      id: 'anc',
      name: 'Adaptive Noise Cancelling',
      desc: 'Suppresses low-frequency plane engines, subway rumble, and mid-frequency background chatter by up to 42dB.',
      icon: ShieldAlert,
      metric: '-42 dB',
      status: 'Neural Inversion Active'
    },
    {
      id: 'ambient',
      name: 'Ambient Transparency',
      desc: 'Bypasses outside voices and environmental awareness with natural spatial localization so you stay alert.',
      icon: Radio,
      metric: '20 Levels',
      status: 'Voice Boost Enabled'
    },
    {
      id: 'studio',
      name: 'Studio Master LDAC',
      desc: 'Uncompressed 96kHz / 24-bit high-resolution playback delivering pristine harmonic precision and dynamic range.',
      icon: Headphones,
      metric: '990 kbps',
      status: 'Bit-Perfect Lossless'
    }
  ];

  const handleModeChange = (id) => {
    sound.playClick();
    sound.playAncMode(id);
    setActiveMode(id);
    if (id === 'anc') setNoiseReductionDb(-42);
    if (id === 'ambient') setNoiseReductionDb(-8);
    if (id === 'studio') setNoiseReductionDb(-28);
  };

  // Real-time canvas audio wave simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let phase = 0;

    const render = () => {
      const width = canvas.width = canvas.clientWidth * window.devicePixelRatio;
      const height = canvas.height = canvas.clientHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      const dWidth = canvas.clientWidth;
      const dHeight = canvas.clientHeight;
      const centerY = dHeight / 2;

      ctx.clearRect(0, 0, dWidth, dHeight);

      // Grid Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < dWidth; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, dHeight);
        ctx.stroke();
      }
      for (let y = 0; y < dHeight; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(dWidth, y);
        ctx.stroke();
      }

      // Draw Center Baseline
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(dWidth, centerY);
      ctx.stroke();

      if (isPlaying) {
        phase += 0.04;
      }

      // 1. Ambient External Noise Waveform (Gray / Red inverted)
      if (activeMode === 'anc') {
        // Show cancelled ambient wave (inverted)
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 80, 80, 0.2)';
        ctx.lineWidth = 1.5;
        for (let x = 0; x < dWidth; x++) {
          const noise = Math.sin(x * 0.05 + phase * 1.5) * 12 + Math.sin(x * 0.02 - phase) * 8;
          ctx.lineTo(x, centerY + noise);
        }
        ctx.stroke();

        // Inversion wave (cyan cancellation)
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 214, 255, 0.25)';
        ctx.setLineDash([4, 4]);
        for (let x = 0; x < dWidth; x++) {
          const noise = Math.sin(x * 0.05 + phase * 1.5) * 12 + Math.sin(x * 0.02 - phase) * 8;
          ctx.lineTo(x, centerY - noise);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 2. Pure Music Audio Signal Waveform (Vibrant gradient)
      const gradient = ctx.createLinearGradient(0, 0, dWidth, 0);
      if (activeMode === 'anc') {
        gradient.addColorStop(0, '#0050FF');
        gradient.addColorStop(0.5, '#00D6FF');
        gradient.addColorStop(1, '#0050FF');
      } else if (activeMode === 'ambient') {
        gradient.addColorStop(0, '#00D6FF');
        gradient.addColorStop(0.5, '#38BDF8');
        gradient.addColorStop(1, '#818CF8');
      } else {
        gradient.addColorStop(0, '#A855F7');
        gradient.addColorStop(0.5, '#00D6FF');
        gradient.addColorStop(1, '#EC4899');
      }

      // Draw Multi-harmonic Music Wave
      const numLines = 3;
      for (let l = 0; l < numLines; l++) {
        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = l === 0 ? 2.5 : 1;
        ctx.globalAlpha = l === 0 ? 0.95 : 0.35;

        for (let x = 0; x < dWidth; x++) {
          const normX = x / dWidth;
          const bassMod = (bassLevel / 5) * 28;
          const trebleMod = (trebleLevel / 5) * 14;

          let yOffset = 0;
          if (activeMode === 'anc') {
            // Pristine, tight, powerful bass curve
            yOffset =
              Math.sin(normX * 12 + phase * 2 + l * 0.5) * bassMod +
              Math.sin(normX * 28 - phase * 3) * trebleMod +
              Math.cos(normX * 6 + phase) * (bassMod * 0.4);
          } else if (activeMode === 'ambient') {
            // Open, spacious curve with environmental harmonics
            yOffset =
              Math.sin(normX * 16 + phase * 1.8) * (bassMod * 0.8) +
              Math.sin(normX * 42 + phase * 2.5) * (trebleMod * 1.3) +
              Math.sin(normX * 60 + phase * 4) * 4;
          } else {
            // Studio master complex high-dynamic range
            yOffset =
              Math.sin(normX * 10 + phase * 2.2) * (bassMod * 1.2) +
              Math.sin(normX * 30 - phase * 3.5) * (trebleMod * 1.4) +
              Math.sin(normX * 80 + phase * 5) * (trebleMod * 0.6);
          }

          // Taper edges
          const windowMult = Math.sin(normX * Math.PI);
          yOffset *= windowMult;

          if (x === 0) ctx.moveTo(x, centerY + yOffset);
          else ctx.lineTo(x, centerY + yOffset);
        }
        ctx.stroke();
      }

      ctx.globalAlpha = 1.0;
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [activeMode, isPlaying, bassLevel, trebleLevel]);

  return (
    <section id="anc-simulator" className="relative py-32 bg-[#050505] text-white px-6 sm:px-12 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md mb-4">
            <Activity size={13} className="text-sony-cyan" />
            <span className="text-[11px] font-mono tracking-widest text-sony-cyan uppercase">
              Real-time DSP Acoustic Simulator
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Hear the power of silence.
          </h2>

          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed">
            Interact with the WH-1000XM6 dual-processor acoustic engine. Switch modes in real time to simulate noise isolation and studio response.
          </p>
        </div>

        {/* Interactive Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Mode Selector Cards (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            {modes.map((mode) => {
              const Icon = mode.icon;
              const isSelected = activeMode === mode.id;

              return (
                <button
                  key={mode.id}
                  onClick={() => handleModeChange(mode.id)}
                  onMouseEnter={() => sound.playHover()}
                  className={`w-full text-left p-6 rounded-3xl transition-all duration-300 border flex items-start space-x-4 relative overflow-hidden group ${
                    isSelected
                      ? 'bg-gradient-to-r from-sony-blue/20 to-sony-cyan/10 border-sony-cyan/50 shadow-glow-blue'
                      : 'bg-white/[0.02] border-white/[0.07] hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl border shrink-0 transition-all ${
                      isSelected
                        ? 'bg-sony-cyan/20 border-sony-cyan/40 text-sony-cyan scale-105'
                        : 'bg-white/5 border-white/10 text-white/60 group-hover:text-white'
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {mode.name}
                      </h4>
                      <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                        isSelected ? 'bg-sony-cyan/20 text-sony-cyan border border-sony-cyan/30' : 'text-white/40'
                      }`}>
                        {mode.metric}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed mb-3">
                      {mode.desc}
                    </p>

                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-sony-cyan animate-ping' : 'bg-white/20'}`} />
                      <span className="text-[11px] font-mono text-white/40">
                        {mode.status}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Real-time Oscilloscope & Controls (Right 7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sony-cyan opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-sony-cyan" />
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-white/80">
                  DSP Telemetry Analyzer // 96kHz Stream
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    sound.playClick();
                    setIsPlaying(!isPlaying);
                  }}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors text-xs flex items-center space-x-1 px-3"
                >
                  {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isPlaying ? 'Pause' : 'Resume'}</span>
                </button>
              </div>
            </div>

            {/* Canvas Oscilloscope */}
            <div className="w-full h-56 sm:h-64 bg-[#030305] rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center mb-6">
              <canvas ref={canvasRef} className="w-full h-full" />
              
              {/* Telemetry HUD Labels */}
              <div className="absolute top-3 left-4 text-[10px] font-mono text-white/40">
                MODE: <span className="text-sony-cyan uppercase font-bold">{activeMode}</span>
              </div>
              <div className="absolute top-3 right-4 text-[10px] font-mono text-white/40">
                ATTENUATION: <span className="text-emerald-400 font-bold">{noiseReductionDb} dB</span>
              </div>
              <div className="absolute bottom-3 left-4 text-[10px] font-mono text-white/30">
                20Hz ──────────────── 1kHz ──────────────── 40kHz
              </div>
            </div>

            {/* Real-time EQ Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-white/60">Clear Bass Response</span>
                  <span className="text-sony-cyan">+{bassLevel} dB</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={bassLevel}
                  onChange={(e) => {
                    sound.playHover();
                    setBassLevel(Number(e.target.value));
                  }}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-sony-cyan"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-white/60">High Treble Clarity</span>
                  <span className="text-sony-cyan">+{trebleLevel} dB</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={trebleLevel}
                  onChange={(e) => {
                    sound.playHover();
                    setTrebleLevel(Number(e.target.value));
                  }}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-sony-cyan"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
