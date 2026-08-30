import React, { useEffect, useRef, useState, useCallback } from 'react';

const TOTAL_FRAMES = 120;

export default function ScrollyHeroCanvas({ onProgressUpdate, onLoaded, children }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  
  // Smooth lerp state
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const animationFrameIdRef = useRef(null);

  // Preload all 120 4K Ultra HD frames
  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;
    const images = [];

    const updateProgress = () => {
      loadedCount++;
      const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
      setLoadProgress(pct);
      if (loadedCount === TOTAL_FRAMES && !isCancelled) {
        imagesRef.current = images;
        setIsReady(true);
        if (onLoaded) onLoaded();
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
      img.onload = updateProgress;
      img.onerror = () => {
        console.warn(`Failed to load frame ${frameNum}`);
        updateProgress();
      };
      images.push(img);
    }

    return () => {
      isCancelled = true;
    };
  }, [onLoaded]);

  // Render frame with 100% full-width cover scaling and crisp edge-to-edge delivery
  const renderFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    if (canvas.width !== Math.round(displayWidth * dpr) || canvas.height !== Math.round(displayHeight * dpr)) {
      canvas.width = Math.round(displayWidth * dpr);
      canvas.height = Math.round(displayHeight * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // High quality rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // 1. Clear background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, displayWidth, displayHeight);

    // 2. Full-Width Edge-to-Edge Cover Scaling (100% viewport width & height filled)
    const imgAspect = img.naturalWidth / img.naturalHeight; // 16:9
    const canvasAspect = displayWidth / displayHeight;

    let drawW, drawH;
    if (canvasAspect > imgAspect) {
      drawW = displayWidth;
      drawH = displayWidth / imgAspect;
    } else {
      drawH = displayHeight;
      drawW = displayHeight * imgAspect;
    }

    const drawX = (displayWidth - drawW) / 2;
    const drawY = (displayHeight - drawH) / 2;

    // Draw the 4K Ultra HD frame full-width edge-to-edge
    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    ctx.restore();
  }, []);

  // Smooth lerp render loop
  useEffect(() => {
    if (!isReady) return;

    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.18;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const frameToDraw = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      renderFrame(frameToDraw);
      animationFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    animationFrameIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [isReady, renderFrame]);

  // Scroll listener for sticky canvas progression
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalScrollable = container.offsetHeight - window.innerHeight;
      
      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / totalScrollable));

      const targetIndex = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
      targetFrameRef.current = targetIndex;

      if (onProgressUpdate) {
        onProgressUpdate(progress, targetIndex);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      const frameToDraw = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );
      renderFrame(frameToDraw);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [onProgressUpdate, renderFrame]);

  return (
    <div ref={containerRef} className="relative w-full h-[450vh] bg-void">
      {/* Sticky Full-Screen Edge-to-Edge Canvas Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center pointer-events-none">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover transition-opacity duration-500 pointer-events-none"
          style={{ 
            opacity: isReady ? 1 : 0,
            willChange: 'transform',
            transform: 'translateZ(0)'
          }}
        />

        {/* Ambient Top & Bottom Gradients */}
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-void via-void/40 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-void via-void/40 to-transparent pointer-events-none z-10" />

        {/* Floating Narrative Story Beats & Component Telemetry Overlays */}
        <div className="absolute inset-0 z-20 pointer-events-auto">
          {children}
        </div>
      </div>

      {/* Luxury Loading Screen */}
      {!isReady && (
        <div className="fixed inset-0 z-50 bg-void flex flex-col items-center justify-center text-white px-6">
          <div className="w-16 h-16 relative mb-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-20" />
            <div className="w-12 h-12 rounded-full border-2 border-t-sony-cyan border-r-sony-blue border-b-transparent border-l-transparent animate-spin" />
            <span className="text-[10px] font-mono tracking-widest text-sony-cyan font-bold">XM6</span>
          </div>
          
          <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-3 font-mono">
            Calibrating Fast 1080p Experience
          </p>

          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-3">
            <div 
              className="h-full bg-gradient-to-r from-sony-blue via-sony-cyan to-white transition-all duration-150 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          <span className="text-xs font-mono text-white/40">
            {loadProgress}% loaded (120 frames in Fast 1080p Full HD)
          </span>
        </div>
      )}
    </div>
  );
}
