import React, { useState } from 'react';
import { usePersonas } from '@/context/PersonaContext';
import { PersonaCard } from '@/components/persona/PersonaCard';
import { PersonaForm } from '@/components/persona/PersonaForm';
import { Modal } from '@/components/common/Modal';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Persona, PersonaFormData } from '@/types';
import { Plus, Shield, Ghost, Sparkles, CheckCircle2 } from 'lucide-react';

export const PersonaManagementView: React.FC = () => {
  const { personas, activePersona, switchPersona, createPersona, updatePersona, deletePersona } = usePersonas();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingPersona, setEditingPersona] = useState<Persona | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreate = (data: PersonaFormData) => {
    const created = createPersona({
      name: data.name,
      handle: data.handle,
      bio: data.bio,
      context: data.context,
      avatarId: data.avatarId,
      colorHue: data.colorHue,
    });
    setIsCreateModalOpen(false);
    showNotification(`Persona ${created.handle} initialized and set as active.`);
  };

  const handleUpdate = (data: PersonaFormData) => {
    if (!editingPersona) return;
    updatePersona(editingPersona.id, {
      name: data.name,
      handle: data.handle,
      bio: data.bio,
      context: data.context,
      avatarId: data.avatarId,
      colorHue: data.colorHue,
    });
    setEditingPersona(null);
    showNotification(`Persona ${data.handle} updated successfully.`);
  };

  const handleActivate = (id: string) => {
    switchPersona(id);
    const persona = personas.find((p) => p.id === id);
    if (persona) {
      showNotification(`Switched active mask to ${persona.handle}. Feed now projects as this persona.`);
    }
  };

  const handleDelete = (id: string) => {
    const persona = personas.find((p) => p.id === id);
    if (window.confirm(`Are you sure you want to dissolve ${persona?.handle || 'this persona'}? Past whispers will remain anonymous.`)) {
      deletePersona(id);
      showNotification(`Persona dissolved.`);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl pb-16 animate-fade-in">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-ah-bg-secondary/95 border border-ah-magenta/40 text-ah-text-primary text-xs font-mono shadow-[0_0_20px_rgba(232,62,202,0.2)] flex items-center gap-2.5 animate-fade-in backdrop-blur-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ah-border/60">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="violet" size="sm">
              IDENTITY ARCHITECTURE
            </Badge>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              <span>ZERO CROSS-SPACE LINKAGE</span>
            </span>
          </div>

          <h1 className="text-3xl font-display font-bold text-ah-text-primary tracking-tight">
            Anonymous Persona Vault
          </h1>
          <p className="text-sm text-ah-text-secondary leading-relaxed font-sans max-w-2xl">
            One unified account, multiple context-isolated masks. Public participants can never determine that different personas originate from the same owner.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsCreateModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
          className="shadow-glow-sm shrink-0"
        >
          Forge Another Mask
        </Button>
      </div>

      {/* Active Persona Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-ah-surface via-ah-bg-secondary to-ah-surface border border-ah-magenta/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-subtle-surface">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-ah-violet/20 to-ah-magenta/20 text-ah-magenta shrink-0 border border-ah-magenta/20">
            <Ghost className="w-5 h-5 text-ah-magenta" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-ah-text-muted uppercase">Currently Projecting As:</span>
              <span className="font-display font-semibold text-sm text-ah-text-primary">
                {activePersona.name}
              </span>
              <span className="font-mono text-xs text-ah-lavender font-medium">
                {activePersona.handle}
              </span>
            </div>
            <p className="text-xs text-ah-text-secondary mt-0.5 font-sans">
              Active Context: <strong className="text-ah-text-primary font-medium">{activePersona.context}</strong>. All new whispers and echoes will be signed by this mask.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-ah-text-muted shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>ACTIVE SESSION</span>
        </div>
      </div>

      {/* Persona Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-lg text-ah-text-primary flex items-center gap-2">
            <span>Your Active Masks</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-ah-surface text-ah-text-secondary border border-ah-border/60">
              {personas.length} Initialized
            </span>
          </h2>
          <span className="text-xs font-mono text-ah-text-muted hidden sm:inline">
            CLICK ANY MASK TO SWITCH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {personas.map((persona) => (
            <PersonaCard
              key={persona.id}
              persona={persona}
              onActivate={handleActivate}
              onEdit={(p) => setEditingPersona(p)}
              onDelete={handleDelete}
              canDelete={personas.length > 1}
            />
          ))}

          {/* Create New Persona Placeholder Card */}
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="p-6 rounded-2xl border-2 border-dashed border-ah-border/60 hover:border-ah-violet/50 bg-ah-surface/20 hover:bg-ah-surface/60 transition-all duration-200 flex flex-col items-center justify-center text-center gap-3 min-h-[220px] cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-ah-surface-hover group-hover:bg-ah-violet/20 border border-ah-border group-hover:border-ah-violet/40 text-ah-text-muted group-hover:text-ah-lavender flex items-center justify-center transition-all shadow-sm">
              <Plus className="w-6 h-6 transition-transform group-hover:scale-110" />
            </div>
            <div>
              <span className="font-display font-semibold text-sm text-ah-text-primary block group-hover:text-ah-lavender transition-colors">
                Forge Another Persona
              </span>
              <span className="text-xs text-ah-text-muted font-sans mt-0.5 block max-w-xs">
                Create a distinct mask for a different topic or late-night room.
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Context-Isolation Architecture Explainer Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-ah-surface via-ah-bg-secondary to-ah-surface border border-ah-border/80 space-y-3">
        <div className="flex items-center gap-2 text-ah-lavender text-xs font-mono">
          <Sparkles className="w-4 h-4 text-ah-violet" />
          <span className="font-semibold uppercase tracking-wider">ZERO-CROSS-POLLINATION GUARANTEE</span>
        </div>
        <p className="text-xs text-ah-text-secondary leading-relaxed font-sans max-w-3xl">
          On AFTERHOURS, each persona maintains its own cryptographic session keys. When you reply as <strong className="text-ah-lavender font-mono">@CuriousMind</strong> in Philosophy, it is computationally impossible for participants to link your comments to thoughts published by <strong className="text-ah-lavender font-mono">@MidnightSoul</strong> or <strong className="text-ah-lavender font-mono">@SilentThoughts</strong>.
        </p>
      </div>

      {/* 1. Modal: Forge New Persona */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Forge New Anonymous Mask"
        subtitle="Create an independent persona for a specific conversation frequency."
        maxWidth="xl"
      >
        <PersonaForm
          onSubmit={handleCreate}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      {/* 2. Modal: Edit Persona */}
      <Modal
        isOpen={!!editingPersona}
        onClose={() => setEditingPersona(null)}
        title={`Edit ${editingPersona?.name || 'Persona'}`}
        subtitle={`Adjust handle, bio, or geometric avatar for ${editingPersona?.handle}.`}
        maxWidth="xl"
      >
        {editingPersona && (
          <PersonaForm
            initialPersona={editingPersona}
            onSubmit={handleUpdate}
            onCancel={() => setEditingPersona(null)}
            isEditing
          />
        )}
      </Modal>
    </div>
  );
};
