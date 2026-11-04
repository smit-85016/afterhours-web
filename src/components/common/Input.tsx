import React, { forwardRef } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      wrapperClassName,
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className={cn('flex flex-col gap-1.5 w-full text-left', wrapperClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium text-ah-text-secondary tracking-wide uppercase font-mono flex items-center justify-between"
          >
            <span>{label}</span>
          </label>
        )}

        <div className="relative flex items-center group">
          {leftIcon && (
            <div className="absolute left-3.5 flex items-center pointer-events-none text-ah-text-muted group-focus-within:text-ah-lavender transition-colors">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={cn(
              'w-full bg-ah-surface text-ah-text-primary text-sm rounded-xl px-4 py-2.5 transition-all duration-200',
              'border border-ah-border/80 hover:border-ah-magenta/35',
              'placeholder:text-ah-text-muted/70',
              'focus:outline-none focus:border-ah-bright-violet focus:ring-1 focus:ring-ah-magenta/40 focus:shadow-[0_0_18px_-2px_rgba(232,62,202,0.25)]',
              'disabled:opacity-40 disabled:cursor-not-allowed',
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              error && 'border-ah-danger/80 focus:border-ah-danger focus:ring-ah-danger/30',
              className
            )}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-3.5 flex items-center text-ah-text-muted group-focus-within:text-ah-lavender transition-colors">
              {rightIcon}
            </div>
          )}
        </div>

        {error ? (
          <span className="text-xs text-red-400 font-sans animate-fade-in">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-ah-text-muted font-sans">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
