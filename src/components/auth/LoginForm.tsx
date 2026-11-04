import React, { useState } from 'react';
import { Input } from '@/components/common/Input';
import { PasswordInput } from './PasswordInput';
import { Button } from '@/components/common/Button';
import { Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { LoginFormData } from '@/types';
import { useAuth } from '@/context/AuthContext';

export interface LoginFormProps {
  onSuccess: (isOnboarded: boolean) => void;
  onNavigateToSignUp: () => void;
  onNavigateToForgotPassword: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onNavigateToSignUp,
  onNavigateToForgotPassword,
}) => {
  const { signIn, isLiveBackend } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormData, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof LoginFormData, string>> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setIsLoading(true);
    const result = await signIn(formData.email, formData.password);
    setIsLoading(false);

    if (!result.success) {
      setServerError(result.error || 'Authentication failed. Please verify your credentials.');
      return;
    }

    onSuccess(result.isOnboarded);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Backend Status Notification if not connected to Supabase */}
      {!isLiveBackend && (
        <div className="p-2.5 rounded-xl bg-ah-violet/10 border border-ah-violet/25 text-[11px] text-ah-lavender font-sans flex items-center justify-between">
          <span>Dev Mode: Demo test account ready</span>
          <button
            type="button"
            onClick={() => {
              setFormData({
                email: 'member@afterhours.network',
                password: 'Afterhours123!',
                rememberMe: true,
              });
              setErrors({});
              setServerError(null);
            }}
            className="text-[10px] font-mono text-ah-magenta underline hover:text-white"
          >
            Auto-Fill Demo
          </button>
        </div>
      )}

      {/* Server/Top Error Alert */}
      {serverError && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2.5 text-xs text-red-300 animate-fade-in">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Email Input */}
      <Input
        label="Account Email"
        type="email"
        placeholder="you@domain.com"
        value={formData.email}
        onChange={(e) => {
          setFormData({ ...formData, email: e.target.value });
          if (errors.email) setErrors({ ...errors, email: undefined });
        }}
        leftIcon={<Mail className="w-4 h-4" />}
        error={errors.email}
        autoComplete="email"
      />

      {/* Password Input */}
      <div className="space-y-1">
        <PasswordInput
          label="Password"
          placeholder="••••••••••••"
          value={formData.password}
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value });
            if (errors.password) setErrors({ ...errors, password: undefined });
          }}
          error={errors.password}
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-ah-text-muted hover:text-ah-text-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
              className="rounded bg-ah-surface border-ah-border text-ah-magenta focus:ring-ah-magenta/50 accent-ah-magenta"
            />
            <span>Remember session</span>
          </label>

          <button
            type="button"
            onClick={onNavigateToForgotPassword}
            className="text-xs font-sans text-ah-lavender hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="w-full justify-center shadow-glow-sm"
        >
          Sign In to AFTERHOURS
        </Button>
      </div>

      {/* Navigation Switch */}
      <div className="text-center pt-3 border-t border-ah-border/40">
        <span className="text-xs text-ah-text-muted font-sans">
          Don't have an account yet?{' '}
          <button
            type="button"
            onClick={onNavigateToSignUp}
            className="text-ah-lavender hover:text-white font-medium underline underline-offset-4 cursor-pointer"
          >
            Create an account
          </button>
        </span>
      </div>
    </form>
  );
};
