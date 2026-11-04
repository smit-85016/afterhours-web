import { useState, forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { Input, InputProps } from '@/components/common/Input';
import { Eye, EyeOff, Lock } from 'lucide-react';

export interface PasswordInputProps extends Omit<InputProps, 'type' | 'rightIcon'> {
  showStrength?: boolean;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ showStrength = false, value, onChange, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const stringVal = typeof value === 'string' ? value : '';

    // Calculate password strength
    const getStrength = (pwd: string) => {
      if (!pwd) return { score: 0, label: '', color: '' };
      let score = 0;
      if (pwd.length >= 8) score++;
      if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
      if (/[0-9]/.test(pwd)) score++;
      if (/[^A-Za-z0-9]/.test(pwd)) score++;

      switch (score) {
        case 1:
          return { score: 1, label: 'Weak', color: 'bg-red-500' };
        case 2:
          return { score: 2, label: 'Fair', color: 'bg-amber-400' };
        case 3:
          return { score: 3, label: 'Good', color: 'bg-ah-violet' };
        case 4:
          return { score: 4, label: 'Strong', color: 'bg-emerald-400' };
        default:
          return { score: 0, label: 'Too short', color: 'bg-red-500/50' };
      }
    };

    const strength = getStrength(stringVal);

    return (
      <div className="w-full space-y-1.5">
        <Input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 rounded-md text-ah-text-muted hover:text-ah-lavender focus:outline-none transition-colors cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          className={className}
          {...props}
        />

        {/* Optional Strength Meter */}
        {showStrength && stringVal.length > 0 && (
          <div className="space-y-1 pt-1 animate-fade-in">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-ah-text-muted">Password Security</span>
              <span
                className={cn(
                  'font-semibold',
                  strength.score === 1 && 'text-red-400',
                  strength.score === 2 && 'text-amber-400',
                  strength.score === 3 && 'text-ah-lavender',
                  strength.score === 4 && 'text-emerald-400'
                )}
              >
                {strength.label}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 h-1">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={cn(
                    'h-full rounded-full transition-all duration-300',
                    step <= strength.score ? strength.color : 'bg-ah-surface-hover'
                  )}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
