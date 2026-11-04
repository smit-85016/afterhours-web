import React, { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { Mail, ArrowLeft, CheckCircle2, KeyRound, AlertCircle } from 'lucide-react';
import { ForgotPasswordFormData } from '@/types';
import { useAuth } from '@/context/AuthContext';

export interface ForgotPasswordFormProps {
  onNavigateToLogin: () => void;
  onNavigateToResetPassword: (email?: string) => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onNavigateToLogin,
  onNavigateToResetPassword,
}) => {
  const { sendPasswordReset } = useAuth();

  const [formData, setFormData] = useState<ForgotPasswordFormData>({ email: '' });
  const [error, setError] = useState<string | undefined>(undefined);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);
    setServerError(null);

    if (!formData.email.trim()) {
      setError('Please provide your account email');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    const result = await sendPasswordReset(formData.email);
    setIsLoading(false);

    if (!result.success) {
      setServerError(result.error || 'Failed to dispatch password recovery email.');
      return;
    }

    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="space-y-5 text-center animate-fade-in">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-sm">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display font-semibold text-lg text-ah-text-primary">
            Password Recovery Link Sent
          </h3>
          <p className="text-xs text-ah-text-secondary leading-relaxed font-sans max-w-xs mx-auto">
            We sent instructions to reset your password to{' '}
            <span className="text-ah-lavender font-mono">{formData.email}</span>.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-ah-surface/70 border border-ah-violet/20 text-xs text-ah-text-muted font-sans text-left space-y-1">
          <span className="text-ah-lavender font-semibold block">NEXT STEP:</span>
          <span>Click the recovery link in your email or set a new password directly below.</span>
        </div>

        <div className="space-y-2.5 pt-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => onNavigateToResetPassword(formData.email)}
            leftIcon={<KeyRound className="w-4 h-4" />}
            className="w-full justify-center"
          >
            Proceed to Set New Password
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onNavigateToLogin}
            leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            className="w-full justify-center text-ah-text-muted"
          >
            Back to Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {serverError && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2.5 text-xs text-red-300 animate-fade-in">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <p className="text-xs text-ah-text-secondary leading-relaxed">
        Enter the email associated with your account. We will send a secure link to reset your password.
      </p>

      <Input
        label="Account Email"
        type="email"
        placeholder="you@domain.com"
        value={formData.email}
        onChange={(e) => {
          setFormData({ email: e.target.value });
          if (error) setError(undefined);
          if (serverError) setServerError(null);
        }}
        leftIcon={<Mail className="w-4 h-4" />}
        error={error}
        autoComplete="email"
      />

      <div className="space-y-2 pt-2">
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="w-full justify-center shadow-glow-sm"
        >
          Send Password Reset Link
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onNavigateToLogin}
          leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
          className="w-full justify-center text-ah-text-muted hover:text-ah-text-primary"
        >
          Return to Sign In
        </Button>
      </div>
    </form>
  );
};
