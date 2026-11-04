import React, { useRef, useState, useEffect, useCallback } from 'react';
import './orbital-core.css';
import { PointerState, RippleColorType } from './types';
import { OrbitalRings } from './OrbitalRings';
import { OrbitalCore } from './OrbitalCore';
import { EnergyCanvas } from './EnergyCanvas';
import { cn } from '@/utils/cn';

export interface TheAfterhoursCoreProps {
  className?: string;
  onCoreResonance?: () => void;
}

export const TheAfterhoursCore: React.FC<TheAfterhoursCoreProps> = ({
  className,
  onCoreResonance,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<HTMLDivElement>(null);
  const midRingRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const wakeParallaxRef = useRef<(() => void) | null>(null);

  // Mutable reference to trigger canvas ripples without React state churn
  const triggerRippleRef = useRef<((type?: RippleColorType) => void) | null>(null);

  // Mutable Pointer state for 60-120fps RAF loop
  const pointerRef = useRef<PointerState>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
    isInside: false,
    isNearCore: false,
    lastMoveTime: 0,
    distanceFromCenter: 9999,
  });

  // Discrete React state ONLY for visual HUD / aura mode changes (not per-pixel mousemove)
  const [isPointerInside, setIsPointerInside] = useState(false);
  const [isNearCore, setIsNearCore] = useState(false);
  const [resonanceCount, setResonanceCount] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);
    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // =========================================================
  // ANIMATION ONE: 3D PARALLAX RAF LERP LOOP (Zero Mobile Stutter)
  // =========================================================
  useEffect(() => {
    let animationFrameId: number | null = null;
    let isVisible = true;
    let isLoopRunning = false;

    // Pause RAF when element is offscreen
    const container = containerRef.current;
    if (!container) return;

    // Cache geometry without forced layout thrashing on move
    const updateCachedRect = () => {
      if (containerRef.current) {
        cachedRectRef.current = containerRef.current.getBoundingClientRect();
      }
    };
    updateCachedRect();

    const resizeObserver = new ResizeObserver(() => {
      updateCachedRect();
    });
    resizeObserver.observe(container);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !isLoopRunning) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Current interpolated transform values
    let currentRotX = 0;
    let currentRotY = 0;
    let currentTransX = 0;
    let currentTransY = 0;

    const maxTilt = isReducedMotion ? 2.5 : 11; // degrees
    const maxShift = isReducedMotion ? 3 : 16;  // pixels
    const lerpFactor = 0.085; // smooth easing

    const updateParallax = () => {
      if (!isVisible) {
        isLoopRunning = false;
        return;
      }

      const pointer = pointerRef.current;

      // Target transforms based on normalized mouse coords (-1 to 1)
      const targetRotX = pointer.isInside ? -pointer.normalizedY * maxTilt : 0;
      const targetRotY = pointer.isInside ? pointer.normalizedX * maxTilt : 0;
      const targetTransX = pointer.isInside ? pointer.normalizedX * maxShift : 0;
      const targetTransY = pointer.isInside ? pointer.normalizedY * maxShift : 0;

      // Smooth interpolation (lerp)
      currentRotX += (targetRotX - currentRotX) * lerpFactor;
      currentRotY += (targetRotY - currentRotY) * lerpFactor;
      currentTransX += (targetTransX - currentTransX) * lerpFactor;
      currentTransY += (targetTransY - currentTransY) * lerpFactor;

      // Apply differential parallax to ring layers (outer moves most, core inverts)
      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `rotateX(${currentRotX * 1.25}deg) rotateY(${currentRotY * 1.25}deg) translate3d(${currentTransX * 1.2}px, ${currentTransY * 1.2}px, 0)`;
      }

      if (midRingRef.current) {
        midRingRef.current.style.transform = `rotateX(${currentRotX * 0.95}deg) rotateY(${currentRotY * 0.95}deg) translate3d(${currentTransX * 0.85}px, ${currentTransY * 0.85}px, 0)`;
      }

      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `rotateX(${currentRotX * 0.65}deg) rotateY(${currentRotY * 0.65}deg) translate3d(${currentTransX * 0.5}px, ${currentTransY * 0.5}px, 0)`;
      }

      // Holographic depth effect: Core moves subtly in opposition to give depth
      if (coreRef.current) {
        coreRef.current.style.transform = `rotateX(${currentRotX * 0.4}deg) rotateY(${currentRotY * 0.4}deg) translate3d(${-currentTransX * 0.45}px, ${-currentTransY * 0.45}px, 20px)`;
      }

      // If pointer is outside and transforms have settled, sleep the loop to save 100% CPU on mobile
      const isSettled =
        Math.abs(currentRotX) < 0.005 &&
        Math.abs(currentRotY) < 0.005 &&
        Math.abs(currentTransX) < 0.01 &&
        Math.abs(currentTransY) < 0.01;

      if (!pointer.isInside && isSettled) {
        isLoopRunning = false;
        animationFrameId = null;
        return;
      }

      animationFrameId = requestAnimationFrame(updateParallax);
    };

    const startLoop = () => {
      if (!isLoopRunning) {
        isLoopRunning = true;
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(updateParallax);
      }
    };

    wakeParallaxRef.current = startLoop;
    startLoop();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      resizeObserver.disconnect();
      wakeParallaxRef.current = null;
    };
  }, [isReducedMotion]);

  // =========================================================
  // POINTER TRACKING LOGIC (Zero Layout Thrashing on Move)
  // =========================================================
  const updatePointerCoords = useCallback((clientX: number, clientY: number) => {
    let rect = cachedRectRef.current;
    if (!rect) {
      if (!containerRef.current) return;
      rect = containerRef.current.getBoundingClientRect();
      cachedRectRef.current = rect;
    }

    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const dx = localX - centerX;
    const dy = localY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Normalized coordinates (-1 at left/top to +1 at right/bottom)
    const normX = Math.max(-1, Math.min(1, dx / centerX));
    const normY = Math.max(-1, Math.min(1, dy / centerY));

    // Core radius is ~21% of container width (approx 55-65px)
    const coreProximityThreshold = rect.width * 0.22;
    const nearCore = dist <= coreProximityThreshold;

    pointerRef.current = {
      x: localX,
      y: localY,
      normalizedX: normX,
      normalizedY: normY,
      isInside: true,
      isNearCore: nearCore,
      lastMoveTime: Date.now(),
      distanceFromCenter: dist,
    };

    if (nearCore !== isNearCore) {
      setIsNearCore(nearCore);
    }

    wakeParallaxRef.current?.();
  }, [isNearCore]);

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (containerRef.current) {
      cachedRectRef.current = containerRef.current.getBoundingClientRect();
    }
    setIsPointerInside(true);
    updatePointerCoords(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    updatePointerCoords(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    setIsPointerInside(false);
    setIsNearCore(false);
    pointerRef.current = {
      ...pointerRef.current,
      normalizedX: 0,
      normalizedY: 0,
      isInside: false,
      isNearCore: false,
      distanceFromCenter: 9999,
    };
    wakeParallaxRef.current?.();
  };

  // Touch Support (Passive so page scrolling isn't interrupted)
  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      updatePointerCoords(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (containerRef.current) {
      cachedRectRef.current = containerRef.current.getBoundingClientRect();
    }
    setIsPointerInside(true);
    if (e.touches && e.touches[0]) {
      updatePointerCoords(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  // =========================================================
  // ANIMATION TWO: CORE RESONANCE TRIGGER
  // =========================================================
  const handleTriggerResonance = useCallback(() => {
    // Trigger intense shockwave on canvas
    if (triggerRippleRef.current) {
      triggerRippleRef.current('resonance');
      // Secondary trailing harmonic wave
      setTimeout(() => {
        triggerRippleRef.current?.('magenta');
      }, 180);
    }

    setResonanceCount((prev) => prev + 1);
    onCoreResonance?.();
  }, [onCoreResonance]);

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handlePointerLeave}
      className={cn(
        'relative w-full max-w-[540px] aspect-square flex items-center justify-center select-none mx-auto orbital-3d-stage cursor-crosshair group touch-pan-y',
        className
      )}
      style={{ touchAction: 'pan-y' }}
      aria-label="THE AFTERHOURS CORE — Interactive Energy Portal"
    >
      {/* 1. ATMOSPHERIC NEBULA BACKGROUNDS */}
      <div
        className={cn(
          'absolute w-[125%] h-[125%] rounded-full blur-3xl pointer-events-none transition-all duration-700 -z-10',
          isNearCore
            ? 'bg-gradient-to-tr from-ah-purpleDeep/45 via-ah-bright-violet/30 to-ah-magenta/40 scale-105'
            : isPointerInside
            ? 'bg-gradient-to-tr from-ah-purpleDeep/35 via-ah-violet/25 to-ah-magenta/30 scale-100'
            : 'bg-gradient-to-tr from-ah-purpleDeep/25 via-ah-violet/15 to-ah-magenta/20 scale-95 animate-pulse-glow'
        )}
      />

      <div
        className={cn(
          'absolute w-[85%] h-[85%] rounded-full blur-2xl pointer-events-none transition-opacity duration-500 -z-10',
          isPointerInside
            ? 'bg-gradient-to-bl from-ah-magenta/25 via-ah-bright-violet/20 to-transparent opacity-85'
            : 'bg-gradient-to-bl from-ah-magenta/15 via-ah-bright-violet/10 to-transparent opacity-60'
        )}
      />

      {/* 2. HIGH PERFORMANCE 2D CANVAS (Magnetic Trail, Ripples, Particles) */}
      <EnergyCanvas
        pointerRef={pointerRef}
        onTriggerRippleRef={triggerRippleRef}
        isReducedMotion={isReducedMotion}
      />

      {/* 3. CONCENTRIC 3D ORBITAL RINGS */}
      <OrbitalRings
        outerRef={outerRingRef}
        midRef={midRingRef}
        innerRef={innerRingRef}
        isPointerInside={isPointerInside}
      />

      {/* 4. THE CENTRAL BLACK CORE (Event Horizon & Resonance Center) */}
      <OrbitalCore
        coreRef={coreRef}
        isNearCore={isNearCore}
        isHovered={isNearCore}
        onCoreTrigger={handleTriggerResonance}
      />

      {/* 5. HOLOGRAPHIC HUD STATUS PILLS */}
      <div className="absolute top-5 left-3 sm:left-4 z-20 px-2.5 py-1 rounded-md bg-ah-surface-glass border border-ah-violet/35 hover:border-ah-magenta/40 backdrop-blur-md text-[10px] font-mono text-ah-lavender flex items-center gap-1.5 shadow-subtle-surface transition-all pointer-events-none">
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full transition-colors',
            isNearCore
              ? 'bg-white shadow-[0_0_10px_#FFFFFF] animate-ping'
              : isPointerInside
              ? 'bg-ah-magenta shadow-[0_0_8px_#E83ECA] animate-pulse'
              : 'bg-ah-violet'
          )}
        />
        <span>
          {isNearCore ? 'CORE: RESONATING' : isPointerInside ? 'STREAM: CAPTURED' : 'CORE: ONLINE'}
        </span>
      </div>

      <div className="absolute bottom-5 right-3 sm:right-4 z-20 px-2.5 py-1 rounded-md bg-ah-surface-glass border border-ah-magenta/35 backdrop-blur-md text-[10px] font-mono text-ah-text-muted flex items-center gap-1.5 shadow-subtle-surface transition-all pointer-events-none">
        <span className="text-ah-magenta font-bold">
          {resonanceCount > 0 ? `⚡ ${resonanceCount}` : '#'}
        </span>
        <span className="text-ah-text-secondary">
          {isNearCore ? 'CLICK TO EXPAND' : 'ZERO-TRACE REALM'}
        </span>
      </div>
    </div>
  );
};
