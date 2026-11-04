import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface SelectProps {
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select option...',
  error,
  helperText,
  disabled = false,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={cn('flex flex-col gap-1.5 w-full text-left relative', className)} ref={containerRef}>
      {label && (
        <label className="text-xs font-medium text-ah-text-secondary tracking-wide uppercase font-mono">
          {label}
        </label>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'w-full flex items-center justify-between bg-ah-surface text-ah-text-primary text-sm rounded-xl px-4 py-2.5 transition-all duration-200 cursor-pointer',
          'border border-ah-border/80 hover:border-ah-lavender/30',
          'focus:outline-none focus:border-ah-violet focus:ring-1 focus:ring-ah-violet/50 focus:shadow-glow-sm',
          isOpen && 'border-ah-violet ring-1 ring-ah-violet/50 shadow-glow-sm',
          disabled && 'opacity-40 cursor-not-allowed pointer-events-none',
          error && 'border-ah-danger/80'
        )}
      >
        <div className="flex items-center gap-2.5 truncate">
          {selectedOption?.icon && (
            <span className="text-ah-violet shrink-0">{selectedOption.icon}</span>
          )}
          <span className={cn('truncate', !selectedOption && 'text-ah-text-muted/70')}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-ah-text-muted transition-transform duration-200 shrink-0 ml-2',
            isOpen && 'transform rotate-180 text-ah-lavender'
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute top-[calc(100%+6px)] left-0 w-full z-50 bg-ah-bg-secondary/95 backdrop-blur-xl border border-ah-violet/30 rounded-xl p-1.5 shadow-glass animate-fade-in max-h-60 overflow-y-auto">
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-left transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-ah-violet/20 text-ah-lavender font-medium'
                    : 'text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface-hover'
                )}
              >
                <div className="flex items-center gap-2.5 truncate">
                  {option.icon && (
                    <span className="shrink-0 text-ah-violet">{option.icon}</span>
                  )}
                  <div className="flex flex-col truncate">
                    <span>{option.label}</span>
                    {option.description && (
                      <span className="text-[11px] text-ah-text-muted truncate">
                        {option.description}
                      </span>
                    )}
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-ah-lavender shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>
      )}

      {error ? (
        <span className="text-xs text-red-400 font-sans">{error}</span>
      ) : helperText ? (
        <span className="text-xs text-ah-text-muted font-sans">{helperText}</span>
      ) : null}
    </div>
  );
};
