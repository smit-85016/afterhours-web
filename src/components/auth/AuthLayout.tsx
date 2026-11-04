import React from 'react';
import { Logo } from '@/components/navigation/Logo';
import { Card } from '@/components/common/Card';
import { Shield, ArrowLeft } from 'lucide-react';

export interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  onBackToHome?: () => void;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
  onBackToHome,
}) => {
  return (
    <div className="min-h-screen bg-ah-bg text-ah-text-primary flex flex-col justify-between relative selection:bg-ah-violet/30 selection:text-ah-lavender bg-ambient-grid p-4 sm:p-6 lg:p-8">
      {/* Background Lighting with Violet & Magenta energy */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-ah-violet/15 to-ah-magenta/12 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed -bottom-20 right-0 w-[450px] h-[450px] bg-ah-purpleDeep/25 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <div onClick={onBackToHome} className="cursor-pointer">
          <Logo size="md" showTagline={false} />
        </div>

        {onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-2 text-xs font-mono text-ah-text-muted hover:text-ah-lavender transition-colors py-1.5 px-3 rounded-lg hover:bg-ah-surface-hover/80 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO LANDING</span>
          </button>
        )}
      </header>

      {/* Main Centered Auth Card */}
      <main className="w-full max-w-md mx-auto my-auto py-8">
        <Card variant="glass" className="p-6 sm:p-8 border-ah-violet/30 shadow-glass relative overflow-hidden">
          {/* Subtle top laser gradient accent */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ah-violet to-ah-magenta opacity-90" />

          {/* Header */}
          <div className="text-center space-y-1.5 mb-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ah-violet/15 border border-ah-violet/30 text-[10px] font-mono text-ah-lavender mb-2">
              <Shield className="w-3 h-3 text-ah-violet" />
              <span>AUTHENTICATION</span>
            </div>
            <h1 className="font-display font-bold text-2xl text-ah-text-primary tracking-tight">
              {title}
            </h1>
            <p className="text-xs text-ah-text-secondary leading-relaxed font-sans max-w-xs mx-auto">
              {subtitle}
            </p>
          </div>

          {/* Form Content */}
          {children}
        </Card>

        {/* Security / Privacy Disclosure */}
        <div className="text-center mt-6 space-y-1">
          <p className="text-[11px] font-sans text-ah-text-muted">
            Your login credentials never leak into your anonymous spaces.
          </p>
          <p className="text-[10px] font-mono text-ah-text-muted/70 uppercase">
            End-to-End Encrypted • Supabase Auth Ready
          </p>
        </div>
      </main>

      {/* Footer copyright */}
      <footer className="w-full max-w-5xl mx-auto py-4 text-center">
        <span className="text-[11px] font-mono text-ah-text-muted/60">
          AFTERHOURS PROTOCOL • ALL RIGHTS RESERVED
        </span>
      </footer>
    </div>
  );
};
