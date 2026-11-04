import React, { useState } from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Textarea } from '@/components/common/Textarea';
import { Select } from '@/components/common/Select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/common/Card';
import { Modal } from '@/components/common/Modal';
import { Badge } from '@/components/common/Badge';
import { Spinner } from '@/components/feedback/Spinner';
import { Skeleton } from '@/components/feedback/Skeleton';
import { EmptyState } from '@/components/feedback/EmptyState';
import { TheAfterhoursCore } from '@/components/landing/orbital-core/TheAfterhoursCore';
import {
  Sparkles,
  Lock,
  Search,
  Eye,
  Layers,
  Code2,
  Sliders,
  Zap,
  Activity,
} from 'lucide-react';

export const ComponentShowcaseView: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [hasInputError, setHasInputError] = useState(false);
  const [selectedValue, setSelectedValue] = useState('whisper');
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState(
    'Testing the multiline anonymous thought input with dark aesthetics...'
  );

  const selectOptions = [
    { value: 'whisper', label: 'Anonymous Whisper', description: 'Public to stream' },
    { value: 'circle', label: 'Encrypted Circle', description: 'Restricted frequency' },
    { value: 'direct', label: 'Ephemeral Chat', description: 'Single participant' },
  ];

  return (
    <div className="space-y-12 max-w-4xl pb-16">
      {/* Header */}
      <div>
        <Badge variant="violet" size="sm" className="mb-2">
          FOUNDATION LAB
        </Badge>
        <h1 className="text-3xl font-display font-bold text-ah-text-primary tracking-tight">
          AFTERHOURS Design System
        </h1>
        <p className="text-sm text-ah-text-secondary mt-1 max-w-xl font-sans leading-relaxed">
          The complete component architecture, tokens, typography, and interactive behaviors powering the anonymous discovery experience.
        </p>
      </div>

      {/* 1. Design Tokens: Colors & Atmospheric Surfaces */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-ah-border/60">
          <Layers className="w-4 h-4 text-ah-violet" />
          <h2 className="text-lg font-display font-semibold text-ah-text-primary">
            Color Tokens & Surfaces
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Background', hex: '#08060D', desc: 'Core deep space', bg: 'bg-[#08060D]', text: 'text-white' },
            { label: 'Secondary BG', hex: '#100B18', desc: 'Panels & sidebars', bg: 'bg-[#100B18]', text: 'text-white' },
            { label: 'Surface', hex: '#171020', desc: 'Cards & containers', bg: 'bg-[#171020]', text: 'text-white' },
            { label: 'Primary Violet', hex: '#8B5CF6', desc: 'Neon foundation', bg: 'bg-[#8B5CF6]', text: 'text-white' },
            { label: 'Bright Violet', hex: '#A855F7', desc: 'Energy shift', bg: 'bg-[#A855F7]', text: 'text-white' },
            { label: 'Magenta', hex: '#E83ECA', desc: 'Flowing neon wave', bg: 'bg-[#E83ECA]', text: 'text-white' },
            { label: 'Deep Purple', hex: '#5425A8', desc: 'Atmospheric depth', bg: 'bg-[#5425A8]', text: 'text-white' },
            { label: 'Lavender', hex: '#C4B5FD', desc: 'Highlights & badges', bg: 'bg-[#C4B5FD]', text: 'text-black' },
            { label: 'Text Primary', hex: '#F5F3FF', desc: 'High contrast text', bg: 'bg-[#F5F3FF]', text: 'text-black' },
            { label: 'Text Secondary', hex: '#A49BB5', desc: 'Soft secondary text', bg: 'bg-[#A49BB5]', text: 'text-black' },
          ].map((token) => (
            <div
              key={token.label}
              className="p-3 rounded-xl border border-ah-border/60 bg-ah-surface/60 flex flex-col justify-between h-28 hover:border-ah-magenta/35 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ah-text-primary font-display">
                  {token.label}
                </span>
                <span
                  className={cn(
                    'w-5 h-5 rounded-md border border-white/20 shadow-sm shrink-0',
                    token.bg
                  )}
                />
              </div>
              <div>
                <span className="text-xs font-mono text-ah-lavender block">{token.hex}</span>
                <span className="text-[10px] text-ah-text-muted font-sans">{token.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Reusable Gradient Presets */}
        <div className="pt-2">
          <span className="text-xs font-mono text-ah-text-muted block mb-2 uppercase">
            REUSABLE GRADIENT SYSTEM (CSS VARIABLES)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl border border-ah-border/60 bg-ah-surface/60 space-y-2">
              <div className="h-10 rounded-lg bg-gradient-to-r from-ah-violet via-ah-bright-violet to-ah-magenta shadow-sm" />
              <span className="text-xs font-display font-semibold text-ah-text-primary block">
                Primary Gradient
              </span>
              <span className="text-[10px] font-mono text-ah-text-muted block">
                Violet → Magenta
              </span>
            </div>

            <div className="p-3 rounded-xl border border-ah-border/60 bg-ah-surface/60 space-y-2">
              <div className="h-10 rounded-lg bg-gradient-to-tr from-ah-purpleDeep via-ah-violet/30 to-ah-magenta/25 border border-white/5" />
              <span className="text-xs font-display font-semibold text-ah-text-primary block">
                Ambient Background
              </span>
              <span className="text-[10px] font-mono text-ah-text-muted block">
                Deep Purple → Violet → Magenta
              </span>
            </div>

            <div className="p-3 rounded-xl border border-ah-border/60 bg-ah-surface/60 space-y-2">
              <div className="h-10 rounded-lg flex items-center justify-center bg-radial-violet border border-white/5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-ah-bright-violet to-ah-magenta blur-[2px]" />
              </div>
              <span className="text-xs font-display font-semibold text-ah-text-primary block">
                Radial Energy
              </span>
              <span className="text-[10px] font-mono text-ah-text-muted block">
                Bright Violet Center → Magenta Fade
              </span>
            </div>

            <div className="p-3 rounded-xl border border-ah-border/60 bg-ah-surface/60 space-y-2">
              <div className="h-10 rounded-lg bg-gradient-to-r from-ah-violet/20 via-ah-magenta/15 to-transparent border border-white/5" />
              <span className="text-xs font-display font-semibold text-ah-text-primary block">
                Soft Atmospheric
              </span>
              <span className="text-[10px] font-mono text-ah-text-muted block">
                Card backdrops & glows
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Typography System */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-ah-border/60">
          <Code2 className="w-4 h-4 text-ah-violet" />
          <h2 className="text-lg font-display font-semibold text-ah-text-primary">
            Typography Hierarchy
          </h2>
        </div>

        <Card variant="default" className="p-6 space-y-4">
          <div>
            <span className="text-[10px] font-mono text-ah-text-muted">DISPLAY (SPACE GROTESK)</span>
            <div className="text-2xl sm:text-3xl font-display font-bold text-gradient-violet">
              No identity. No pressure. Just curiosity.
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono text-ah-text-muted">HEADING LEVEL 2</span>
            <h2 className="text-xl font-display font-semibold text-ah-text-primary">
              Anonymous Social Discovery Experience
            </h2>
          </div>
          <div>
            <span className="text-[10px] font-mono text-ah-text-muted">BODY TEXT (PLUS JAKARTA SANS)</span>
            <p className="text-sm text-ah-text-secondary leading-relaxed font-sans max-w-2xl">
              AFTERHOURS removes the vanity metrics, profile posturing, and identity anxiety of traditional social media. Users interact through ephemeral, context-isolated identities designed for uninhibited discovery.
            </p>
          </div>
          <div>
            <span className="text-[10px] font-mono text-ah-text-muted">MONOSPACE IDENTIFIERS (SPACE MONO)</span>
            <div className="text-xs font-mono text-ah-lavender">
              HASH_ID: #4092-NX • FREQUENCY: 88.4 MHz • SESSION: ZERO_TRACE
            </div>
          </div>
        </Card>
      </section>

      {/* 3. Button Component Matrix */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-ah-border/60">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-ah-violet" />
            <h2 className="text-lg font-display font-semibold text-ah-text-primary">
              Button Components
            </h2>
          </div>
          <Button
            variant="outline"
            size="xs"
            onClick={() => setIsButtonLoading(!isButtonLoading)}
          >
            Toggle Loading: {isButtonLoading ? 'ON' : 'OFF'}
          </Button>
        </div>

        {/* Variants */}
        <div className="space-y-3">
          <span className="text-xs font-mono text-ah-text-muted">VARIANTS</span>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" isLoading={isButtonLoading} leftIcon={<Sparkles className="w-4 h-4" />}>
              Primary (Violet → Magenta)
            </Button>
            <Button variant="secondary" isLoading={isButtonLoading}>
              Secondary (Magenta Hover)
            </Button>
            <Button variant="outline" isLoading={isButtonLoading} leftIcon={<Lock className="w-3.5 h-3.5" />}>
              Outline Glowing
            </Button>
            <Button variant="ghost" isLoading={isButtonLoading}>
              Ghost Minimal
            </Button>
            <Button variant="danger" isLoading={isButtonLoading}>
              Danger Warning
            </Button>
            <Button variant="pill" isLoading={isButtonLoading}>
              #Capsule Pill
            </Button>
          </div>
        </div>

        {/* Sizes */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-mono text-ah-text-muted">SIZES</span>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xs" variant="primary">Size XS</Button>
            <Button size="sm" variant="primary">Size SM</Button>
            <Button size="md" variant="primary">Size MD (Default)</Button>
            <Button size="lg" variant="primary">Size LG</Button>
            <Button size="icon" variant="secondary" aria-label="Action icon">
              <Sparkles className="w-4 h-4 text-ah-lavender" />
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Input & Form Components */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-ah-border/60">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-ah-violet" />
            <h2 className="text-lg font-display font-semibold text-ah-text-primary">
              Input Components & Fields
            </h2>
          </div>
          <Button
            variant="outline"
            size="xs"
            onClick={() => setHasInputError(!hasInputError)}
          >
            Toggle Error State: {hasInputError ? 'ON' : 'OFF'}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Anonymous Alias"
            placeholder="e.g. Velvet Phantom"
            leftIcon={<Lock className="w-4 h-4" />}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            helperText="Alias is ephemeral and generated on-the-fly"
            error={hasInputError ? 'This alias frequency is already occupied' : undefined}
          />

          <Input
            label="Search Signals"
            placeholder="Search whispers, tags, topics..."
            leftIcon={<Search className="w-4 h-4" />}
            rightIcon={<kbd className="text-[10px] font-mono bg-ah-surface-hover px-1 rounded">ESC</kbd>}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Frequency Channel"
            value={selectedValue}
            onChange={setSelectedValue}
            options={selectOptions}
            helperText="Channels govern who can discover your signal"
          />

          <Textarea
            label="Anonymous Thought Composer"
            value={textareaValue}
            onChange={(e) => setTextareaValue(e.target.value)}
            maxLength={250}
            helperText="Whispers are encrypted and scrubbed of metadata"
          />
        </div>
      </section>

      {/* 5. Card Variants */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-ah-border/60">
          <Layers className="w-4 h-4 text-ah-violet" />
          <h2 className="text-lg font-display font-semibold text-ah-text-primary">
            Card Architectures
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Default Card */}
          <Card variant="default">
            <CardHeader>
              <CardTitle>Default Charcoal Surface</CardTitle>
              <CardDescription>Base container with subtle purple border.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ah-text-secondary leading-relaxed">
                Standard surface container designed for feeds, panels, and settings blocks.
              </p>
            </CardContent>
            <CardFooter>
              <span className="text-xs font-mono text-ah-text-muted">border: ah-border</span>
              <Button size="xs" variant="ghost">Inspect</Button>
            </CardFooter>
          </Card>

          {/* Glass Card */}
          <Card variant="glass">
            <CardHeader>
              <CardTitle>Glassmorphism Surface</CardTitle>
              <CardDescription>Backdrop blur with frosted translucency.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ah-text-secondary leading-relaxed">
                Translucent background letting ambient purple orbs diffuse smoothly beneath it.
              </p>
            </CardContent>
            <CardFooter>
              <span className="text-xs font-mono text-ah-text-muted">backdrop-blur-xl</span>
              <Button size="xs" variant="outline">Frosted</Button>
            </CardFooter>
          </Card>

          {/* Interactive Card */}
          <Card variant="interactive">
            <CardHeader>
              <CardTitle>Interactive Hover Card</CardTitle>
              <CardDescription>Hover lift, purple glow and tactile feedback.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ah-text-secondary leading-relaxed">
                Hover over me to observe the subtle violet lighting and cursor reaction.
              </p>
            </CardContent>
            <CardFooter>
              <span className="text-xs font-mono text-ah-lavender">active:scale-[0.99]</span>
              <Badge variant="violet" size="sm">Hover Me</Badge>
            </CardFooter>
          </Card>

          {/* Featured Card */}
          <Card variant="featured">
            <CardHeader>
              <CardTitle className="text-gradient-violet">Featured Neon Accent</CardTitle>
              <CardDescription>Glow aura with top laser gradient accent.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ah-text-secondary leading-relaxed">
                Highlights high-frequency discussions, pinned broadcasts, or system alerts.
              </p>
            </CardContent>
            <CardFooter>
              <span className="text-xs font-mono text-ah-lavender">shadow-glow-sm</span>
              <Button size="xs" variant="primary">Broadcast</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* 6. Reusable Modal Demonstration */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-ah-border/60">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-ah-violet" />
            <h2 className="text-lg font-display font-semibold text-ah-text-primary">
              Reusable Modal Dialog
            </h2>
          </div>
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            Open Reusable Modal
          </Button>
        </div>

        <Card variant="default" className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-ah-text-primary">
              Accessible Modal with Backdrop Blur
            </h4>
            <p className="text-xs text-ah-text-secondary">
              Includes smooth entrance scale/fade animation, Escape key listener, and outside click dismissal.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setIsModalOpen(true)}>
            Test Dialog
          </Button>
        </Card>

        {/* Modal instance */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Create Ephemeral Mask"
          subtitle="Generate a new anonymous context persona for this session."
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsModalOpen(false)}
                leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              >
                Generate Mask
              </Button>
            </>
          }
        >
          <div className="space-y-4 text-sm text-ah-text-secondary font-sans">
            <p>
              Your new persona will be assigned a random geometric cryptographic identifier. No past posts or history can be linked between personas.
            </p>
            <Input
              label="Mask Label (Optional)"
              placeholder="e.g. Midnight Philosopher"
              helperText="Only visible to you as a local session tag."
            />
            <div className="p-3 rounded-xl bg-ah-surface border border-ah-violet/20 flex items-center gap-3">
              <Zap className="w-5 h-5 text-ah-violet shrink-0" />
              <div className="text-xs">
                <span className="text-ah-text-primary font-medium block">
                  Zero-Knowledge Guarantee
                </span>
                <span className="text-ah-text-muted">
                  No IP addresses, cookies, or device signatures are stored.
                </span>
              </div>
            </div>
          </div>
        </Modal>
      </section>

      {/* 7. Feedback: Spinners, Skeletons & Empty States */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-ah-border/60">
          <Zap className="w-4 h-4 text-ah-violet" />
          <h2 className="text-lg font-display font-semibold text-ah-text-primary">
            Feedback, Loading & Empty States
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Spinners & Skeletons */}
          <Card variant="default" className="p-5 space-y-6">
            <div>
              <span className="text-xs font-mono text-ah-text-muted block mb-3">
                ORBITAL DUAL-RING SPINNERS
              </span>
              <div className="flex items-center gap-8 justify-around">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" label="CONNECTING" />
              </div>
            </div>

            <div>
              <span className="text-xs font-mono text-ah-text-muted block mb-3">
                SHIMMER SKELETON LOADERS
              </span>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <Skeleton variant="circular" className="w-9 h-9" />
                  <div className="space-y-1.5 flex-1">
                    <Skeleton variant="text" className="h-3 w-1/3" />
                    <Skeleton variant="text" className="h-2 w-1/2" />
                  </div>
                </div>
                <Skeleton variant="rectangular" className="h-16 w-full" />
              </div>
            </div>
          </Card>

          {/* Empty State */}
          <EmptyState
            title="No Signals in this Frequency"
            description="The stream is quiet here. Cast the first anonymous thought or explore other active rooms."
            actionLabel="Cast a Thought"
            onAction={() => alert('Empty state action triggered!')}
          />
        </div>
      </section>

      {/* 8. Badges & Status Indicators */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-ah-border/60">
          <Sparkles className="w-4 h-4 text-ah-magenta" />
          <h2 className="text-lg font-display font-semibold text-ah-text-primary">
            Badges & Status Indicators
          </h2>
        </div>

        <Card variant="default" className="p-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="live" pulse>LIVE FREQUENCY</Badge>
            <Badge variant="magenta">MAGENTA ENERGY</Badge>
            <Badge variant="violet">VIOLET VAULT</Badge>
            <Badge variant="purple">DEEP PURPLE</Badge>
            <Badge variant="surface">CHARCOAL SURFACE</Badge>
            <Badge variant="outline">SUBTLE OUTLINE</Badge>
            <Badge variant="success">ENCRYPTED</Badge>
            <Badge variant="warning">HIGH VELOCITY</Badge>
          </div>
        </Card>
      </section>

      {/* 9. Interactive Orbital Energy Core (THE AFTERHOURS CORE) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-ah-border/60">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-ah-magenta" />
            <h2 className="text-lg font-display font-semibold text-ah-text-primary">
              THE AFTERHOURS CORE (Interactive Energy Visualizer)
            </h2>
          </div>
          <Badge variant="live" pulse size="sm">
            INTERACTIVE
          </Badge>
        </div>

        <Card variant="default" className="p-6 relative overflow-hidden bg-ah-bg/60 border-ah-violet/30">
          <div className="text-center max-w-md mx-auto mb-6 space-y-1">
            <span className="text-xs font-mono text-ah-lavender uppercase tracking-widest">
              Live Core Demonstration
            </span>
            <p className="text-xs text-ah-text-secondary">
              Hover cursor over container for 3D parallax tilt and magnetic light trail. Move near or click the central black core to release a high-intensity energy resonance wave.
            </p>
          </div>

          <div className="max-w-[440px] mx-auto py-2">
            <TheAfterhoursCore />
          </div>
        </Card>
      </section>
    </div>
  );
};
