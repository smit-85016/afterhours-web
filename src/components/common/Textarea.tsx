import React, { forwardRef } from 'react';
import { cn } from '@/utils/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  maxLength?: number;
  currentLength?: number;
  wrapperClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      wrapperClassName,
      label,
      helperText,
      error,
      maxLength,
      currentLength,
      disabled,
      id,
      value,
      ...props
    },
    ref
  ) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const count = currentLength ?? (typeof value === 'string' ? value.length : 0);

    return (
      <div className={cn('flex flex-col gap-1.5 w-full text-left', wrapperClassName)}>
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={textareaId}
              className="text-xs font-medium text-ah-text-secondary tracking-wide uppercase font-mono"
            >
              {label}
            </label>
          )}
          {maxLength && (
            <span className="text-[11px] font-mono text-ah-text-muted">
              <span className={cn(count > maxLength * 0.9 ? 'text-amber-400 font-bold' : '')}>
                {count}
              </span>
              /{maxLength}
            </span>
          )}
        </div>

        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          className={cn(
            'w-full bg-ah-surface text-ah-text-primary text-sm rounded-xl p-3.5 min-h-[100px] transition-all duration-200 resize-y',
            'border border-ah-border/80 hover:border-ah-magenta/35',
            'placeholder:text-ah-text-muted/70',
            'focus:outline-none focus:border-ah-bright-violet focus:ring-1 focus:ring-ah-magenta/40 focus:shadow-[0_0_18px_-2px_rgba(232,62,202,0.25)]',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            error && 'border-ah-danger/80 focus:border-ah-danger focus:ring-ah-danger/30',
            className
          )}
          {...props}
        />

        {error ? (
          <span className="text-xs text-red-400 font-sans animate-fade-in">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-ah-text-muted font-sans">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
