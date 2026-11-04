import React, { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { ButtonVariant, ButtonSize } from '@/types';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium font-sans rounded-xl transition-all duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-ah-violet focus-visible:ring-offset-2 focus-visible:ring-offset-ah-bg disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98] cursor-pointer';

    const variantStyles: Record<ButtonVariant, string> = {
      primary:
        'bg-gradient-to-r from-ah-violet via-ah-bright-violet to-ah-magenta text-white shadow-glow-sm hover:shadow-glow-magenta hover:brightness-110 border border-white/20 transition-all duration-300',
      secondary:
        'bg-ah-surface hover:bg-ah-surface-hover text-ah-text-primary border border-ah-violet/35 hover:border-ah-magenta/60 hover:text-white hover:shadow-[0_0_20px_rgba(232,62,202,0.22)] transition-all duration-300',
      ghost:
        'bg-transparent hover:bg-ah-surface/60 text-ah-text-secondary hover:text-ah-lavender hover:border-transparent border border-transparent transition-all duration-200',
      outline:
        'bg-transparent hover:bg-ah-violet/10 text-ah-lavender border border-ah-violet/35 hover:border-ah-magenta/60 hover:text-white hover:shadow-glow-sm transition-all duration-300',
      danger:
        'bg-ah-danger/10 hover:bg-ah-danger/20 text-red-300 border border-ah-danger/30 hover:border-ah-danger/50',
      pill:
        'bg-ah-surface/80 hover:bg-ah-surface-hover text-ah-text-secondary hover:text-ah-text-primary rounded-full border border-ah-border/60 hover:border-ah-magenta/40 px-3.5 py-1 text-xs transition-all duration-200',
    };

    const sizeStyles: Record<ButtonSize, string> = {
      xs: 'text-xs px-2.5 py-1 gap-1.5 h-7',
      sm: 'text-xs px-3 py-1.5 gap-2 h-8',
      md: 'text-sm px-4 py-2 gap-2 h-10',
      lg: 'text-base px-6 py-2.5 gap-2.5 h-12',
      icon: 'h-10 w-10 p-0 flex items-center justify-center rounded-xl',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current" />
        ) : (
          leftIcon && <span className="inline-flex shrink-0 items-center">{leftIcon}</span>
        )}
        {children && <span>{children}</span>}
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
