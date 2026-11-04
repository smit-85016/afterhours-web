import React, { useState } from 'react';
import { PasswordInput } from './PasswordInput';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { ArrowRight, CheckCircle2, AlertCircle, KeyRound } from 'lucide-react';
import { ResetPasswordFormData } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { validatePasswordStrength } from '@/utils/crypto';

export interface ResetPasswordFormProps {
  initialEmail?: string;
  onSuccess: () => void;
  onNavigateToLogin: () => void;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  initialEmail,
  onSuccess,
  onNavigateToLogin,
}) => {
  const { updatePassword, activeResetOtp, isLiveBackend } = useAuth();

  const [formData, setFormData] = useState<ResetPasswordFormData>({
    token: activeResetOtp || '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ResetPasswordFormData, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ResetPasswordFormData, string>> = {};

    if (!formData.token || !formData.token.trim()) {
      newErrors.token = 'Recovery code is required';
    }

    const strength = validatePasswordStrength(formData.password);
    if (!strength.isValid) {
      newErrors.password = strength.message;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm your new password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setIsLoading(true);
    const result = await updatePassword(formData.password, initialEmail, formData.token);
    setIsLoading(false);

    if (!result.success) {
      setServerError(result.error || 'Failed to update password. Please verify your recovery code.');
      return;
    }

    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="space-y-5 text-center animate-fade-in">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-sm">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display font-semibold text-lg text-ah-text-primary">
            Password Updated
          </h3>
          <p className="text-xs text-ah-text-secondary leading-relaxed font-sans max-w-xs mx-auto">
            Your password has been securely reset. You can now access your account with your new credentials.
          </p>
        </div>

        <div className="pt-2 space-y-2">
          <Button
            variant="primary"
            size="md"
            onClick={onSuccess}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full justify-center"
          >
            Sign In with New Password
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onNavigateToLogin}
            className="w-full justify-center text-ah-text-muted"
          >
            Return to Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Dev Mode Code Helper */}
      {!isLiveBackend && activeResetOtp && (
        <div className="p-2.5 rounded-xl bg-ah-violet/10 border border-ah-violet/30 text-xs text-ah-lavender flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="w-3.5 h-3.5 text-ah-magenta shrink-0" />
            <span>Dev Recovery Code:</span>
          </div>
          <span className="font-mono font-bold text-white tracking-widest">{activeResetOtp}</span>
        </div>
      )}

      {serverError && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2.5 text-xs text-red-300 animate-fade-in">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {initialEmail && (
        <div className="p-3 rounded-xl bg-ah-surface border border-ah-border/50 text-xs flex items-center justify-between">
          <span className="text-ah-text-muted">Account:</span>
          <span className="font-mono text-ah-lavender">{initialEmail}</span>
        </div>
      )}

      {/* Recovery Code Input */}
      <Input
        label="Recovery Code"
        placeholder="Enter 6-digit code from email"
        value={formData.token}
        onChange={(e) => {
          setFormData({ ...formData, token: e.target.value });
          if (errors.token) setErrors({ ...errors, token: undefined });
        }}
        error={errors.token}
        helperText="Valid for 15 minutes."
      />

      {/* New Password */}
      <PasswordInput
        label="New Password"
        placeholder="At least 8 characters (letters & numbers)"
        value={formData.password}
        onChange={(e) => {
          setFormData({ ...formData, password: e.target.value });
          if (errors.password) setErrors({ ...errors, password: undefined });
        }}
        error={errors.password}
        autoComplete="new-password"
      />

      {/* Confirm New Password */}
      <PasswordInput
        label="Confirm New Password"
        placeholder="Re-enter new password"
        value={formData.confirmPassword}
        onChange={(e) => {
          setFormData({ ...formData, confirmPassword: e.target.value });
          if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined });
        }}
        error={errors.confirmPassword}
        autoComplete="new-password"
      />

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="w-full justify-center shadow-glow-sm"
        >
          Reset Password & Access Account
        </Button>
      </div>
    </form>
  );
};
