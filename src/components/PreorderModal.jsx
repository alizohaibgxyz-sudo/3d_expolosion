import React, { useState } from 'react';
import { X, Check, Sparkles, Shield, Truck, RotateCcw, CreditCard, ChevronRight, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audioSynthesizer';

export default function PreorderModal({ isOpen, onClose }) {
  const [selectedColor, setSelectedColor] = useState('black');
  const [engravingText, setEngravingText] = useState('');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [tradeInActive, setTradeInActive] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const basePrice = 449.99;
  const tradeInDiscount = tradeInActive ? 120.00 : 0;
  
  const addonsList = [
    { id: 'cable', name: '4.4mm Balanced Oxygen-Free Copper Cable', price: 49.99 },
    { id: 'stand', name: 'Aluminum Magnetic Qi2 Headphone Stand', price: 69.99 },
    { id: 'care', name: 'Sony Protect Plus (3-Year Accidental Damage)', price: 39.99 },
  ];

  const addonsTotal = selectedAddons.reduce((acc, curr) => {
    const item = addonsList.find(a => a.id === curr);
    return acc + (item ? item.price : 0);
  }, 0);

  const finalTotal = (basePrice - tradeInDiscount + addonsTotal).toFixed(2);

  const toggleAddon = (id) => {
    sound.playClick();
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter(a => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  const handleCheckout = () => {
    sound.playChime();
    setOrderPlaced(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0050FF', '#00D6FF', '#FFFFFF', '#60A5FA']
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0A0A0E] border border-white/10 rounded-3xl shadow-2xl overflow-y-auto flex flex-col text-white"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Header */}
        <div className="sticky top-0 bg-[#0A0A0E]/90 backdrop-blur-md p-6 border-b border-white/10 flex items-center justify-between z-20">
          <div className="flex items-center space-x-3">
            <span className="font-extrabold tracking-tight text-lg">SONY</span>
            <span className="text-white/30">|</span>
            <span className="text-sm text-white/80 font-medium">WH-1000XM6 Configurator</span>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {orderPlaced ? (
          /* Order Confirmation Screen */
          <div className="p-10 sm:p-16 flex flex-col items-center justify-center text-center my-auto">
            <div className="w-20 h-20 rounded-full bg-sony-cyan/20 border-2 border-sony-cyan flex items-center justify-center text-sony-cyan mb-6 shadow-glow-cyan">
              <Check size={36} />
            </div>

            <span className="text-xs font-mono text-sony-cyan uppercase tracking-widest mb-2">
              Pre-Order Confirmed // Priority Queue #0184
            </span>

            <h3 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">
              Welcome to pure silence.
            </h3>

            <p className="text-base text-white/60 max-w-md mb-8">
              Your customized Sony WH-1000XM6 in <span className="text-white font-semibold capitalize">{selectedColor}</span> is reserved. We'll send shipping and delivery telemetry to your email.
            </p>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 max-w-sm w-full mb-8 text-left text-xs font-mono space-y-2">
              <div className="flex justify-between text-white/60">
                <span>ESTIMATED DELIVERY:</span>
                <span className="text-white">Sep 18, 2026</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>LASER ENGRAVING:</span>
                <span className="text-sony-cyan">{engravingText || 'None'}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>TOTAL BILLED:</span>
                <span className="text-white font-bold">${finalTotal}</span>
              </div>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                setOrderPlaced(false);
                onClose();
              }}
              className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              Return to Experience
            </button>
          </div>
        ) : (
          /* Configurator Body */
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Col: Live Preview & Details (5 Cols) */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-6">
              <div className="p-6 rounded-3xl bg-[#060608] border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div 
                  className="w-36 h-36 rounded-full border border-white/20 shadow-2xl mb-4 transition-all duration-500 flex items-center justify-center"
                  style={{
                    background: selectedColor === 'silver' ? '#CBD5E1' : selectedColor === 'navy' ? '#1E3A8A' : '#18181B'
                  }}
                >
                  <span className="text-[10px] font-mono tracking-widest text-white/80 uppercase">
                    {selectedColor} Finish
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-1">
                  Sony WH-1000XM6
                </h4>
                <p className="text-xs text-white/50 mb-3">
                  Wireless Industry-Leading Noise Cancelling
                </p>

                {/* Laser Engraving Visual Simulator */}
                {engravingText && (
                  <div className="px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[11px] font-mono text-sony-cyan tracking-wider">
                    Engraved: "{engravingText}"
                  </div>
                )}
              </div>

              {/* Guarantees */}
              <div className="space-y-3 text-xs text-white/60">
                <div className="flex items-center space-x-2.5">
                  <Truck size={14} className="text-sony-cyan" />
                  <span>Free Express Next-Day Global Shipping</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <RotateCcw size={14} className="text-sony-cyan" />
                  <span>30-Day Risk-Free Audition Period</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Shield size={14} className="text-sony-cyan" />
                  <span>2-Year Official Sony Manufacturer Warranty</span>
                </div>
              </div>
            </div>

            {/* Right Col: Interactive Options (7 Cols) */}
            <div className="md:col-span-7 space-y-6">
              
              {/* 1. Color Choice */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 block mb-3">
                  1. Select Finish
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'black', label: 'Matte Black' },
                    { id: 'silver', label: 'Smoke Silver' },
                    { id: 'navy', label: 'Midnight Navy' },
                  ].map((color) => (
                    <button
                      key={color.id}
                      onClick={() => {
                        sound.playClick();
                        setSelectedColor(color.id);
                      }}
                      className={`p-3 rounded-2xl border text-xs font-medium transition-all ${
                        selectedColor === color.id
                          ? 'border-sony-cyan bg-sony-blue/20 text-white shadow-glow-blue'
                          : 'border-white/10 bg-white/[0.02] text-white/60 hover:text-white'
                      }`}
                    >
                      {color.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Free Custom Laser Engraving */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 flex items-center justify-between mb-2">
                  <span>2. Free Custom Laser Engraving</span>
                  <span className="text-sony-cyan text-[10px]">COMPLIMENTARY</span>
                </label>
                <input
                  type="text"
                  maxLength={18}
                  placeholder="Enter name, initials, or studio ID (max 18 chars)"
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none focus:border-sony-cyan focus:ring-1 focus:ring-sony-cyan transition-all"
                />
              </div>

              {/* 3. Trade-In Program */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 block mb-2">
                  3. Trade-in & Save
                </label>
                <button
                  onClick={() => {
                    sound.playClick();
                    setTradeInActive(!tradeInActive);
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    tradeInActive
                      ? 'border-emerald-400/50 bg-emerald-950/30'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-white block">
                      Trade in WH-1000XM4 / XM5 or category headphones
                    </span>
                    <span className="text-[11px] text-white/50 font-light">
                      Instant credit applied at checkout
                    </span>
                  </div>
                  <span className={`text-xs font-mono font-bold ${tradeInActive ? 'text-emerald-400' : 'text-white/40'}`}>
                    -$120.00
                  </span>
                </button>
              </div>

              {/* 4. Luxury Add-ons */}
              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-white/50 block mb-2">
                  4. Recommended Audiophile Accessories
                </label>
                <div className="space-y-2">
                  {addonsList.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                          isChecked
                            ? 'border-sony-cyan/50 bg-sony-blue/10 text-white'
                            : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center space-x-3 text-xs">
                          <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                            isChecked ? 'bg-sony-cyan border-sony-cyan text-black' : 'border-white/30'
                          }`}>
                            {isChecked && <Check size={11} strokeWidth={3} />}
                          </div>
                          <span>{addon.name}</span>
                        </div>
                        <span className="text-xs font-mono text-white/90 shrink-0">
                          +${addon.price}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Summary & Checkout CTA */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-white/50 block">Total Investment</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white">
                      ${finalTotal}
                    </span>
                    {tradeInActive && (
                      <span className="text-xs text-emerald-400 font-mono">
                        (Saved $120)
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  onMouseEnter={() => sound.playHover()}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-sony-blue to-sony-cyan text-white font-semibold text-sm shadow-glow-blue hover:shadow-glow-cyan hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2"
                >
                  <span>Confirm Pre-Order</span>
                  <ChevronRight size={15} />
                </button>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
