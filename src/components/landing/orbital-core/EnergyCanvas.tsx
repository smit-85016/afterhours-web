import React, { useEffect, useRef } from 'react';
import { PointerState, RippleWave, MagneticTrailNode, CoreParticle, RippleColorType } from './types';

export interface EnergyCanvasProps {
  pointerRef: React.MutableRefObject<PointerState>;
  onTriggerRippleRef?: React.MutableRefObject<((type?: RippleColorType) => void) | null>;
  isReducedMotion?: boolean;
}

const PARTICLE_PALETTES = [
  '196, 181, 253', // Lavender
  '139, 92, 246',  // Violet
  '232, 62, 202',  // Magenta
  '168, 85, 247',  // Bright Violet
];

export const EnergyCanvas: React.FC<EnergyCanvasProps> = ({
  pointerRef,
  onTriggerRippleRef,
  isReducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let isScrolling = false;
    let scrollTimeout: number | null = null;
    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let dpr = 1;

    // Detect touch / mobile screen for fill-rate and blur optimization
    const isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    const allowShadow = !isMobile;

    // Viewport Visibility Observer to eliminate offscreen CPU/GPU load
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Passive scroll listener: pause canvas repaint during active scrolling to guarantee 60 FPS
    const handleScroll = () => {
      isScrolling = true;
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        isScrolling = false;
      }, 120);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const updateDimensions = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      centerX = width / 2;
      centerY = height / 2;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    // =========================================================
    // 1. PARTICLES SYSTEM
    // =========================================================
    const particlesCount = isMobile ? 18 : isReducedMotion ? 24 : 44;
    const particles: CoreParticle[] = [];

    for (let i = 0; i < particlesCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * (Math.min(width, height) * 0.46) + 20;
      const bx = centerX + Math.cos(angle) * dist;
      const by = centerY + Math.sin(angle) * dist;
      const baseSize = Math.random() * 2.2 + 0.8;
      const baseOpacity = Math.random() * 0.6 + 0.25;

      particles.push({
        x: bx,
        y: by,
        baseX: bx,
        baseY: by,
        vx: (Math.random() - 0.5) * (isReducedMotion ? 0.08 : 0.32),
        vy: (Math.random() - 0.5) * (isReducedMotion ? 0.08 : 0.32),
        size: baseSize,
        baseSize,
        opacity: baseOpacity,
        baseOpacity,
        color: PARTICLE_PALETTES[Math.floor(Math.random() * PARTICLE_PALETTES.length)],
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        magnetFactor: Math.random() * 0.4 + 0.6,
      });
    }

    // =========================================================
    // 2. ENERGY RIPPLE WAVES SYSTEM
    // =========================================================
    const ripples: RippleWave[] = [];
    let nextRippleId = 1;
    let lastAmbientRippleTime = Date.now();
    let lastMoveRippleTime = Date.now();

    const spawnRipple = (type: RippleColorType = 'hybrid') => {
      const isResonance = type === 'resonance';
      const maxRadius = Math.min(width, height) * (isResonance ? 0.56 : 0.5);
      const startRadius = Math.min(width, height) * 0.12;

      ripples.push({
        id: nextRippleId++,
        x: centerX,
        y: centerY,
        radius: startRadius,
        maxRadius,
        speed: isResonance ? 3.4 : 1.9,
        initialOpacity: isResonance ? 0.95 : type === 'magenta' ? 0.75 : 0.6,
        opacity: isResonance ? 0.95 : 0.6,
        colorType: type,
        lineWidth: isResonance ? 2.8 : 1.6,
        fadeExponent: isResonance ? 1.2 : 1.5,
      });
    };

    // Expose spawn trigger to parent via mutable ref
    if (onTriggerRippleRef) {
      onTriggerRippleRef.current = spawnRipple;
    }

    // Initial warm-up ripples
    spawnRipple('violet');

    // =========================================================
    // 3. MAGNETIC LIGHT TRAIL SYSTEM
    // =========================================================
    const trailNodes: MagneticTrailNode[] = [];
    const maxTrailNodes = isReducedMotion ? 12 : 28;
    let prevMouseX = 0;
    let prevMouseY = 0;

    // =========================================================
    // RENDER ANIMATION FRAME (60-120 FPS)
    // =========================================================
    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible || width === 0 || height === 0 || isScrolling) return;

      const pointer = pointerRef.current;
      const now = Date.now();

      // Clear Canvas
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // -------------------------------------------------------
      // A. SPAWN AMBIENT & MOUSE-TRIGGERED RIPPLES
      // -------------------------------------------------------
      const ambientInterval = pointer.isInside ? 1000 : 2200;
      if (now - lastAmbientRippleTime > ambientInterval) {
        lastAmbientRippleTime = now;
        spawnRipple(pointer.isInside ? (Math.random() > 0.5 ? 'magenta' : 'hybrid') : 'violet');
      }

      // Check mouse speed / distance for move-ripples
      if (pointer.isInside && !isReducedMotion) {
        const dx = pointer.x - prevMouseX;
        const dy = pointer.y - prevMouseY;
        const distMoved = Math.sqrt(dx * dx + dy * dy);

        if (distMoved > 22 && now - lastMoveRippleTime > 360) {
          lastMoveRippleTime = now;
          spawnRipple('hybrid');
        }
      }
      prevMouseX = pointer.x;
      prevMouseY = pointer.y;

      // -------------------------------------------------------
      // B. UPDATE & DRAW ENERGY RIPPLE WAVES
      // -------------------------------------------------------
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;

        const progress = (r.radius - Math.min(width, height) * 0.12) / (r.maxRadius - Math.min(width, height) * 0.12);
        const clampedProgress = Math.max(0, Math.min(1, progress));
        r.opacity = r.initialOpacity * Math.pow(1 - clampedProgress, r.fadeExponent || 1.4);

        if (r.radius >= r.maxRadius || r.opacity <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);

        // Pick glowing stroke gradient / colors (Optimized: zero shadowBlur on mobile)
        if (r.colorType === 'resonance') {
          ctx.strokeStyle = `rgba(232, 62, 202, ${r.opacity})`;
          if (allowShadow) {
            ctx.shadowColor = `rgba(232, 62, 202, ${r.opacity * 0.8})`;
            ctx.shadowBlur = 16 * (1 - clampedProgress) + 6;
          }
          ctx.lineWidth = r.lineWidth * (1 - clampedProgress * 0.3);
        } else if (r.colorType === 'magenta') {
          ctx.strokeStyle = `rgba(232, 62, 202, ${r.opacity})`;
          if (allowShadow) {
            ctx.shadowColor = `rgba(232, 62, 202, ${r.opacity * 0.6})`;
            ctx.shadowBlur = 12 * (1 - clampedProgress) + 4;
          }
          ctx.lineWidth = r.lineWidth;
        } else if (r.colorType === 'violet') {
          ctx.strokeStyle = `rgba(139, 92, 246, ${r.opacity})`;
          if (allowShadow) {
            ctx.shadowColor = `rgba(139, 92, 246, ${r.opacity * 0.6})`;
            ctx.shadowBlur = 10 * (1 - clampedProgress) + 4;
          }
          ctx.lineWidth = r.lineWidth;
        } else {
          // Hybrid Violet-Magenta wave
          const waveGrad = ctx.createLinearGradient(r.x - r.radius, r.y, r.x + r.radius, r.y);
          waveGrad.addColorStop(0, `rgba(139, 92, 246, ${r.opacity * 0.7})`);
          waveGrad.addColorStop(0.5, `rgba(232, 62, 202, ${r.opacity})`);
          waveGrad.addColorStop(1, `rgba(168, 85, 247, ${r.opacity * 0.7})`);
          ctx.strokeStyle = waveGrad;
          if (allowShadow) {
            ctx.shadowColor = `rgba(232, 62, 202, ${r.opacity * 0.6})`;
            ctx.shadowBlur = 12 * (1 - clampedProgress) + 4;
          }
          ctx.lineWidth = r.lineWidth;
        }

        ctx.stroke();
        ctx.restore();
      }

      // -------------------------------------------------------
      // C. UPDATE & DRAW MAGNETIC LIGHT TRAIL
      // -------------------------------------------------------
      if (pointer.isInside && !isReducedMotion) {
        trailNodes.unshift({
          x: pointer.x,
          y: pointer.y,
          age: 0,
          maxAge: maxTrailNodes,
          radius: 12,
          hue: Math.random() > 0.4 ? '232, 62, 202' : '139, 92, 246',
        });
      }

      // Age trail nodes
      for (let i = trailNodes.length - 1; i >= 0; i--) {
        const node = trailNodes[i];
        node.age++;
        if (node.age >= node.maxAge) {
          trailNodes.splice(i, 1);
        }
      }

      // Draw light trail with additive blending
      if (trailNodes.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        // Ribbon curve through nodes
        ctx.beginPath();
        ctx.moveTo(trailNodes[0].x, trailNodes[0].y);
        for (let i = 1; i < trailNodes.length; i++) {
          const xc = (trailNodes[i].x + trailNodes[i - 1].x) / 2;
          const yc = (trailNodes[i].y + trailNodes[i - 1].y) / 2;
          ctx.quadraticCurveTo(trailNodes[i - 1].x, trailNodes[i - 1].y, xc, yc);
        }

        ctx.lineWidth = 3.5;
        ctx.strokeStyle = 'rgba(232, 62, 202, 0.4)';
        if (allowShadow) {
          ctx.shadowColor = 'rgba(232, 62, 202, 0.8)';
          ctx.shadowBlur = 14;
        }
        ctx.stroke();

        // Individual glowing nodes
        trailNodes.forEach((node, idx) => {
          const ratio = 1 - node.age / node.maxAge;
          const currentRadius = node.radius * ratio;
          const currentOpacity = 0.45 * ratio;

          ctx.beginPath();
          ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${node.hue}, ${currentOpacity})`;
          if (allowShadow) {
            ctx.shadowColor = `rgba(${node.hue}, 0.8)`;
            ctx.shadowBlur = 12 * ratio;
          }
          ctx.fill();

          // Small bright spark on top recent nodes
          if (idx < 3) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, 2 * ratio, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${0.8 * ratio})`;
            ctx.fill();
          }
        });

        ctx.restore();
      }

      // -------------------------------------------------------
      // D. UPDATE & DRAW PARTICLES WITH MAGNETIC ATTRACTION
      // -------------------------------------------------------
      particles.forEach((p) => {
        // Natural drift
        p.baseX += p.vx;
        p.baseY += p.vy;

        // Wrap around bounds
        if (p.baseX < 0) p.baseX = width;
        if (p.baseX > width) p.baseX = 0;
        if (p.baseY < 0) p.baseY = height;
        if (p.baseY > height) p.baseY = 0;

        // Target position defaults to natural drift
        let targetX = p.baseX;
        let targetY = p.baseY;
        let illumination = 0;

        // Magnetic response when cursor is inside
        if (pointer.isInside && !isReducedMotion) {
          const dx = pointer.x - p.baseX;
          const dy = pointer.y - p.baseY;
          const distToCursor = Math.sqrt(dx * dx + dy * dy);

          const magnetRadius = 88;
          if (distToCursor < magnetRadius && distToCursor > 1) {
            const force = (1 - distToCursor / magnetRadius) * p.magnetFactor;
            // Gentle attraction toward cursor
            targetX += (dx / distToCursor) * force * 16;
            targetY += (dy / distToCursor) * force * 16;
            illumination = force * 0.55;
          }
        }

        // Smooth spring physics for particle position
        p.x += (targetX - p.x) * 0.12;
        p.y += (targetY - p.y) * 0.12;

        // Pulse opacity
        p.pulsePhase += p.pulseSpeed;
        const naturalPulse = Math.sin(p.pulsePhase) * 0.15;
        const finalOpacity = Math.max(0.1, Math.min(1.0, p.baseOpacity + naturalPulse + illumination));
        const finalSize = p.baseSize * (1 + illumination * 0.4);

        ctx.beginPath();
        ctx.arc(p.x, p.y, finalSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${finalOpacity})`;

        if (allowShadow && illumination > 0.2) {
          ctx.shadowColor = `rgba(${p.color}, 0.9)`;
          ctx.shadowBlur = 8;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      });

      ctx.restore();
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateDimensions);
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      observer.disconnect();
      if (onTriggerRippleRef) {
        onTriggerRippleRef.current = null;
      }
    };
  }, [isReducedMotion, onTriggerRippleRef, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      style={{ touchAction: 'none' }}
    />
  );
};
