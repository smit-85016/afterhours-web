import React from 'react';
import { cn } from '@/utils/cn';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  label?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className, label }) => {
  const sizeMap = {
    sm: 'w-4 h-4 border-[2px]',
    md: 'w-7 h-7 border-[2.5px]',
    lg: 'w-10 h-10 border-[3px]',
    xl: 'w-16 h-16 border-[3.5px]',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="relative flex items-center justify-center">
        {/* Outer orbital glow */}
        <div
          className={cn(
            'rounded-full border-ah-violet/25 border-t-ah-magenta border-r-ah-bright-violet/50 animate-spin',
            sizeMap[size],
            className
          )}
        />
        {/* Core pulse */}
        <div className="absolute w-1.5 h-1.5 rounded-full bg-ah-magenta shadow-[0_0_10px_#E83ECA] animate-pulse-subtle" />
      </div>
      {label && (
        <span className="text-xs font-mono text-ah-text-muted tracking-wider uppercase animate-pulse">
          {label}
        </span>
      )}
    </div>
  );
};
