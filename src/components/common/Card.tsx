import React, { forwardRef } from 'react';
import { cn } from '@/utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'interactive' | 'featured' | 'ghost';
  glow?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', glow = false, children, ...props }, ref) => {
    const variants = {
      default:
        'bg-ah-surface border border-ah-border/80 shadow-subtle-surface',
      glass:
        'bg-ah-surface-glass backdrop-blur-xl border border-ah-border/90 hover:border-ah-violet/30 shadow-glass transition-colors',
      interactive:
        'bg-ah-surface border border-ah-border/80 hover:border-ah-magenta/45 hover:bg-ah-surface-hover hover:shadow-[0_0_24px_-4px_rgba(232,62,202,0.22)] transition-all duration-300 cursor-pointer active:scale-[0.99]',
      featured:
        'bg-gradient-to-b from-ah-surface via-ah-surface to-ah-bg-secondary border border-ah-violet/40 hover:border-ah-magenta/40 shadow-glow-sm relative overflow-hidden transition-all duration-300',
      ghost:
        'bg-transparent border border-ah-border/40 hover:border-ah-magenta/40 transition-colors',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl transition-all duration-200 text-ah-text-primary relative',
          variants[variant],
          glow && 'shadow-glow-violet-magenta border-ah-magenta/50',
          className
        )}
        {...props}
      >
        {variant === 'featured' && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ah-violet to-ah-magenta opacity-90 pointer-events-none" />
        )}
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 p-5 pb-3', className)}
      {...props}
    />
  )
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('font-display font-semibold text-lg text-ah-text-primary tracking-tight', className)}
      {...props}
    />
  )
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-xs text-ah-text-secondary leading-relaxed font-sans', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-5 pt-0', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-between p-5 pt-0 border-t border-ah-border-subtle mt-4 pt-3.5', className)}
      {...props}
    />
  )
);
CardFooter.displayName = 'CardFooter';
