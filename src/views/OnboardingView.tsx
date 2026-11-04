import React, { useState } from 'react';
import { OnboardingTopic, PersonaFormData } from '@/types';
import { usePersonas, INITIAL_TOPICS } from '@/context/PersonaContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { PersonaForm } from '@/components/persona/PersonaForm';
import { PersonaCard } from '@/components/persona/PersonaCard';
import { Logo } from '@/components/navigation/Logo';
import {
  Compass,
  Cpu,
  Brain,
  Heart,
  Briefcase,
  Flame,
  Coffee,
  Film,
  Moon,
  Check,
  ArrowRight,
  Shield,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/utils/cn';

export interface OnboardingViewProps {
  onComplete: () => void;
  onExit?: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete, onExit }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const { userInterests, toggleInterest, createPersona, activePersona } = usePersonas();
  const { completeOnboarding } = useAuth();
  const [createdData, setCreatedData] = useState<PersonaFormData | null>(null);

  const getTopicIcon = (topic: OnboardingTopic) => {
    switch (topic) {
      case 'Technology':
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'Deep Thoughts':
        return <Brain className="w-5 h-5 text-ah-violet" />;
      case 'Relationships':
        return <Heart className="w-5 h-5 text-rose-400" />;
      case 'Career':
        return <Briefcase className="w-5 h-5 text-amber-400" />;
      case 'Unpopular Opinions':
        return <Flame className="w-5 h-5 text-orange-400" />;
      case 'Life':
        return <Coffee className="w-5 h-5 text-emerald-400" />;
      case 'Entertainment':
        return <Film className="w-5 h-5 text-pink-400" />;
      case 'Philosophy':
        return <Compass className="w-5 h-5 text-purple-400" />;
      case 'Late Night Thoughts':
      default:
        return <Moon className="w-5 h-5 text-ah-lavender" />;
    }
  };

  const getTopicDescription = (topic: OnboardingTopic) => {
    switch (topic) {
      case 'Technology':
        return 'AI, cybernetics, digital future, engineering debates.';
      case 'Deep Thoughts':
        return 'Existential musings, cosmos, consciousness, reality.';
      case 'Relationships':
        return 'Love, vulnerability, silent heartaches, human bonds.';
      case 'Career':
        return 'Burnout, corporate masquerades, ambition, work truths.';
      case 'Unpopular Opinions':
        return 'Unfiltered contrarian views daylight forbids.';
      case 'Life':
        return 'Everyday absurdities, silent triumphs, human nature.';
      case 'Entertainment':
        return 'Cinema, music, books, late-night subcultures.';
      case 'Philosophy':
        return 'Ethics, epistemology, logic, paradoxes, meaning.';
      case 'Late Night Thoughts':
        return 'Raw reflections whispered between 2 AM and dawn.';
    }
  };

  const handleCreatePersona = (data: PersonaFormData) => {
    setCreatedData(data);
    createPersona({
      name: data.name,
      handle: data.handle,
      bio: data.bio,
      context: data.context,
      avatarId: data.avatarId,
      colorHue: data.colorHue,
    });
    setStep(3);
  };

  const handleFinishOnboarding = async () => {
    const identityToSave: PersonaFormData = createdData || {
      name: activePersona.name,
      handle: activePersona.handle,
      bio: activePersona.bio || '',
      context: activePersona.context || 'Deep Thoughts',
      avatarId: activePersona.avatarId,
      colorHue: activePersona.colorHue,
    };
    await completeOnboarding(userInterests, identityToSave);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-ah-bg text-ah-text-primary flex flex-col justify-between relative selection:bg-ah-violet/30 selection:text-ah-lavender bg-ambient-grid p-4 sm:p-6 lg:p-8">
      {/* Background Lighting */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-ah-violet/15 via-ah-bright-violet/10 to-ah-magenta/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <Logo size="md" showTagline={false} />

        <div className="flex items-center gap-4">
          {/* Progress Indicator */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-ah-text-muted">
            <span className={cn('px-2.5 py-0.5 rounded-full transition-colors', step === 1 ? 'bg-gradient-to-r from-ah-violet/20 to-ah-magenta/20 text-ah-lavender border border-ah-magenta/30' : '')}>
              01 Topics
            </span>
            <span>→</span>
            <span className={cn('px-2.5 py-0.5 rounded-full transition-colors', step === 2 ? 'bg-gradient-to-r from-ah-violet/20 to-ah-magenta/20 text-ah-lavender border border-ah-magenta/30' : '')}>
              02 Persona
            </span>
            <span>→</span>
            <span className={cn('px-2.5 py-0.5 rounded-full transition-colors', step === 3 ? 'bg-gradient-to-r from-ah-violet/20 to-ah-magenta/20 text-ah-lavender border border-ah-magenta/30' : '')}>
              03 Enter
            </span>
          </div>

          {onExit && (
            <button
              type="button"
              onClick={onExit}
              className="text-xs font-mono text-ah-text-muted hover:text-ah-lavender transition-colors cursor-pointer"
            >
              Skip to Feed →
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-4xl mx-auto my-auto py-8">
        {/* STEP 1: TOPIC SELECTION */}
        {step === 1 && (
          <div className="space-y-8 animate-fade-in text-center sm:text-left">
            <div className="space-y-2">
              <Badge variant="violet" size="sm">
                WELCOME TO AFTERHOURS
              </Badge>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight">
                Choose Topics You Care About
              </h1>
              <p className="text-sm text-ah-text-secondary leading-relaxed font-sans max-w-xl">
                Select the topics you want to see in your feed. You can explore discussions freely without following individual accounts.
              </p>
            </div>

            {/* Topics Multi-Select Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {INITIAL_TOPICS.map((topic) => {
                const isSelected = userInterests.includes(topic);
                return (
                  <div
                    key={topic}
                    onClick={() => toggleInterest(topic)}
                    className={cn(
                      'p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between h-32 select-none group',
                      isSelected
                        ? 'bg-gradient-to-br from-ah-violet/20 via-ah-bright-violet/10 to-ah-magenta/15 border-ah-magenta/60 shadow-[0_0_16px_rgba(232,62,202,0.18)]'
                        : 'bg-ah-surface/60 border-ah-border/60 hover:bg-ah-surface-hover hover:border-ah-magenta/30'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="p-2 rounded-xl bg-ah-surface-hover border border-white/5">
                        {getTopicIcon(topic)}
                      </div>
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full flex items-center justify-center border transition-all',
                          isSelected
                            ? 'bg-gradient-to-r from-ah-violet to-ah-magenta border-transparent text-white shadow-sm'
                            : 'border-ah-border/60 group-hover:border-ah-lavender/40'
                        )}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-display font-semibold text-sm text-ah-text-primary mb-0.5">
                        {topic}
                      </h4>
                      <p className="text-[11px] text-ah-text-muted leading-tight font-sans line-clamp-1">
                        {getTopicDescription(topic)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Continue Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-ah-border/40">
              <div className="text-xs font-mono text-ah-text-muted flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>
                  {userInterests.length} {userInterests.length === 1 ? 'Topic' : 'Topics'} Selected
                </span>
              </div>

              <Button
                variant="primary"
                size="lg"
                disabled={userInterests.length === 0}
                onClick={() => setStep(2)}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto px-8 shadow-glow-sm"
              >
                Continue to Create Identity
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: PERSONA CREATION */}
        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center sm:text-left space-y-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-mono text-ah-text-muted hover:text-ah-lavender"
                >
                  ← Back to Topics
                </button>
                <span className="text-ah-border">•</span>
                <Badge variant="live" size="sm" pulse>
                  STEP 2
                </Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight">
                Create Your Anonymous Identity
              </h1>
              <p className="text-sm text-ah-text-secondary leading-relaxed font-sans max-w-xl">
                Choose a display name, handle, and avatar. This is the only profile other members will see when you post or comment.
              </p>
            </div>

            <Card variant="glass" className="p-6 sm:p-8">
              <PersonaForm
                onSubmit={handleCreatePersona}
                onCancel={() => setStep(1)}
              />
            </Card>
          </div>
        )}

        {/* STEP 3: COMPLETION / WELCOME */}
        {step === 3 && (
          <div className="max-w-md mx-auto text-center space-y-6 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-ah-purple via-ah-bright-violet to-ah-magenta flex items-center justify-center text-white mx-auto shadow-glow-magenta">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="font-display font-bold text-3xl text-ah-text-primary tracking-tight">
                Welcome to AFTERHOURS
              </h2>
              <p className="text-sm text-ah-text-secondary leading-relaxed font-sans">
                Your anonymous identity is ready. You can now discover, share, and connect without displaying your real-world identity.
              </p>
            </div>

            {/* Display Active Persona Card */}
            <div className="text-left">
              <PersonaCard persona={activePersona} />
            </div>

            <div className="p-3.5 rounded-xl bg-ah-surface border border-ah-magenta/30 text-xs text-ah-text-secondary font-mono flex items-center justify-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>ANONYMOUS IDENTITY READY</span>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleFinishOnboarding}
              rightIcon={<ArrowRight className="w-4 h-4" />}
              className="w-full justify-center shadow-glow-md font-semibold"
            >
              Enter AFTERHOURS
            </Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto py-3 text-center">
        <span className="text-[11px] font-mono text-ah-text-muted/60">
          AFTERHOURS • NO IDENTITY. NO PRESSURE. JUST CURIOSITY.
        </span>
      </footer>
    </div>
  );
};
