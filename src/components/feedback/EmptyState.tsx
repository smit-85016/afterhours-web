import React from 'react';
import { cn } from '@/utils/cn';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/common/Button';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-2xl bg-ah-surface/40 border border-ah-border/40 relative overflow-hidden',
        className
      )}
    >
      {/* Background ambient glow orb */}
      <div className="absolute w-48 h-48 rounded-full bg-ah-violet/10 blur-3xl pointer-events-none" />

      {/* Icon orb */}
      <div className="relative mb-4 flex items-center justify-center w-14 h-14 rounded-2xl bg-ah-surface-hover border border-ah-violet/30 text-ah-lavender shadow-glow-sm">
        {icon || <Sparkles className="w-6 h-6 text-ah-lavender" />}
      </div>

      <h3 className="font-display font-semibold text-lg text-ah-text-primary tracking-tight mb-2">
        {title}
      </h3>

      <p className="text-sm text-ah-text-secondary max-w-sm mb-6 font-sans leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
