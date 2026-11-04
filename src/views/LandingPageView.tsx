import React, { useState } from 'react';
import { cn } from '@/utils/cn';
import { LandingNavbar } from '@/components/landing/LandingNavbar';
import { EnergyPortalVisual } from '@/components/landing/EnergyPortalVisual';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import {
  ArrowRight,
  Shield,
  EyeOff,
  Sparkles,
  Zap,
  Radio,
  Clock,
  Compass,
  MessageSquare,
  Lock,
  ChevronRight,
  Globe,
  Ghost,
} from 'lucide-react';

export interface LandingPageViewProps {
  onEnterApp: (targetTab?: string) => void;
  onOpenAuth?: () => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onEnterApp, onOpenAuth }) => {
  const [activePersonaDemo, setActivePersonaDemo] = useState<number>(0);

  const demoPersonas = [
    {
      id: 0,
      space: 'Late Night Philosophy',
      spaceTag: 'DEEP NIGHT',
      maskName: 'Neon Wanderer',
      maskId: '#4092-NX',
      accentColor: '#8B5CF6',
      sampleThought:
        '"Why does modern society equate constant visibility with authenticity, when the most genuine thoughts only surface in private?"',
      sparks: 142,
    },
    {
      id: 1,
      space: 'Anonymous Confessions',
      spaceTag: 'CATHARSIS',
      maskName: 'Obsidian Whisper',
      maskId: '#8812-OB',
      accentColor: '#A78BFA',
      sampleThought:
        '"I built a successful career in tech, but some days I feel like I am just performing a script written by someone else."',
      sparks: 289,
    },
    {
      id: 2,
      space: 'Unfiltered Idea Lab',
      spaceTag: 'EXPLORATION',
      maskName: 'Cipher Nomad',
      maskId: '#1903-CP',
      accentColor: '#C4B5FD',
      sampleThought:
        '"What if search engines stop prioritizing answers and instead connect people asking the exact same unresolved question?"',
      sparks: 97,
    },
  ];

  return (
    <div className="min-h-screen bg-ah-bg text-ah-text-primary selection:bg-ah-violet/30 selection:text-ah-lavender relative overflow-x-hidden">
      {/* Background Atmosphere: Violet + Magenta Layered Ambient Lighting */}
      <div className="fixed inset-0 bg-ambient-grid pointer-events-none -z-20 opacity-80" />
      <div className="fixed top-0 left-1/3 -translate-x-1/2 w-[900px] h-[500px] bg-ah-violet/12 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="fixed top-20 right-1/4 w-[750px] h-[450px] bg-ah-magenta/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed -bottom-40 -left-40 w-[600px] h-[600px] bg-ah-purpleDeep/25 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-1/3 -right-32 w-[550px] h-[550px] bg-ah-magenta/8 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Landing Sticky/Floating Navigation */}
      <LandingNavbar onEnterApp={() => onEnterApp('home')} onOpenAuth={onOpenAuth} />

      {/* ========================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================= */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[92vh]">
        {/* Subtle top indicator capsule with magenta beacon */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ah-surface-glass border border-ah-violet/30 hover:border-ah-magenta/40 backdrop-blur-xl mb-8 shadow-glow-sm transition-colors animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-ah-magenta shadow-[0_0_8px_#E83ECA] animate-pulse-subtle" />
          <span className="text-xs font-mono font-medium text-ah-lavender uppercase tracking-widest">
            AFTERHOURS • ANONYMOUS DISCOVERY REALM
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Wordmark preview & Large Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl xl:text-7xl tracking-tight text-ah-text-primary leading-[1.08]">
              BE UNKNOWN.{' '}
              <span className="text-gradient-violet-magenta block sm:inline">
                BE YOURSELF.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-xl text-ah-text-secondary max-w-2xl font-sans font-light leading-relaxed mx-auto lg:mx-0">
              A different space for thoughts, opinions and conversations. Discover genuine perspectives without followers, vanity metrics, or the burden of real-world identity.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onEnterApp('home')}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto shadow-glow-sm hover:shadow-glow-magenta text-sm sm:text-base font-semibold px-8"
              >
                Enter AFTERHOURS
              </Button>

              <a
                href="#what-is-afterhours"
                className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-6 rounded-xl font-medium font-sans text-sm text-ah-text-primary bg-ah-surface/80 hover:bg-ah-surface-hover border border-ah-violet/35 hover:border-ah-magenta/60 hover:text-white hover:shadow-[0_0_20px_rgba(232,62,202,0.22)] transition-all duration-300"
              >
                Discover the Experience
              </a>
            </div>

            {/* Identity Freedom Metrics */}
            <div className="pt-8 border-t border-ah-border/40 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <span className="block font-display font-bold text-lg sm:text-xl text-ah-text-primary">
                  0
                </span>
                <span className="text-[11px] font-mono text-ah-text-muted uppercase">
                  Follower Counts
                </span>
              </div>
              <div>
                <span className="block font-display font-bold text-lg sm:text-xl text-ah-lavender">
                  100%
                </span>
                <span className="text-[11px] font-mono text-ah-text-muted uppercase">
                  Context Anonymity
                </span>
              </div>
              <div>
                <span className="block font-display font-bold text-lg sm:text-xl text-emerald-400">
                  Zero
                </span>
                <span className="text-[11px] font-mono text-ah-text-muted uppercase">
                  Identity Ledger
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual: Abstract Violet Energy / Portal */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <EnergyPortalVisual />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. WHAT IS AFTERHOURS? */}
      {/* ========================================================= */}
      <section
        id="what-is-afterhours"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 border-t border-ah-border/40"
      >
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="violet" size="sm" className="mb-2">
            PHILOSOPHY & VISION
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight">
            What is AFTERHOURS?
          </h2>
          <p className="text-base text-ah-text-secondary leading-relaxed font-sans">
            The modern internet was supposed to connect human curiosity. Instead, it built high-stakes personal brand arenas where users censor their thoughts to protect follower counts, professional standing, and social status.
          </p>
        </div>

        {/* Contrast Grid: Traditional Social Media vs AFTERHOURS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {/* Traditional Social Media Card */}
          <Card variant="default" className="p-7 border-red-500/20 bg-gradient-to-b from-ah-surface to-ah-bg space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-ah-border/40">
              <span className="text-xs font-mono text-red-400 uppercase tracking-wider font-semibold">
                TRADITIONAL SOCIAL PLATFORMS
              </span>
              <span className="text-xs text-red-400 font-mono">THE PRESSURE CHAMBER</span>
            </div>
            <ul className="space-y-4 text-sm text-ah-text-secondary font-sans">
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold shrink-0">✕</span>
                <span>
                  <strong className="text-ah-text-primary">Permanent real-world baggage:</strong> Every thought you post follows your career and personal life indefinitely.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold shrink-0">✕</span>
                <span>
                  <strong className="text-ah-text-primary">Follower hierarchies:</strong> Credibility is judged by follower counts and algorithmically favored influencers rather than raw substance.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 font-bold shrink-0">✕</span>
                <span>
                  <strong className="text-ah-text-primary">Extreme self-censorship:</strong> People withhold their most fascinating questions out of fear of social retaliation.
                </span>
              </li>
            </ul>
          </Card>

          {/* The AFTERHOURS Paradigm Card */}
          <Card variant="featured" className="p-7 space-y-5 border-ah-violet/50">
            <div className="flex items-center justify-between pb-3 border-b border-ah-border/40">
              <span className="text-xs font-mono text-ah-lavender uppercase tracking-wider font-semibold">
                THE AFTERHOURS EXPERIENCE
              </span>
              <Badge variant="live" size="sm" pulse>
                IDENTITY FREEDOM
              </Badge>
            </div>
            <ul className="space-y-4 text-sm text-ah-text-secondary font-sans">
              <li className="flex items-start gap-3">
                <span className="text-ah-violet font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-ah-text-primary">Context-isolated anonymity:</strong> Express yourself freely without risking your public identity or profession.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ah-violet font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-ah-text-primary">Zero clout mechanisms:</strong> No follower counters, no verified blue checkmarks, no celebrity bias.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-ah-violet font-bold shrink-0">✓</span>
                <span>
                  <strong className="text-ah-text-primary">Pure intellectual curiosity:</strong> Late-night candidness where strangers connect on shared reflections alone.
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. ANONYMOUS IDENTITY — ONE ACCOUNT. DIFFERENT SPACES */}
      {/* ========================================================= */}
      <section
        id="anonymous-identity"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 border-t border-ah-border/40"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Explanatory Text */}
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="purple" size="sm">
              CONTEXT-BASED ANONYMITY
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight leading-tight">
              One account.{' '}
              <span className="text-gradient-violet">Different anonymous spaces.</span>
            </h2>
            <p className="text-base text-ah-text-secondary leading-relaxed font-sans">
              You should not have to maintain multiple burner accounts or remember ten passwords. AFTERHOURS introduces context-based anonymity:
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-3.5">
                <div className="p-2 rounded-xl bg-ah-surface border border-ah-border text-ah-violet shrink-0 h-fit">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-ah-text-primary font-display">
                    Cross-Space Isolation
                  </h4>
                  <p className="text-xs text-ah-text-secondary mt-0.5 leading-relaxed">
                    Your persona in a philosophy lounge cannot be connected to your identity in a late-night confessions room.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <div className="p-2 rounded-xl bg-ah-surface border border-ah-border text-ah-lavender shrink-0 h-fit">
                  <Ghost className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-ah-text-primary font-display">
                    Dynamic Mask Generation
                  </h4>
                  <p className="text-xs text-ah-text-secondary mt-0.5 leading-relaxed">
                    Generate a fresh cryptographic persona whenever you want a blank slate. Past activity leaves no persistent trace.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <div className="p-2 rounded-xl bg-ah-surface border border-ah-border text-emerald-400 shrink-0 h-fit">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-ah-text-primary font-display">
                    Zero IP or Browser Fingerprinting
                  </h4>
                  <p className="text-xs text-ah-text-secondary mt-0.5 leading-relaxed">
                    We do not track device signatures or behavioral analytics. You are a mind exploring ideas, not a profile to monetize.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Mockup: One Account, 3 Independent Masks */}
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-mono text-ah-text-muted flex items-center justify-between pb-1">
              <span>INTERACTIVE DEMO: SIMULATE SPACE SWITCHING</span>
              <span className="text-ah-lavender">SELECT MASK BELOW</span>
            </div>

            {/* Persona Selector Buttons */}
            <div className="grid grid-cols-3 gap-2">
              {demoPersonas.map((persona) => (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => setActivePersonaDemo(persona.id)}
                  className={cn(
                    'p-2.5 rounded-xl text-left border transition-all duration-200 cursor-pointer',
                    activePersonaDemo === persona.id
                      ? 'bg-ah-violet/20 border-ah-violet text-ah-lavender shadow-glow-sm'
                      : 'bg-ah-surface/60 border-ah-border/60 text-ah-text-muted hover:text-ah-text-secondary'
                  )}
                >
                  <span className="block text-[10px] font-mono tracking-wider truncate">
                    {persona.spaceTag}
                  </span>
                  <span className="block text-xs font-semibold font-display truncate text-ah-text-primary">
                    {persona.maskName}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Persona Projection Card */}
            <Card variant="glass" className="p-6 relative overflow-hidden transition-all duration-300">
              <div className="flex items-center justify-between pb-4 border-b border-ah-border/40">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-mono font-bold text-sm shadow-glow-sm"
                    style={{ backgroundColor: demoPersonas[activePersonaDemo].accentColor }}
                  >
                    {demoPersonas[activePersonaDemo].maskName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-sm text-ah-text-primary">
                        {demoPersonas[activePersonaDemo].maskName}
                      </span>
                      <span className="text-[10px] font-mono text-ah-text-muted">
                        {demoPersonas[activePersonaDemo].maskId}
                      </span>
                    </div>
                    <span className="text-xs text-ah-text-secondary font-mono">
                      Active In: {demoPersonas[activePersonaDemo].space}
                    </span>
                  </div>
                </div>

                <Badge variant="surface" size="sm">
                  Isolated Mask
                </Badge>
              </div>

              <div className="py-5">
                <p className="text-sm text-ah-text-primary/95 leading-relaxed font-sans italic">
                  {demoPersonas[activePersonaDemo].sampleThought}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-ah-border/40 text-xs font-mono text-ah-text-muted">
                <span className="flex items-center gap-1.5 text-ah-lavender">
                  <Sparkles className="w-3.5 h-3.5 text-ah-violet" />
                  {demoPersonas[activePersonaDemo].sparks} Resonated Sparks
                </span>
                <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
                  NO LINK TO OTHER SPACES
                </span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. DISCOVER WITHOUT FOLLOWING */}
      {/* ========================================================= */}
      <section
        id="discover"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 border-t border-ah-border/40"
      >
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="violet" size="sm">
            EGALITARIAN EXPLORATION
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight">
            Discover without following.
          </h2>
          <p className="text-base text-ah-text-secondary leading-relaxed font-sans">
            On conventional feeds, your timeline is enslaved by who you clicked "follow" on years ago. On AFTERHOURS, discovery is powered purely by resonance, ideas, and curiosities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="interactive" className="p-6 space-y-4">
            <div className="p-3 w-12 h-12 rounded-xl bg-ah-violet/15 text-ah-lavender border border-ah-violet/30 flex items-center justify-center">
              <Compass className="w-6 h-6 text-ah-violet" />
            </div>
            <h3 className="font-display font-semibold text-lg text-ah-text-primary">
              Equal Velocity for All
            </h3>
            <p className="text-xs text-ah-text-secondary leading-relaxed font-sans">
              A whisper posted five seconds ago by a first-time visitor has the exact same baseline visibility as a whisper from someone active all night.
            </p>
          </Card>

          <Card variant="interactive" className="p-6 space-y-4">
            <div className="p-3 w-12 h-12 rounded-xl bg-ah-purple/25 text-purple-300 border border-ah-purple/40 flex items-center justify-center">
              <Radio className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-ah-text-primary">
              Frequency Tuning
            </h3>
            <p className="text-xs text-ah-text-secondary leading-relaxed font-sans">
              Tune your feed to specific late-night wavelengths: Existential Musings, Midnight Confessions, Ambient Tech Debates, or Philosophical Voids.
            </p>
          </Card>

          <Card variant="interactive" className="p-6 space-y-4">
            <div className="p-3 w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="font-display font-semibold text-lg text-ah-text-primary">
              Sparks Over Vanity Likes
            </h3>
            <p className="text-xs text-ah-text-secondary leading-relaxed font-sans">
              Thoughts resonate when they move someone to reflection, not because an algorithm manufactured virality or outrage.
            </p>
          </Card>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. CONVERSATIONS WITHOUT IDENTITY PRESSURE */}
      {/* ========================================================= */}
      <section
        id="conversations"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 border-t border-ah-border/40"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Graphic / Visual Box */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <Card variant="featured" className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-ah-lavender">
                <Clock className="w-4 h-4 text-ah-violet" />
                <span>EPHEMERAL STREAM LIFECYCLE</span>
              </div>
              <p className="text-sm text-ah-text-primary font-sans leading-relaxed">
                "Real human conversation was never meant to be immortalized in a database forever. True dialogue breathes, resolves, and fades into memory."
              </p>
              <div className="p-3 rounded-xl bg-ah-surface/90 border border-ah-border/60 text-xs font-mono text-ah-text-muted space-y-1.5">
                <div className="flex justify-between">
                  <span>DISCUSSED AT: 02:41 AM</span>
                  <span className="text-ah-violet">EXPIRES AT: 24:00H</span>
                </div>
                <div className="w-full bg-ah-surface-hover h-1.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-ah-purple to-ah-violet h-full w-2/3" />
                </div>
              </div>
            </Card>

            <Card variant="glass" className="p-5 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-ah-violet/20 text-ah-lavender shrink-0">
                <EyeOff className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ah-text-primary font-display">
                  No Screenshots, No Doxxing
                </h4>
                <p className="text-xs text-ah-text-secondary mt-0.5">
                  Contextual anonymity renders screenshot harvesting completely useless for targeting individuals.
                </p>
              </div>
            </Card>
          </div>

          {/* Right Text */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <Badge variant="violet" size="sm">
              PSYCHOLOGICAL SAFETY
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight leading-tight">
              Conversations without identity pressure.
            </h2>
            <p className="text-base text-ah-text-secondary leading-relaxed font-sans">
              When people don't have to defend a static personal brand, defensiveness evaporates. Conversations shift from performative debates into sincere explorations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-ah-surface/60 border border-ah-border/60">
                <span className="text-xs font-mono text-ah-lavender uppercase font-semibold block mb-1">
                  ZERO CAREER REPERCUSSIONS
                </span>
                <p className="text-xs text-ah-text-secondary leading-relaxed">
                  Discuss unconventional technical ideas, workplace burnout, or career doubts with zero fear of professional surveillance.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-ah-surface/60 border border-ah-border/60">
                <span className="text-xs font-mono text-ah-lavender uppercase font-semibold block mb-1">
                  NO SOCIAL CENSURE
                </span>
                <p className="text-xs text-ah-text-secondary leading-relaxed">
                  Ask the naive or forbidden questions you hesitated to utter because you feared being judged by peers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. HOW IT WORKS */}
      {/* ========================================================= */}
      <section
        id="how-it-works"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 border-t border-ah-border/40"
      >
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="surface" size="sm">
            THE ANONYMOUS PROTOCOL
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-ah-text-primary tracking-tight">
            How it works
          </h2>
          <p className="text-base text-ah-text-secondary leading-relaxed font-sans">
            Four simple steps from stepping into the void to speaking your mind freely.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Step into the Void',
              desc: 'No profile bio to polish, no avatar photos to upload, and no phone contacts to sync. Just open the portal.',
              icon: Zap,
            },
            {
              step: '02',
              title: 'Receive Context Mask',
              desc: 'An ephemeral, cryptographically distinct pseudonym is assigned for each space you enter.',
              icon: Shield,
            },
            {
              step: '03',
              title: 'Speak & Resonate',
              desc: 'Cast raw thoughts into the late-night stream. Engage with thinkers based purely on the depth of the idea.',
              icon: MessageSquare,
            },
            {
              step: '04',
              title: 'Dissolve Cleanly',
              desc: 'When your session ends, the mask dissolves. No persistent history, no tracking cookies left behind.',
              icon: Ghost,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.step}
                variant="default"
                className="p-6 relative group hover:border-ah-violet/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-bold text-gradient-purple">
                      {item.step}
                    </span>
                    <div className="p-2 rounded-lg bg-ah-surface-hover text-ah-lavender border border-ah-border/60">
                      <Icon className="w-4 h-4 text-ah-violet" />
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-ah-text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ah-text-secondary leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-ah-border/30 text-[10px] font-mono text-ah-text-muted flex items-center justify-between">
                  <span>STEP {item.step} VERIFIED</span>
                  <ChevronRight className="w-3.5 h-3.5 text-ah-violet group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. FINAL CALL TO ACTION */}
      {/* ========================================================= */}
      <section
        id="cta"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center relative scroll-mt-20 border-t border-ah-border/40"
      >
        <div className="relative rounded-3xl bg-gradient-to-b from-ah-surface via-ah-bg-secondary to-ah-surface p-10 sm:p-16 border border-ah-violet/40 hover:border-ah-magenta/40 shadow-glow-md overflow-hidden transition-all duration-300">
          {/* Violet + Magenta ambient glow aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-ah-violet/15 via-ah-magenta/15 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <Badge variant="live" size="sm" pulse>
              PORTAL READY
            </Badge>

            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-ah-text-primary tracking-tight leading-tight">
              Step into the night.
            </h2>

            <p className="text-base sm:text-lg text-ah-text-secondary font-sans leading-relaxed">
              No identity. No pressure. Just curiosity. Join anonymous thinkers across the globe who have left performative social media behind.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onEnterApp('home')}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto px-8 shadow-glow-sm hover:shadow-glow-magenta font-semibold"
              >
                Enter AFTERHOURS
              </Button>

              {onOpenAuth && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onOpenAuth}
                  className="w-full sm:w-auto hover:border-ah-magenta/60"
                >
                  Sign In to Account
                </Button>
              )}
            </div>

            <div className="pt-6 text-xs font-mono text-ah-text-muted flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ah-magenta shadow-[0_0_8px_#E83ECA]" />
              <span>FREE DISCOVERY • CONTEXT ANONYMITY • AUTHENTIC CONVERSATIONS</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. FOOTER */}
      {/* ========================================================= */}
      <footer className="border-t border-ah-border/60 bg-ah-bg-secondary/60 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Left Brand Details */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-display font-bold text-lg text-gradient-violet">
                AFTERHOURS
              </span>
              <span className="text-xs font-mono text-ah-text-muted">v0.1.0</span>
            </div>
            <p className="text-xs text-ah-text-secondary font-sans max-w-sm">
              An anonymous social discovery experience where context frees conversation.
            </p>
          </div>

          {/* Center Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-ah-text-muted">
            <a href="#what-is-afterhours" className="hover:text-ah-lavender transition-colors">
              PHILOSOPHY
            </a>
            <a href="#anonymous-identity" className="hover:text-ah-lavender transition-colors">
              IDENTITY ARCHITECTURE
            </a>
            <a href="#how-it-works" className="hover:text-ah-lavender transition-colors">
              PROTOCOL
            </a>
            <button
              type="button"
              onClick={() => onEnterApp('design-system')}
              className="hover:text-ah-lavender transition-colors cursor-pointer"
            >
              DESIGN SYSTEM
            </button>
          </div>

          {/* Right Status Indicator */}
          <div className="flex items-center gap-2 text-xs font-mono text-ah-lavender bg-ah-surface px-3 py-1.5 rounded-full border border-ah-border/60">
            <Globe className="w-3.5 h-3.5 text-ah-violet" />
            <span>ENCRYPTED REALM • 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
