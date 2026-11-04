import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/common/Button';
import { Mail, ArrowRight, RotateCw, CheckCircle2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface EmailVerificationScreenProps {
  email: string;
  onSuccess: () => void;
  onNavigateToSignUp: () => void;
}

export const EmailVerificationScreen: React.FC<EmailVerificationScreenProps> = ({
  email,
  onSuccess,
  onNavigateToSignUp,
}) => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(45);
  const [canResend, setCanResend] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let timer: number;
    if (countdown > 0) {
      timer = window.setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const handleDigitChange = (index: number, val: string) => {
    setError(null);
    const cleaned = val.replace(/[^0-9]/g, '');

    if (!cleaned) {
      const newDigits = [...digits];
      newDigits[index] = '';
      setDigits(newDigits);
      return;
    }

    // Handle single character
    const char = cleaned.slice(-1);
    const newDigits = [...digits];
    newDigits[index] = char;
    setDigits(newDigits);

    // Auto-focus next input
    if (index < 5 && char) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (pasted.length > 0) {
      const newDigits = [...digits];
      for (let i = 0; i < pasted.length; i++) {
        newDigits[i] = pasted[i];
      }
      setDigits(newDigits);
      const nextIndex = Math.min(pasted.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    setCountdown(45);
    setCanResend(false);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join('');

    if (code.length < 6) {
      setError('Please enter all 6 digits of the verification code');
      return;
    }

    setIsLoading(true);

    // Frontend interaction simulation (ready for Supabase auth.verifyOtp)
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 900);
    }, 700);
  };

  if (isSuccess) {
    return (
      <div className="space-y-4 text-center animate-fade-in py-4">
        <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-sm">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display font-semibold text-xl text-ah-text-primary">
          Vault Verified
        </h3>
        <p className="text-xs text-ah-text-secondary">
          Initializing your anonymous session into AFTERHOURS...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-center">
      {/* Icon Orb */}
      <div className="w-12 h-12 rounded-2xl bg-ah-violet/15 border border-ah-violet/30 text-ah-lavender flex items-center justify-center mx-auto shadow-glow-sm">
        <Mail className="w-6 h-6 text-ah-violet" />
      </div>

      <div className="space-y-1">
        <p className="text-xs text-ah-text-secondary font-sans leading-relaxed">
          We dispatched a 6-digit confirmation code to:
        </p>
        <span className="font-mono text-xs text-ah-lavender block font-semibold">
          {email || 'user@domain.com'}
        </span>
      </div>

      {/* 6-Digit Code Inputs */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              className={cn(
                'w-10 sm:w-12 h-12 sm:h-14 text-center font-mono font-bold text-lg rounded-xl transition-all duration-200 outline-none',
                'bg-ah-surface border text-ah-text-primary',
                digit
                  ? 'border-ah-violet bg-ah-surface-hover shadow-glow-sm'
                  : 'border-ah-border/80 focus:border-ah-violet focus:ring-1 focus:ring-ah-violet/50'
              )}
            />
          ))}
        </div>

        {error && (
          <span className="text-xs text-red-400 font-sans block animate-fade-in pt-1">
            {error}
          </span>
        )}
      </div>

      {/* Resend Button & Countdown */}
      <div className="text-xs font-mono text-ah-text-muted">
        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            className="text-ah-lavender hover:underline flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Resend Verification Code</span>
          </button>
        ) : (
          <span>Resend code available in {countdown}s</span>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2 space-y-3">
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="w-full justify-center shadow-glow-sm"
        >
          Verify & Enter AFTERHOURS
        </Button>

        <button
          type="button"
          onClick={onNavigateToSignUp}
          className="text-xs text-ah-text-muted hover:text-ah-lavender underline cursor-pointer"
        >
          Entered the wrong email? Change address
        </button>
      </div>
    </form>
  );
};
