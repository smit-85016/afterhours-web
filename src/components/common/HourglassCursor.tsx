import React, { useEffect, useRef, useState, useCallback } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export const HourglassCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const particlesCanvasRef = useRef<HTMLCanvasElement>(null);

  // Discrete state for interactive element hover (avoids continuous React re-renders)
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [isTouchActive, setIsTouchActive] = useState(false);

  // Position references for continuous GPU-accelerated RAF interpolation
  const posRef = useRef({
    currentX: -100,
    currentY: -100,
    targetX: -100,
    targetY: -100,
    ringX: -100,
    ringY: -100,
    angle: 0,
    targetAngle: 0,
  });

  const animFrameRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const isSleepingRef = useRef<boolean>(false);
  const isScrollingRef = useRef<boolean>(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  // Particle pool for stardust trail
  const particlesRef = useRef<TrailParticle[]>([]);

  // Detect coarse pointer / touch screens
  useEffect(() => {
    const checkTouch = () => {
      const coarseMedia = window.matchMedia('(pointer: coarse)').matches;
      const touchPoints = typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0;
      setIsTouch(coarseMedia || touchPoints);
    };

    checkTouch();
    window.addEventListener('resize', checkTouch, { passive: true });
    return () => window.removeEventListener('resize', checkTouch);
  }, []);

  // Check for reduced motion preference
  const isReducedMotionRef = useRef(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    isReducedMotionRef.current = media.matches;

    const handleChange = (e: MediaQueryListEvent) => {
      isReducedMotionRef.current = e.matches;
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  // =========================================================
  // ANIMATION LOOP (Decoupled from React lifecycle)
  // =========================================================
  const tick = useCallback(() => {
    if (isSleepingRef.current) return;

    const pos = posRef.current;
    const lerp = isReducedMotionRef.current ? 0.35 : 0.16;
    const ringLerp = isReducedMotionRef.current ? 0.35 : 0.08;

    // Smooth position interpolation
    pos.currentX += (pos.targetX - pos.currentX) * lerp;
    pos.currentY += (pos.targetY - pos.currentY) * lerp;
    pos.ringX += (pos.targetX - pos.ringX) * ringLerp;
    pos.ringY += (pos.targetY - pos.ringY) * ringLerp;

    // Subtle dynamic angle tilt based on velocity
    const vx = pos.targetX - pos.currentX;
    pos.targetAngle = Math.max(-18, Math.min(18, vx * 0.45));
    pos.angle += (pos.targetAngle - pos.angle) * 0.1;

    // 1. Direct hardware-accelerated transform on cursor node
    if (cursorRef.current) {
      const rot = isReducedMotionRef.current ? 0 : pos.angle;
      cursorRef.current.style.transform = `translate3d(${pos.currentX}px, ${pos.currentY}px, 0) rotate(${rot}deg)`;
    }

    // 2. Trailing ring transform
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0)`;
    }

    // 3. Stardust Canvas Particles (Desktop only or light mobile touch)
    const canvas = particlesCanvasRef.current;
    if (canvas && (!isTouch || isTouchActive) && !isReducedMotionRef.current) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const particles = particlesRef.current;
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life++;

          const progress = p.life / p.maxLife;
          if (progress >= 1) {
            particles.splice(i, 1);
            continue;
          }

          const alpha = (1 - progress) * 0.7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.5), 0, Math.PI * 2);
          ctx.fillStyle = p.color.replace('ALPHA', alpha.toFixed(2));
          ctx.fill();
        }
      }
    }

    // If mouse has stopped moving and particles finished, put loop to sleep
    const distToTarget = Math.abs(pos.targetX - pos.currentX) + Math.abs(pos.targetY - pos.currentY);
    const particlesEmpty = particlesRef.current.length === 0;

    if (distToTarget < 0.1 && particlesEmpty && !isTouchActive) {
      isSleepingRef.current = true;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      return;
    }

    animFrameRef.current = requestAnimationFrame(tick);
  }, [isTouch, isTouchActive]);

  // Wake loop whenever motion occurs
  const wakeLoop = useCallback(() => {
    if (isSleepingRef.current) {
      isSleepingRef.current = false;
      if (!animFrameRef.current) {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    }
  }, [tick]);

  // Spawn trail stardust particle
  const spawnParticle = useCallback((x: number, y: number) => {
    if (isReducedMotionRef.current) return;
    const maxParticles = isTouch ? 4 : 16;
    if (particlesRef.current.length >= maxParticles) return;

    const colors = [
      'rgba(139, 92, 246, ALPHA)', // Violet
      'rgba(232, 62, 202, ALPHA)', // Magenta
      'rgba(196, 181, 253, ALPHA)', // Lavender
    ];

    particlesRef.current.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + 10 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 0.8,
      vy: Math.random() * 0.9 + 0.4,
      life: 0,
      maxLife: isTouch ? 18 : 32,
      size: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }, [isTouch]);

  // Canvas resize handler (DPR capped to 1 for mobile to eliminate GPU fill bottleneck)
  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const dpr = isTouch ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [isTouch]);

  // =========================================================
  // EVENT LISTENERS (Passive, Zero Layout Thrashing)
  // =========================================================
  useEffect(() => {
    // 1. Mouse/Desktop Pointer Handlers
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return; // Handled separately by touch handlers

      const { clientX, clientY } = e;
      posRef.current.targetX = clientX;
      posRef.current.targetY = clientY;

      if (!isVisible) setIsVisible(true);
      wakeLoop();
      spawnParticle(clientX, clientY);

      // Check hover targets efficiently via elementFromPoint or target
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = !!target.closest('a, button, [role="button"], input, select, textarea, .cursor-pointer');
        setIsHovered(isClickable);
      }

      // Reset idle timer
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        // Will enter sleep when interpolation settles
      }, 1000);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovered(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
      wakeLoop();
    };

    // 2. Mobile Touch Event Handlers (Strictly Passive, Prevents Scroll Hitching)
    const handleTouchStart = (e: TouchEvent) => {
      if (!e.touches || !e.touches[0]) return;
      const t = e.touches[0];

      posRef.current.targetX = t.clientX;
      posRef.current.targetY = t.clientY;
      posRef.current.currentX = t.clientX;
      posRef.current.currentY = t.clientY;
      posRef.current.ringX = t.clientX;
      posRef.current.ringY = t.clientY;

      setIsTouchActive(true);
      setIsVisible(true);
      wakeLoop();
      spawnParticle(t.clientX, t.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      // During active scrolling, do not trigger heavy particle loops
      if (isScrollingRef.current || !e.touches || !e.touches[0]) return;
      const t = e.touches[0];

      posRef.current.targetX = t.clientX;
      posRef.current.targetY = t.clientY;
      wakeLoop();
    };

    const handleTouchEnd = () => {
      setIsTouchActive(false);
      // Fade out on touch release
      setTimeout(() => {
        setIsVisible(false);
      }, 250);
    };

    // 3. Scroll Hitching Prevention: Pause cursor animation during fast scrolling
    const handleScroll = () => {
      isScrollingRef.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
      }, 150);
    };

    // Bind event listeners with passive flags
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial loop startup
    wakeLoop();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);

      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [isVisible, wakeLoop, spawnParticle]);

  return (
    <>
      {/* 1. Fullscreen Trail Particles Canvas (GPU-accelerated, transparent, zero pointer events) */}
      <canvas
        ref={particlesCanvasRef}
        className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          willChange: 'opacity',
        }}
        aria-hidden="true"
      />

      {/* 2. Trailing Energy Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-50 transition-opacity duration-300"
        style={{
          opacity: isVisible ? (isHovered ? 0.9 : 0.45) : 0,
          willChange: 'transform, opacity',
        }}
        aria-hidden="true"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border border-ah-violet/40 transition-all duration-300 ${
            isHovered
              ? 'w-12 h-12 border-ah-magenta/60 scale-125 bg-ah-magenta/10 shadow-[0_0_16px_rgba(232,62,202,0.35)]'
              : 'w-8 h-8 border-ah-violet/40 bg-transparent'
          }`}
        />
      </div>

      {/* 3. The Animated Hourglass Core Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-50 transition-opacity duration-200"
        style={{
          opacity: isVisible ? 1 : 0,
          willChange: 'transform, opacity',
        }}
        aria-hidden="true"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ${
            isHovered ? 'scale-125' : 'scale-100'
          }`}
        >
          {/* Cybernetic Neon Hourglass SVG */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="filter drop-shadow-[0_0_8px_rgba(139,92,246,0.65)]"
          >
            <defs>
              <linearGradient id="ah-hg-rim" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="50%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#E83ECA" />
              </linearGradient>

              <linearGradient id="ah-hg-sand" x1="16" y1="6" x2="16" y2="26" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="50%" stopColor="#E83ECA" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>

              <radialGradient id="ah-waist-glow" cx="16" cy="16" r="6" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#E83ECA" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Top Bar Frame */}
            <path
              d="M7 6H25"
              stroke="url(#ah-hg-rim)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Bottom Bar Frame */}
            <path
              d="M7 26H25"
              stroke="url(#ah-hg-rim)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Hourglass Glass Shell (Curved aerodynamic bulbs with narrow waist) */}
            <path
              d="M9 7C9 12 14.5 15.2 15.5 16C14.5 16.8 9 20 9 25M23 7C23 12 17.5 15.2 16.5 16C17.5 16.8 23 20 23 25"
              stroke="url(#ah-hg-rim)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.85"
            />

            {/* Upper Chamber Quantum Energy Sand (Pulsing fill) */}
            <path
              d="M10.8 9C11.5 11.2 13.8 13.5 15 14.3C16.2 13.5 18.5 11.2 19.2 9H10.8Z"
              fill="url(#ah-hg-sand)"
              fillOpacity="0.75"
              className="animate-pulse"
            />

            {/* Lower Chamber Accumulated Energy Sand */}
            <path
              d="M12 24C13.2 22.8 14.8 22.2 16 22.2C17.2 22.2 18.8 22.8 20 24H12Z"
              fill="url(#ah-hg-sand)"
              fillOpacity="0.85"
            />

            {/* Continuous Neon Energy Stream flowing through waist singularity */}
            <line
              x1="16"
              y1="14.5"
              x2="16"
              y2="22.5"
              stroke="#E83ECA"
              strokeWidth="1.5"
              strokeDasharray="2 2"
              strokeLinecap="round"
              className="animate-pulse"
            />

            {/* Waist Singularity Core Glow Node */}
            <circle
              cx="16"
              cy="16"
              r="2.5"
              fill="url(#ah-waist-glow)"
            />
          </svg>
        </div>
      </div>
    </>
  );
};
