import React, { useState } from 'react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { LoginForm } from '@/components/auth/LoginForm';
import { SignUpForm } from '@/components/auth/SignUpForm';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';
import { EmailVerificationScreen } from '@/components/auth/EmailVerificationScreen';
import { AuthScreen } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';

export interface AuthViewProps {
  initialScreen?: AuthScreen;
  onAuthSuccess: (isOnboarded: boolean) => void;
  onBackToHome: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  initialScreen = 'signup',
  onAuthSuccess,
  onBackToHome,
}) => {
  const { isLiveBackend } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<AuthScreen>(initialScreen);
  const [userEmail, setUserEmail] = useState<string>('');

  const getScreenDetails = (): { title: string; subtitle: string } => {
    switch (currentScreen) {
      case 'signup':
        return {
          title: 'Create Your Account',
          subtitle: 'Register with your email. Your real account is kept strictly separate from your public anonymous discussions.',
        };
      case 'login':
        return {
          title: 'Welcome Back',
          subtitle: 'Sign in to access your anonymous feed and discussions.',
        };
      case 'forgot-password':
        return {
          title: 'Reset Password',
          subtitle: 'Enter your email to receive secure recovery instructions.',
        };
      case 'reset-password':
        return {
          title: 'Set New Password',
          subtitle: 'Create a new password to restore access to your account.',
        };
      case 'verify-email':
        return {
          title: 'Verify Your Email',
          subtitle: 'Please verify your email address to complete registration.',
        };
    }
  };

  const { title, subtitle } = getScreenDetails();

  const handleSignUpSuccess = (email: string, requiresVerification?: boolean) => {
    setUserEmail(email);
    if (requiresVerification) {
      setCurrentScreen('verify-email');
    } else {
      // New user registration -> proceeds to onboarding (isOnboarded = false)
      onAuthSuccess(false);
    }
  };

  const handleForgotPasswordSuccess = (email?: string) => {
    if (email) setUserEmail(email);
    setCurrentScreen('reset-password');
  };

  return (
    <div className="relative">
      <AuthLayout
        title={title}
        subtitle={subtitle}
        onBackToHome={onBackToHome}
      >
        {/* Clean Sign In / Sign Up Tabs */}
        {(currentScreen === 'login' || currentScreen === 'signup') && (
          <div className="flex items-center p-1 rounded-xl bg-ah-surface border border-ah-border/60 mb-5">
            <button
              type="button"
              onClick={() => setCurrentScreen('signup')}
              className={cn(
                'flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer text-center',
                currentScreen === 'signup'
                  ? 'bg-gradient-to-r from-ah-violet to-ah-magenta text-white shadow-sm font-semibold'
                  : 'text-ah-text-secondary hover:text-ah-text-primary'
              )}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => setCurrentScreen('login')}
              className={cn(
                'flex-1 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer text-center',
                currentScreen === 'login'
                  ? 'bg-gradient-to-r from-ah-violet to-ah-magenta text-white shadow-sm font-semibold'
                  : 'text-ah-text-secondary hover:text-ah-text-primary'
              )}
            >
              Sign In
            </button>
          </div>
        )}

        {/* Backend status note */}
        <div className="mb-4 text-center">
          <span className="text-[10px] font-mono text-ah-text-muted/80">
            {isLiveBackend ? (
              <span className="text-emerald-400">● Supabase Cloud Auth Active</span>
            ) : (
              <span>Development Mode • Supabase Auth Ready</span>
            )}
          </span>
        </div>

        {currentScreen === 'login' && (
          <LoginForm
            onSuccess={(isOnboarded) => onAuthSuccess(isOnboarded)}
            onNavigateToSignUp={() => setCurrentScreen('signup')}
            onNavigateToForgotPassword={() => setCurrentScreen('forgot-password')}
          />
        )}

        {currentScreen === 'signup' && (
          <SignUpForm
            onSuccess={handleSignUpSuccess}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        )}

        {currentScreen === 'forgot-password' && (
          <ForgotPasswordForm
            onNavigateToLogin={() => setCurrentScreen('login')}
            onNavigateToResetPassword={handleForgotPasswordSuccess}
          />
        )}

        {currentScreen === 'reset-password' && (
          <ResetPasswordForm
            initialEmail={userEmail}
            onSuccess={() => setCurrentScreen('login')}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        )}

        {currentScreen === 'verify-email' && (
          <EmailVerificationScreen
            email={userEmail}
            onSuccess={() => onAuthSuccess(false)}
            onNavigateToSignUp={() => setCurrentScreen('signup')}
          />
        )}
      </AuthLayout>
    </div>
  );
};
