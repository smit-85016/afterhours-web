import React, { useState } from 'react';
import { Input } from '@/components/common/Input';
import { PasswordInput } from './PasswordInput';
import { Button } from '@/components/common/Button';
import { Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { SignUpFormData } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { validatePasswordStrength } from '@/utils/crypto';

export interface SignUpFormProps {
  onSuccess: (email: string, requiresVerification?: boolean) => void;
  onNavigateToLogin: () => void;
}

export const SignUpForm: React.FC<SignUpFormProps> = ({
  onSuccess,
  onNavigateToLogin,
}) => {
  const { signUp } = useAuth();

  const [formData, setFormData] = useState<SignUpFormData>({
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof SignUpFormData, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof SignUpFormData, string>> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    const strength = validatePasswordStrength(formData.password);
    if (!strength.isValid) {
      newErrors.password = strength.message;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the privacy principles to proceed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setIsLoading(true);
    const result = await signUp(formData.email, formData.password);
    setIsLoading(false);

    if (!result.success) {
      setServerError(result.error || 'Registration failed. Please check your information.');
      return;
    }

    onSuccess(formData.email.trim(), result.requiresVerification);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
        helperText="Used strictly for login. Never revealed on your anonymous posts."
      />

      {/* Password Input */}
      <PasswordInput
        label="Password"
        placeholder="At least 8 characters (letters & numbers)"
        value={formData.password}
        onChange={(e) => {
          setFormData({ ...formData, password: e.target.value });
          if (errors.password) setErrors({ ...errors, password: undefined });
        }}
        error={errors.password}
        autoComplete="new-password"
      />

      {/* Confirm Password Input */}
      <PasswordInput
        label="Confirm Password"
        placeholder="Re-enter password"
        value={formData.confirmPassword}
        onChange={(e) => {
          setFormData({ ...formData, confirmPassword: e.target.value });
          if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined });
        }}
        error={errors.confirmPassword}
        autoComplete="new-password"
      />

      {/* Privacy Agreement Checkbox */}
      <div className="space-y-1 pt-1">
        <label className="flex items-start gap-2 text-xs text-ah-text-secondary cursor-pointer select-none">
          <input
            type="checkbox"
            checked={formData.acceptTerms}
            onChange={(e) => {
              setFormData({ ...formData, acceptTerms: e.target.checked });
              if (errors.acceptTerms) setErrors({ ...errors, acceptTerms: undefined });
            }}
            className="mt-0.5 rounded bg-ah-surface border-ah-border text-ah-magenta focus:ring-ah-magenta/50 accent-ah-magenta shrink-0"
          />
          <span className="leading-tight">
            I understand that my account email is private and will never be attached to my anonymous discussions.
          </span>
        </label>
        {errors.acceptTerms && (
          <span className="text-xs text-red-400 block animate-fade-in">
            {errors.acceptTerms}
          </span>
        )}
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
          Create Account & Continue
        </Button>
      </div>

      {/* Navigation Switch */}
      <div className="text-center pt-3 border-t border-ah-border/40">
        <span className="text-xs text-ah-text-muted font-sans">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onNavigateToLogin}
            className="text-ah-lavender hover:text-white font-medium underline underline-offset-4 cursor-pointer"
          >
            Sign in
          </button>
        </span>
      </div>
    </form>
  );
};
