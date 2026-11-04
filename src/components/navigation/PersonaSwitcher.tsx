import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { usePersonas } from '@/context/PersonaContext';
import { AvatarGlyph } from '@/components/persona/AvatarGlyph';
import {
  User,
  Bookmark,
  LogOut,
  ChevronDown,
  Shield,
  Check,
} from 'lucide-react';

export interface PersonaSwitcherProps {
  onNavigateToProfile?: () => void;
  onNavigateToSaved?: () => void;
  onSignOut?: () => void;
}

export const PersonaSwitcher: React.FC<PersonaSwitcherProps> = ({
  onNavigateToProfile,
  onNavigateToSaved,
  onSignOut,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { personas, activePersona, switchPersona } = usePersonas();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      {/* Current Anonymous Identity Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full bg-ah-surface/90 border border-ah-border hover:border-ah-violet/50 transition-all duration-200 cursor-pointer shadow-subtle-surface hover:shadow-glow-sm group text-left outline-none focus-visible:ring-2 focus-visible:ring-ah-violet',
          isOpen && 'border-ah-violet shadow-glow-sm bg-ah-surface-hover'
        )}
        aria-label="User identity menu"
      >
        <div className="relative">
          <AvatarGlyph
            avatarId={activePersona.avatarId}
            colorHue={activePersona.colorHue}
            size="xs"
            className="w-6 h-6 rounded-full"
          />
          <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-ah-bg" />
        </div>

        <div className="flex flex-col pr-1 hidden sm:flex">
          <span className="text-xs font-semibold text-ah-text-primary tracking-tight group-hover:text-ah-lavender transition-colors line-clamp-1">
            {activePersona.name}
          </span>
          <span className="text-[10px] font-mono text-ah-text-muted">
            {activePersona.handle}
          </span>
        </div>

        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 text-ah-text-muted group-hover:text-ah-lavender transition-transform duration-200',
            isOpen && 'transform rotate-180 text-ah-lavender'
          )}
        />
      </button>

      {/* Simple Profile Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-[calc(100%+8px)] w-64 bg-ah-bg-secondary/95 backdrop-blur-2xl border border-ah-violet/30 rounded-2xl p-2.5 shadow-glass z-50 animate-fade-in space-y-1">
          {/* Identity Header */}
          <div className="p-2.5 rounded-xl bg-ah-surface/60 border border-ah-border/40 mb-2">
            <div className="flex items-center gap-2.5">
              <AvatarGlyph
                avatarId={activePersona.avatarId}
                colorHue={activePersona.colorHue}
                size="sm"
                className="w-8 h-8 rounded-full"
              />
              <div className="truncate">
                <span className="text-xs font-semibold text-ah-text-primary block truncate">
                  {activePersona.name}
                </span>
                <span className="text-[10px] font-mono text-ah-text-muted">
                  {activePersona.handle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-ah-border/30 text-[10px] text-emerald-400 font-mono">
              <Shield className="w-3 h-3" />
              <span>100% Anonymous Identity</span>
            </div>
          </div>

          {/* Destination 1: View Profile */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onNavigateToProfile?.();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface transition-colors cursor-pointer text-left"
          >
            <User className="w-4 h-4 text-ah-violet" />
            <span>My Profile</span>
          </button>

          {/* Destination 2: Saved Posts */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onNavigateToSaved?.();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface transition-colors cursor-pointer text-left"
          >
            <Bookmark className="w-4 h-4 text-ah-magenta" />
            <span>Saved Posts</span>
          </button>

          {/* Optional: Switch Identity (only when user has multiple identities) */}
          {personas.length > 1 && (
            <div className="pt-1 border-t border-ah-border/40">
              <span className="px-3 py-1 text-[10px] font-mono text-ah-text-muted uppercase block">
                Switch Identity
              </span>
              {personas.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    switchPersona(p.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs transition-colors cursor-pointer text-left',
                    p.id === activePersona.id
                      ? 'text-ah-magenta font-semibold bg-ah-violet/10'
                      : 'text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface'
                  )}
                >
                  <span className="truncate">{p.name}</span>
                  {p.id === activePersona.id && <Check className="w-3 h-3 text-ah-magenta" />}
                </button>
              ))}
            </div>
          )}

          {/* Sign Out */}
          {onSignOut && (
            <div className="pt-1 border-t border-ah-border/40">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onSignOut();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer text-left"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
