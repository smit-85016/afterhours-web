import React from 'react';
import { OrbitalRingsProps } from './types';

export const OrbitalRings: React.FC<OrbitalRingsProps> = ({
  outerRef,
  midRef,
  innerRef,
  isPointerInside = false,
}) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none orbital-layer-3d">
      {/* ========================================================= */}
      {/* LAYER 1: OUTER ORBITAL TELEMETRY RING (Clockwise, 54s) */}
      {/* ========================================================= */}
      <div
        ref={outerRef}
        className="absolute w-[92%] h-[92%] flex items-center justify-center orbital-layer-3d transition-opacity duration-500"
        style={{ opacity: isPointerInside ? 0.95 : 0.8 }}
      >
        <div className="w-full h-full rounded-full border border-ah-violet/30 border-dashed animate-orbital-outer relative">
          {/* Orbital Satellite Node: Top Neon Magenta */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <span className="w-3 h-3 rounded-full bg-ah-magenta shadow-[0_0_14px_#E83ECA] animate-pulse" />
            <span className="absolute w-5 h-5 rounded-full border border-ah-magenta/40 animate-ping opacity-60" />
          </div>

          {/* Orbital Satellite Node: Bottom Lavender */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-ah-lavender shadow-[0_0_10px_#C4B5FD]" />
          </div>

          {/* West Auxiliary Pip */}
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ah-bright-violet/80" />

          {/* East Auxiliary Pip */}
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ah-magenta/80" />
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 2: MID CONCENTRIC DOTTED RING (Counter-Clockwise, 38s) */}
      {/* ========================================================= */}
      <div
        ref={midRef}
        className="absolute w-[76%] h-[76%] flex items-center justify-center orbital-layer-3d transition-opacity duration-500"
        style={{ opacity: isPointerInside ? 1 : 0.85 }}
      >
        <div className="w-full h-full rounded-full border border-ah-magenta/35 border-dotted animate-orbital-mid relative">
          {/* North-East Node */}
          <div className="absolute top-[14%] right-[14%] w-2 h-2 rounded-full bg-ah-bright-violet shadow-[0_0_10px_#A855F7]" />

          {/* South-West Node */}
          <div className="absolute bottom-[14%] left-[14%] w-2 h-2 rounded-full bg-ah-magenta shadow-[0_0_12px_#E83ECA]" />

          {/* Outer glow aura for mid orbit */}
          <div className="absolute inset-0 rounded-full border border-ah-violet/10 pointer-events-none" />
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 3: INNER PRECISION LASER RING (Clockwise, 24s) */}
      {/* ========================================================= */}
      <div
        ref={innerRef}
        className="absolute w-[60%] h-[60%] flex items-center justify-center orbital-layer-3d transition-opacity duration-300"
        style={{ opacity: isPointerInside ? 1 : 0.88 }}
      >
        <div className="w-full h-full rounded-full animate-orbital-inner relative">
          <svg viewBox="0 0 300 300" className="w-full h-full">
            <defs>
              <linearGradient id="orbital-laser-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.9" />
                <stop offset="35%" stopColor="#8B5CF6" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#E83ECA" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#5425A8" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {/* Segmented Laser Perimeter */}
            <circle
              cx="150"
              cy="150"
              r="140"
              fill="none"
              stroke="url(#orbital-laser-grad)"
              strokeWidth="1.5"
              strokeDasharray="28 10 4 10"
              opacity="0.8"
            />

            {/* Secondary Inner Fine Dashed Track */}
            <circle
              cx="150"
              cy="150"
              r="115"
              fill="none"
              stroke="#E83ECA"
              strokeWidth="1"
              strokeDasharray="4 8"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
