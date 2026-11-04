import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'violet' | 'purple' | 'magenta' | 'surface' | 'outline' | 'success' | 'warning' | 'live';
  size?: 'sm' | 'md';
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'surface',
  size = 'md',
  pulse = false,
  ...props
}) => {
  const variantStyles = {
    violet: 'bg-ah-violet/15 text-ah-lavender border border-ah-violet/35 shadow-[0_0_12px_rgba(139,92,246,0.15)]',
    purple: 'bg-ah-purple/25 text-purple-300 border border-ah-purple/40',
    magenta: 'bg-ah-magenta/15 text-pink-200 border border-ah-magenta/35 shadow-[0_0_12px_rgba(232,62,202,0.2)]',
    surface: 'bg-ah-surface-hover text-ah-text-secondary border border-ah-border/60',
    outline: 'bg-transparent text-ah-text-secondary border border-ah-border',
    success: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
    live: 'bg-gradient-to-r from-ah-violet/20 to-ah-magenta/20 text-ah-lavender border border-ah-magenta/40 shadow-glow-sm',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 rounded-full font-mono font-medium',
    md: 'text-xs px-2.5 py-1 rounded-full font-mono font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 transition-colors select-none tracking-wide',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ah-magenta opacity-80" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-ah-lavender" />
        </span>
      )}
      {children}
    </span>
  );
};
