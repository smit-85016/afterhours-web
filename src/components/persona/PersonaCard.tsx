import React from 'react';
import { cn } from '@/utils/cn';
import { Persona } from '@/types';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { AvatarGlyph } from './AvatarGlyph';
import { Check, Edit3, Trash2, Sparkles, MessageCircle, Shield } from 'lucide-react';

export interface PersonaCardProps {
  persona: Persona;
  onActivate?: (id: string) => void;
  onEdit?: (persona: Persona) => void;
  onDelete?: (id: string) => void;
  canDelete?: boolean;
}

export const PersonaCard: React.FC<PersonaCardProps> = ({
  persona,
  onActivate,
  onEdit,
  onDelete,
  canDelete = false,
}) => {
  return (
    <Card
      variant={persona.isActive ? 'featured' : 'default'}
      className={cn(
        'p-5 sm:p-6 transition-all duration-300 relative group flex flex-col justify-between',
        persona.isActive
          ? 'border-ah-magenta/60 shadow-[0_0_20px_-2px_rgba(232,62,202,0.25)]'
          : 'hover:border-ah-magenta/35 hover:bg-ah-surface-hover/70'
      )}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5">
            <AvatarGlyph
              avatarId={persona.avatarId}
              colorHue={persona.colorHue}
              size="md"
              showHalo={persona.isActive}
            />

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-semibold text-base text-ah-text-primary tracking-tight">
                  {persona.name}
                </h3>
                {persona.isActive && (
                  <Badge variant="live" size="sm" pulse>
                    ACTIVE IDENTITY
                  </Badge>
                )}
              </div>
              <span className="font-mono text-xs text-ah-lavender font-medium">
                {persona.handle}
              </span>
            </div>
          </div>

          <Badge variant="surface" size="sm">
            {persona.context}
          </Badge>
        </div>

        {/* Bio */}
        {persona.bio ? (
          <p className="text-xs text-ah-text-secondary leading-relaxed font-sans line-clamp-3 mb-4 italic bg-ah-surface/60 p-3 rounded-xl border border-ah-border/40">
            "{persona.bio}"
          </p>
        ) : (
          <p className="text-xs text-ah-text-muted/60 leading-relaxed font-sans mb-4 italic">
            No bio provided for this anonymous identity.
          </p>
        )}

        {/* Identity Metrics */}
        <div className="flex items-center gap-4 text-xs font-mono text-ah-text-muted pb-4 border-b border-ah-border/40">
          <span className="flex items-center gap-1.5 text-ah-lavender">
            <Sparkles className="w-3.5 h-3.5 text-ah-violet" />
            {(persona.reactionsCount ?? persona.sparksCount) ?? 0} Reactions
          </span>
          <span className="flex items-center gap-1.5 text-ah-text-secondary">
            <MessageCircle className="w-3.5 h-3.5 text-ah-text-muted" />
            {(persona.postsCount ?? persona.whispersCount) ?? 0} Posts
          </span>
          <span className="text-[11px] ml-auto text-ah-text-muted/70">
            {persona.createdAt ?? 'Created recently'}
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-4 gap-2">
        <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
          <Shield className="w-3 h-3" />
          <span>ANONYMOUS</span>
        </div>

        <div className="flex items-center gap-2">
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(persona)}
              className="p-1.5 rounded-lg text-ah-text-muted hover:text-ah-text-primary hover:bg-ah-surface transition-colors cursor-pointer"
              title="Edit Persona"
              aria-label="Edit persona"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}

          {canDelete && onDelete && !persona.isActive && (
            <button
              type="button"
              onClick={() => onDelete(persona.id)}
              className="p-1.5 rounded-lg text-ah-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              title="Delete Persona"
              aria-label="Delete persona"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {persona.isActive ? (
            <span className="px-3 py-1 rounded-xl text-xs font-mono font-medium text-ah-lavender bg-gradient-to-r from-ah-violet/20 to-ah-magenta/20 border border-ah-magenta/40 flex items-center gap-1.5 shadow-[0_0_12px_rgba(232,62,202,0.18)]">
              <Check className="w-3.5 h-3.5 text-ah-magenta" />
              Active in Feed
            </span>
          ) : (
            onActivate && (
              <button
                type="button"
                onClick={() => onActivate(persona.id)}
                className="px-3 py-1 rounded-xl text-xs font-mono font-medium text-ah-text-secondary hover:text-white bg-ah-surface-hover hover:bg-ah-violet/20 hover:border-ah-magenta/40 border border-ah-border/60 transition-all cursor-pointer"
              >
                Switch to Mask
              </button>
            )
          )}
        </div>
      </div>
    </Card>
  );
};
