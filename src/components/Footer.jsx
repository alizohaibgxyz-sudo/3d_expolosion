import React from 'react';
import { ShieldCheck, Leaf, Globe, ArrowUp } from 'lucide-react';
import { sound } from '../utils/audioSynthesizer';

export default function Footer({ onOpenPreorder }) {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030304] text-white/50 text-xs border-t border-white/[0.08] pt-20 pb-16 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Section: Eco / Environmental Initiative */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/[0.06]">
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <Leaf size={18} />
            </div>
            <div>
              <h5 className="text-white font-semibold text-sm mb-1">
                Zero Plastic Packaging
              </h5>
              <p className="text-white/50 font-light leading-relaxed">
                Packaged using 100% Sony Original Blended Material made from bamboo, sugarcane fibers, and post-consumer recycled paper.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-sony-blue/10 border border-sony-blue/20 text-sony-cyan shrink-0">
              <Globe size={18} />
            </div>
            <div>
              <h5 className="text-white font-semibold text-sm mb-1">
                Sony 'Road to Zero'
              </h5>
              <p className="text-white/50 font-light leading-relaxed">
                Manufactured in 100% renewable-energy powered facilities toward our environmental plan of zero environmental footprint.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h5 className="text-white font-semibold text-sm mb-1">
                2-Year Global Care
              </h5>
              <p className="text-white/50 font-light leading-relaxed">
                Backed by international concierge support and worldwide hardware service centers.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Section: Corporate Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div>
            <h6 className="text-white font-bold text-xs uppercase tracking-wider mb-4 font-mono">
              WH-1000XM6
            </h6>
            <ul className="space-y-2.5 font-light">
              <li><a href="#overview" onClick={() => sound.playHover()} className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="#technology" onClick={() => sound.playHover()} className="hover:text-white transition-colors">Acoustic Architecture</a></li>
              <li><a href="#anc-simulator" onClick={() => sound.playHover()} className="hover:text-white transition-colors">ANC Simulator</a></li>
              <li><a href="#finishes" onClick={() => sound.playHover()} className="hover:text-white transition-colors">Colorways Studio</a></li>
              <li><a href="#specs" onClick={() => sound.playHover()} className="hover:text-white transition-colors">Technical Specs</a></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-bold text-xs uppercase tracking-wider mb-4 font-mono">
              Audio Technologies
            </h6>
            <ul className="space-y-2.5 font-light">
              <li><span className="hover:text-white transition-colors cursor-default">QNe3 Processor</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">DSEE Ultimate AI</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">LDAC High-Resolution</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">360 Reality Audio</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Speak-to-Chat</span></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-bold text-xs uppercase tracking-wider mb-4 font-mono">
              Support & Service
            </h6>
            <ul className="space-y-2.5 font-light">
              <li><span className="hover:text-white transition-colors cursor-default">Sony Headphones Connect</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Firmware Updates</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Product Registration</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Warranty & Repair</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Recycling Program</span></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-bold text-xs uppercase tracking-wider mb-4 font-mono">
              Sony Corporation
            </h6>
            <ul className="space-y-2.5 font-light">
              <li><span className="hover:text-white transition-colors cursor-default">Design Center Tokyo</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Acoustic Research Labs</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Sustainability Portal</span></li>
              <li><span className="hover:text-white transition-colors cursor-default">Press & Media Assets</span></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 flex flex-col justify-between">
            <div>
              <span className="text-white font-extrabold text-xl tracking-tighter block mb-2">SONY</span>
              <p className="text-[11px] text-white/40 leading-normal">
                Inspired by the relentless pursuit of silence and pristine emotion through sound.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all text-xs border border-white/10 w-fit"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright and Legal Disclaimers */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
          <p>
            © {new Date().getFullYear()} Sony Corporation. All rights reserved. "SONY", "WH-1000XM6", "DSEE Ultimate", and "360 Reality Audio" are trademarks of Sony Group Corporation.
          </p>
          <div className="flex space-x-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Cookie Preferences</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
