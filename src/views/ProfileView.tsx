import React, { useState } from 'react';
import { usePersonas, INITIAL_TOPICS } from '@/context/PersonaContext';
import { usePosts } from '@/context/PostContext';
import { useAuth } from '@/context/AuthContext';
import { DiscussionCard } from '@/components/discussion/DiscussionCard';
import { AvatarGlyph } from '@/components/persona/AvatarGlyph';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Modal } from '@/components/common/Modal';
import {
  Edit3,
  Shield,
  LogOut,
  Lock,
  Layers,
  Heart,
  MessageSquare,
  Check,
} from 'lucide-react';
import { cn } from '@/utils/cn';

const GLYPH_OPTIONS = ['prism', 'vortex', 'aperture', 'crescent', 'matrix', 'phantom'];
const COLOR_OPTIONS = ['#8B5CF6', '#A855F7', '#E83ECA', '#C4B5FD', '#06B6D4', '#10B981'];

export interface ProfileViewProps {
  onSignOut?: () => void;
  onNavigateToCreate?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  onSignOut,
  onNavigateToCreate,
}) => {
  const { user } = useAuth();
  const { activePersona, updateActiveIdentity, personas, switchPersona } = usePersonas();
  const { userPosts, savedPosts } = usePosts();

  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'settings'>('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Edit form state
  const [editName, setEditName] = useState(activePersona.name);
  const [editHandle, setEditHandle] = useState(activePersona.handle);
  const [editBio, setEditBio] = useState(activePersona.bio || '');
  const [editContext, setEditContext] = useState(activePersona.context || 'Deep Thoughts');
  const [editAvatar, setEditAvatar] = useState(activePersona.avatarId);
  const [editColor, setEditColor] = useState(activePersona.colorHue);

  const handleOpenEdit = () => {
    setEditName(activePersona.name);
    setEditHandle(activePersona.handle);
    setEditBio(activePersona.bio || '');
    setEditContext(activePersona.context || 'Deep Thoughts');
    setEditAvatar(activePersona.avatarId);
    setEditColor(activePersona.colorHue);
    setIsEditModalOpen(true);
  };

  const handleSaveIdentity = (e: React.FormEvent) => {
    e.preventDefault();
    updateActiveIdentity({
      name: editName.trim() || activePersona.name,
      handle: editHandle.trim() || activePersona.handle,
      bio: editBio.trim(),
      context: editContext,
      avatarId: editAvatar,
      colorHue: editColor,
    });
    setIsEditModalOpen(false);
  };

  const totalReactions = userPosts.reduce((acc, p) => acc + p.reactionsCount, 0);

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in pb-16">
      {/* 1. Identity Profile Card */}
      <Card variant="featured" className="p-6 relative overflow-hidden bg-ah-surface/90">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            {/* Avatar Glyph */}
            <div className="relative">
              <AvatarGlyph
                avatarId={activePersona.avatarId}
                colorHue={activePersona.colorHue}
                size="lg"
                className="w-16 h-16 rounded-2xl shadow-glow-sm"
              />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-4 ring-ah-surface" />
            </div>

            {/* Name, Handle, Topic */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-ah-text-primary">
                  {activePersona.name}
                </h1>
                <Badge variant="surface" size="sm" className="text-ah-lavender border-ah-violet/30">
                  {activePersona.context}
                </Badge>
              </div>

              <span className="text-xs font-mono text-ah-text-muted block">
                {activePersona.handle}
              </span>

              {activePersona.bio && (
                <p className="text-xs text-ah-text-secondary font-sans max-w-md pt-0.5">
                  {activePersona.bio}
                </p>
              )}
            </div>
          </div>

          {/* Edit Identity CTA */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenEdit}
            leftIcon={<Edit3 className="w-3.5 h-3.5" />}
            className="shrink-0"
          >
            Edit Identity
          </Button>
        </div>

        {/* Identity Stats Bar */}
        <div className="mt-6 pt-4 border-t border-ah-border/50 grid grid-cols-3 gap-2 text-center sm:text-left">
          <div>
            <span className="block font-display font-bold text-base sm:text-lg text-ah-text-primary">
              {userPosts.length}
            </span>
            <span className="text-[11px] text-ah-text-muted font-sans uppercase">
              Discussions
            </span>
          </div>

          <div>
            <span className="block font-display font-bold text-base sm:text-lg text-ah-magenta">
              {totalReactions}
            </span>
            <span className="text-[11px] text-ah-text-muted font-sans uppercase">
              Reactions Received
            </span>
          </div>

          <div>
            <span className="block font-display font-bold text-base sm:text-lg text-emerald-400">
              Active
            </span>
            <span className="text-[11px] text-ah-text-muted font-sans uppercase">
              Identity Status
            </span>
          </div>
        </div>
      </Card>

      {/* 2. Profile Tabs: My Posts / Saved / Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-ah-border/60 pb-1">
          <button
            type="button"
            onClick={() => setActiveTab('posts')}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer relative',
              activeTab === 'posts'
                ? 'text-ah-text-primary font-semibold'
                : 'text-ah-text-muted hover:text-ah-text-secondary'
            )}
          >
            <MessageSquare className="w-4 h-4 text-ah-violet" />
            <span>My Posts ({userPosts.length})</span>
            {activeTab === 'posts' && (
              <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-ah-violet to-ah-magenta rounded-full shadow-[0_0_8px_#E83ECA]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer relative',
              activeTab === 'saved'
                ? 'text-ah-text-primary font-semibold'
                : 'text-ah-text-muted hover:text-ah-text-secondary'
            )}
          >
            <Heart className="w-4 h-4 text-ah-magenta" />
            <span>Saved ({savedPosts.length})</span>
            {activeTab === 'saved' && (
              <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-ah-violet to-ah-magenta rounded-full shadow-[0_0_8px_#E83ECA]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer relative',
              activeTab === 'settings'
                ? 'text-ah-text-primary font-semibold'
                : 'text-ah-text-muted hover:text-ah-text-secondary'
            )}
          >
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Settings & Privacy</span>
            {activeTab === 'settings' && (
              <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-ah-violet to-ah-magenta rounded-full shadow-[0_0_8px_#E83ECA]" />
            )}
          </button>
        </div>

        {/* TAB 1: My Posts */}
        {activeTab === 'posts' && (
          <div className="space-y-4 animate-fade-in">
            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <DiscussionCard key={post.id} post={post} />
              ))
            ) : (
              <Card variant="default" className="p-8 text-center space-y-3 border-ah-border/60">
                <p className="text-sm text-ah-text-secondary">
                  You haven't posted any anonymous discussions yet.
                </p>
                {onNavigateToCreate && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={onNavigateToCreate}
                    className="mx-auto shadow-glow-sm"
                  >
                    Post Your First Discussion
                  </Button>
                )}
              </Card>
            )}
          </div>
        )}

        {/* TAB 2: Saved Posts */}
        {activeTab === 'saved' && (
          <div className="space-y-4 animate-fade-in">
            {savedPosts.length > 0 ? (
              savedPosts.map((post) => (
                <DiscussionCard key={post.id} post={post} />
              ))
            ) : (
              <Card variant="default" className="p-8 text-center space-y-2 border-ah-border/60">
                <p className="text-sm text-ah-text-secondary">
                  No saved discussions. Bookmark posts from your feed to view them here.
                </p>
              </Card>
            )}
          </div>
        )}

        {/* TAB 3: Settings & Privacy */}
        {activeTab === 'settings' && (
          <div className="space-y-4 animate-fade-in">
            {/* Privacy Principles Card */}
            <Card variant="default" className="p-5 space-y-3 border-ah-border/60">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <h3 className="font-display font-semibold text-sm text-ah-text-primary">
                  Anonymous Privacy Guarantees
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-ah-text-secondary font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>Your real name, profile photo, and contact details are never shown to other users.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>No public follower counts or vanity metrics. All discussions compete on merit.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>Your account email is kept strictly separate from your public anonymous identity.</span>
                </li>
              </ul>
            </Card>

            {/* Account Settings */}
            <Card variant="default" className="p-5 space-y-3 border-ah-border/60">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-ah-violet" />
                <h3 className="font-display font-semibold text-sm text-ah-text-primary">
                  Account Information
                </h3>
              </div>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-ah-text-muted">Account Email</span>
                <span className="font-mono text-ah-text-primary">{user?.email || 'member@afterhours.network'}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-ah-text-muted">Password Security</span>
                <span className="text-emerald-400 font-mono">Protected</span>
              </div>
            </Card>

            {/* Optional: Switch Identity (only when multiple identities exist) */}
            {personas.length > 1 && (
              <Card variant="default" className="p-5 space-y-3 border-ah-border/60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-ah-magenta" />
                    <h3 className="font-display font-semibold text-sm text-ah-text-primary">
                      Switch Anonymous Identity
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-ah-text-muted">
                    {personas.length} identities available
                  </span>
                </div>
                <p className="text-xs text-ah-text-secondary leading-relaxed">
                  You can project as a different anonymous persona for specific topics.
                </p>
                <div className="space-y-2 pt-1">
                  {personas.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => switchPersona(p.id)}
                      className={cn(
                        'flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer',
                        p.id === activePersona.id
                          ? 'bg-ah-violet/15 border-ah-magenta/50 text-ah-text-primary shadow-subtle-surface'
                          : 'bg-ah-surface hover:bg-ah-surface-hover border-ah-border/50 text-ah-text-secondary'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <AvatarGlyph avatarId={p.avatarId} colorHue={p.colorHue} size="xs" className="w-6 h-6 rounded-full" />
                        <div>
                          <span className="font-semibold text-xs text-ah-text-primary block">{p.name}</span>
                          <span className="text-[10px] font-mono text-ah-text-muted">{p.handle}</span>
                        </div>
                      </div>
                      {p.id === activePersona.id && (
                        <span className="text-xs text-ah-magenta font-mono font-medium">Active</span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Sign Out Card */}
            <div className="pt-2">
              <Button
                variant="outline"
                size="md"
                onClick={onSignOut}
                leftIcon={<LogOut className="w-4 h-4 text-red-400" />}
                className="w-full justify-center text-red-400 hover:text-red-300 hover:border-red-500/40"
              >
                Sign Out of AFTERHOURS
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* 3. Edit Identity Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Anonymous Identity"
        subtitle="Customize how you appear in discussions and comments."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveIdentity}>
              Save Identity
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveIdentity} className="space-y-4">
          {/* Avatar Glyph Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider block">
              Choose Avatar Glyph & Color
            </label>
            <div className="flex items-center gap-2">
              {GLYPH_OPTIONS.map((glyph) => (
                <button
                  key={glyph}
                  type="button"
                  onClick={() => setEditAvatar(glyph)}
                  className={cn(
                    'p-2 rounded-xl border transition-all cursor-pointer',
                    editAvatar === glyph
                      ? 'bg-ah-violet/25 border-ah-magenta ring-2 ring-ah-magenta/30'
                      : 'bg-ah-surface border-ah-border/60 hover:border-ah-border'
                  )}
                >
                  <AvatarGlyph avatarId={glyph} colorHue={editColor} size="xs" className="w-5 h-5 rounded-full" />
                </button>
              ))}
            </div>

            {/* Colors */}
            <div className="flex items-center gap-2 pt-1">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setEditColor(color)}
                  className={cn(
                    'w-6 h-6 rounded-full transition-transform cursor-pointer',
                    editColor === color ? 'scale-110 ring-2 ring-white shadow-glow-sm' : 'opacity-70 hover:opacity-100'
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Display Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider block">
              Display Name
            </label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              maxLength={30}
              className="w-full bg-ah-surface text-ah-text-primary text-xs rounded-xl px-3.5 py-2.5 border border-ah-border focus:border-ah-bright-violet focus:outline-none"
            />
          </div>

          {/* Anonymous Handle */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider block">
              Handle
            </label>
            <input
              type="text"
              value={editHandle}
              onChange={(e) => setEditHandle(e.target.value)}
              maxLength={24}
              className="w-full bg-ah-surface text-ah-text-primary text-xs font-mono rounded-xl px-3.5 py-2.5 border border-ah-border focus:border-ah-bright-violet focus:outline-none"
            />
          </div>

          {/* Primary Topic */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider block">
              Primary Topic / Context
            </label>
            <select
              value={editContext}
              onChange={(e) => setEditContext(e.target.value)}
              className="w-full bg-ah-surface text-ah-text-primary text-xs rounded-xl px-3.5 py-2.5 border border-ah-border focus:border-ah-bright-violet focus:outline-none"
            >
              {INITIAL_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          {/* Bio */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider block">
              Short Bio (Optional)
            </label>
            <textarea
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              maxLength={140}
              rows={2}
              placeholder="A few words about your interests..."
              className="w-full bg-ah-surface text-ah-text-primary text-xs rounded-xl p-3 border border-ah-border focus:border-ah-bright-violet focus:outline-none resize-none"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
