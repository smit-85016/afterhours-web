import React from 'react';
import { OrbitalCoreProps } from './types';
import { cn } from '@/utils/cn';

export const OrbitalCore: React.FC<OrbitalCoreProps> = ({
  isNearCore,
  isHovered,
  onCoreTrigger,
  coreRef,
}) => {
  return (
    <div
      ref={coreRef}
      onClick={onCoreTrigger}
      className={cn(
        'relative z-20 w-[42%] h-[42%] flex items-center justify-center cursor-pointer select-none orbital-layer-3d transition-transform duration-300',
        isNearCore ? 'scale-[1.06]' : 'scale-100'
      )}
      role="button"
      tabIndex={0}
      aria-label="AFTERHOURS Core Energy Singularity"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onCoreTrigger?.();
        }
      }}
    >
      {/* 1. Core Atmospheric Corona Glow behind dark disc */}
      <div
        className={cn(
          'absolute inset-[-15%] rounded-full blur-xl transition-all duration-500 pointer-events-none',
          isNearCore
            ? 'bg-gradient-to-tr from-ah-violet/50 via-ah-bright-violet/40 to-ah-magenta/60 opacity-90 scale-110'
            : 'bg-gradient-to-tr from-ah-purpleDeep/35 via-ah-violet/25 to-ah-magenta/30 opacity-70 animate-core-breathe'
        )}
      />

      {/* 2. Concentric SVG Void Structure */}
      <svg
        viewBox="0 0 200 200"
        className={cn(
          'relative w-full h-full transition-all duration-300',
          isNearCore
            ? 'drop-shadow-[0_0_28px_rgba(232,62,202,0.7)] drop-shadow-[0_0_16px_rgba(139,92,246,0.8)]'
            : 'drop-shadow-[0_0_20px_rgba(232,62,202,0.35)] drop-shadow-[0_0_12px_rgba(139,92,246,0.35)]'
        )}
      >
        <defs>
          <radialGradient id="core-radial-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="18%" stopColor="#C4B5FD" stopOpacity="0.85" />
            <stop offset="42%" stopColor="#A855F7" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#E83ECA" stopOpacity="0.4" />
            <stop offset="90%" stopColor="#5425A8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#08060D" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="core-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="35%" stopColor="#8B5CF6" />
            <stop offset="70%" stopColor="#E83ECA" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>

          <radialGradient id="event-horizon-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#08060D" />
            <stop offset="78%" stopColor="#100B18" />
            <stop offset="100%" stopColor="#171020" />
          </radialGradient>
        </defs>

        {/* Luminous Inner Radiation Field */}
        <circle cx="100" cy="100" r="92" fill="url(#core-radial-glow)" />

        {/* Precision Laser Core Perimeter */}
        <circle
          cx="100"
          cy="100"
          r="84"
          fill="none"
          stroke="url(#core-rim-grad)"
          strokeWidth={isNearCore ? '2.5' : '1.8'}
          strokeDasharray="24 8 6 8"
          opacity={isNearCore ? '1' : '0.85'}
          className="transition-all duration-300"
        />

        {/* Inner Fine Accent Ring */}
        <circle
          cx="100"
          cy="100"
          r="66"
          fill="none"
          stroke="#E83ECA"
          strokeWidth="1.2"
          strokeDasharray="32 12"
          opacity={isNearCore ? '0.9' : '0.6'}
        />

        {/* Central Black Circular Core (The Anonymous Event Horizon) */}
        <circle
          cx="100"
          cy="100"
          r="48"
          fill="url(#event-horizon-grad)"
          stroke="url(#core-rim-grad)"
          strokeWidth={isNearCore ? '2.4' : '1.8'}
        />

        {/* Singularity Core Pulsing Beacon */}
        <circle
          cx="100"
          cy="100"
          r={isNearCore ? 16 : 12}
          fill="#E83ECA"
          opacity={isNearCore ? '0.65' : '0.4'}
          className="animate-ping"
        />
        <circle
          cx="100"
          cy="100"
          r={isNearCore ? 9 : 7}
          fill="#A855F7"
          opacity="0.8"
        />
        <circle
          cx="100"
          cy="100"
          r={isNearCore ? 4.5 : 3.5}
          fill="#FFFFFF"
        />
      </svg>

      {/* Resonance tooltip prompt when hovering near core */}
      {isHovered && (
        <div className="absolute -bottom-8 px-2 py-0.5 rounded-full bg-ah-surface-glass border border-ah-magenta/40 text-[9px] font-mono text-ah-lavender tracking-widest uppercase pointer-events-none animate-fade-in shadow-glow-magenta/20 backdrop-blur-md">
          RESONANCE PULSE
        </div>
      )}
    </div>
  );
};
