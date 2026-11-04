import React, { useState } from 'react';
import { Input } from '@/components/common/Input';
import { Textarea } from '@/components/common/Textarea';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { AvatarGlyph, AVATAR_OPTIONS, COLOR_HUES } from './AvatarGlyph';
import { PersonaCard } from './PersonaCard';
import { Persona, PersonaFormData } from '@/types';
import { INITIAL_TOPICS } from '@/context/PersonaContext';
import { Shuffle, Sparkles, Check } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface PersonaFormProps {
  initialPersona?: Persona;
  onSubmit: (data: PersonaFormData) => void;
  onCancel?: () => void;
  isEditing?: boolean;
}

export const PersonaForm: React.FC<PersonaFormProps> = ({
  initialPersona,
  onSubmit,
  onCancel,
  isEditing = false,
}) => {
  const [formData, setFormData] = useState<PersonaFormData>({
    name: initialPersona?.name || 'Curious Seeker',
    handle: initialPersona?.handle || '@CuriousSeeker',
    bio: initialPersona?.bio || 'Exploring questions that conventional feeds never dare to ask.',
    context: initialPersona?.context || 'Deep Thoughts',
    avatarId: initialPersona?.avatarId || 'vortex',
    colorHue: initialPersona?.colorHue || '#8B5CF6',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof PersonaFormData, string>>>({});
  const [isLoading, setIsLoading] = useState(false);

  // Random handle generator
  const handleRandomize = () => {
    const adjs = ['Neon', 'Velvet', 'Silent', 'Cosmic', 'Obsidian', 'Quantum', 'Shadow', 'Midnight', 'Cipher'];
    const nouns = ['Soul', 'Mind', 'Thoughts', 'Drifter', 'Voyager', 'Echo', 'Seeker', 'Nomad', 'Oracle'];
    const adj = adjs[Math.floor(Math.random() * adjs.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const num = Math.floor(10 + Math.random() * 89);

    const generatedName = `${adj} ${noun}`;
    const generatedHandle = `@${adj}${noun}${Math.random() > 0.5 ? num : ''}`;

    setFormData((prev) => ({
      ...prev,
      name: generatedName,
      handle: generatedHandle,
    }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof PersonaFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Persona display name is required';
    }

    if (!formData.handle.trim()) {
      newErrors.handle = 'Username handle is required';
    } else if (!/^@[A-Za-z0-9_]{3,24}$/.test(formData.handle)) {
      newErrors.handle = 'Handle must start with @ and have 3-24 alphanumeric characters';
    }

    if (!formData.context) {
      newErrors.context = 'Please select a primary context';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSubmit(formData);
    }, 500);
  };

  // Construct temporary preview persona object
  const previewPersona: Persona = {
    id: initialPersona?.id || 'preview-temp',
    name: formData.name || 'Anonymous Persona',
    handle: formData.handle.startsWith('@') ? formData.handle : `@${formData.handle}`,
    bio: formData.bio,
    context: formData.context || 'General Stream',
    avatarId: formData.avatarId,
    colorHue: formData.colorHue,
    isActive: true,
    whispersCount: initialPersona?.whispersCount ?? 0,
    sparksCount: initialPersona?.sparksCount ?? 0,
    createdAt: initialPersona?.createdAt ?? 'Live Preview',
  };

  const contextOptions = INITIAL_TOPICS.map((topic) => ({
    value: topic,
    label: topic,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Form Column */}
      <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
        {/* Name & Handle Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Display Name"
            placeholder="e.g. Midnight Soul"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            error={errors.name}
          />

          <div className="relative">
            <Input
              label="Unique Handle"
              placeholder="@MidnightSoul"
              value={formData.handle}
              onChange={(e) => {
                let val = e.target.value.replace(/\s+/g, '');
                if (!val.startsWith('@') && val.length > 0) val = `@${val}`;
                setFormData({ ...formData, handle: val });
                if (errors.handle) setErrors({ ...errors, handle: undefined });
              }}
              error={errors.handle}
            />
            <button
              type="button"
              onClick={handleRandomize}
              className="absolute top-0 right-0 text-[11px] font-mono text-ah-lavender hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Shuffle className="w-3 h-3 text-ah-violet" />
              <span>Randomize</span>
            </button>
          </div>
        </div>

        {/* Avatar Glyph Selection */}
        <div className="space-y-2 text-left">
          <label className="text-xs font-medium text-ah-text-secondary tracking-wide uppercase font-mono">
            Choose Geometric Glyph
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {AVATAR_OPTIONS.map((avatar) => {
              const isSelected = formData.avatarId === avatar.id;
              return (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, avatarId: avatar.id })}
                  className={cn(
                    'p-2 rounded-xl flex flex-col items-center gap-1 border transition-all cursor-pointer relative',
                    isSelected
                      ? 'border-ah-violet bg-ah-violet/20 shadow-glow-sm'
                      : 'border-ah-border/60 bg-ah-surface hover:border-ah-lavender/30'
                  )}
                  title={avatar.description}
                >
                  <AvatarGlyph
                    avatarId={avatar.id}
                    colorHue={formData.colorHue}
                    size="sm"
                    showHalo={isSelected}
                  />
                  <span className="text-[10px] font-mono text-ah-text-muted truncate">
                    {avatar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Hue Selection */}
        <div className="space-y-2 text-left">
          <label className="text-xs font-medium text-ah-text-secondary tracking-wide uppercase font-mono">
            Aura Color Flare
          </label>
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {COLOR_HUES.map((hue) => {
              const isSelected = formData.colorHue === hue.hex;
              return (
                <button
                  key={hue.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, colorHue: hue.hex })}
                  className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-all cursor-pointer',
                    isSelected
                      ? 'border-white text-white shadow-glow-sm bg-ah-surface-hover'
                      : 'border-ah-border/60 text-ah-text-muted hover:text-ah-text-secondary'
                  )}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                    style={{ backgroundColor: hue.hex }}
                  />
                  <span>{hue.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Context Dropdown */}
        <Select
          label="Primary Topic / Context"
          value={formData.context}
          options={contextOptions}
          onChange={(val) => {
            setFormData({ ...formData, context: val });
            if (errors.context) setErrors({ ...errors, context: undefined });
          }}
          helperText="Defines the primary topic where this identity shares thoughts."
        />

        {/* Bio Textarea */}
        <Textarea
          label="Anonymous Bio (Optional)"
          placeholder="A few words about your thoughts or interests..."
          maxLength={140}
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          helperText="Avoid sharing personal real-world details (phone numbers, full names)."
        />

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-ah-border/40">
          {onCancel && (
            <Button type="button" variant="ghost" size="md" onClick={onCancel}>
              Cancel
            </Button>
          )}

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isLoading}
            rightIcon={isEditing ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            className="shadow-glow-sm"
          >
            {isEditing ? 'Save Identity' : 'Create Anonymous Identity'}
          </Button>
        </div>
      </form>

      {/* Right Column: Live Identity Preview */}
      <div className="lg:col-span-5 space-y-3 sticky top-24">
        <div className="flex items-center justify-between pb-1">
          <span className="text-xs font-mono text-ah-text-muted flex items-center gap-1.5 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-ah-violet" />
            <span>IDENTITY PREVIEW</span>
          </span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
            REAL-TIME
          </span>
        </div>

        <PersonaCard persona={previewPersona} />

        <div className="p-3.5 rounded-xl bg-ah-surface-glass border border-ah-violet/20 text-xs font-sans text-ah-text-secondary leading-relaxed space-y-1">
          <span className="text-ah-lavender font-mono text-[11px] block font-semibold">
            PRIVACY GUARANTEE:
          </span>
          <p>
            When you post under <span className="font-mono text-ah-lavender">{previewPersona.handle}</span>, other users see only this anonymous card. Your real identity is never attached.
          </p>
        </div>
      </div>
    </div>
  );
};
