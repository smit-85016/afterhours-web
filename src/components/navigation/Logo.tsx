import React from 'react';
import { cn } from '@/utils/cn';

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showTagline = false, className }) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={cn('flex items-center gap-3 select-none group cursor-pointer', className)}>
      {/* Futuristic Emblem Icon */}
      <div className={cn('relative flex items-center justify-center shrink-0', iconSizes[size])}>
        {/* Glow halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-ah-violet/30 via-ah-magenta/30 to-transparent blur-md group-hover:from-ah-violet/50 group-hover:via-ah-magenta/50 transition-all duration-300" />
        
        {/* Abstract Emblem SVG */}
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 transform group-hover:rotate-12 transition-transform duration-500 ease-out"
        >
          {/* Outer futuristic ring */}
          <circle
            cx="18"
            cy="18"
            r="15"
            stroke="url(#ah-logo-grad)"
            strokeWidth="2.5"
            strokeDasharray="64 12"
            strokeLinecap="round"
          />
          {/* Inner crescent */}
          <path
            d="M23 13C22 17.5 18 21 13 21C11.5 21 10.1 20.6 8.9 19.8C10.5 23.5 14.1 26 18.5 26C24 26 28.5 21.5 28.5 16C28.5 14.2 28 12.5 27.2 11C26.5 11.8 24.9 12.5 23 13Z"
            fill="url(#ah-logo-grad)"
            fillOpacity="0.85"
          />
          {/* Neon core spark */}
          <circle cx="18" cy="18" r="3" fill="#F5F3FF" />
          
          <defs>
            <linearGradient id="ah-logo-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C4B5FD" />
              <stop offset="0.35" stopColor="#8B5CF6" />
              <stop offset="0.75" stopColor="#E83ECA" />
              <stop offset="1" stopColor="#5425A8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'font-display font-bold tracking-wider text-gradient-violet-magenta uppercase',
              textSizes[size]
            )}
          >
            AFTERHOURS
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-ah-magenta shadow-[0_0_8px_#E83ECA] animate-pulse-subtle" />
        </div>
        {showTagline && (
          <span className="text-[10px] font-mono tracking-widest text-ah-text-muted uppercase">
            No identity • Just curiosity
          </span>
        )}
      </div>
    </div>
  );
};
