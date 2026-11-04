import React, { useState } from 'react';
import { usePosts } from '@/context/PostContext';
import { usePersonas, INITIAL_TOPICS } from '@/context/PersonaContext';
import { Button } from '@/components/common/Button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/common/Card';
import { AvatarGlyph } from '@/components/persona/AvatarGlyph';
import { Badge } from '@/components/common/Badge';
import {
  Send,
  EyeOff,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/utils/cn';

export interface CreatePostViewProps {
  onPostSuccess: () => void;
  onCancel?: () => void;
}

export const CreatePostView: React.FC<CreatePostViewProps> = ({
  onPostSuccess,
  onCancel,
}) => {
  const { addPost } = usePosts();
  const { activePersona } = usePersonas();

  const [content, setContent] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>(activePersona.context || 'Deep Thoughts');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addPost(content.trim(), selectedTopic);
      setIsSubmitting(false);
      setNotification('Your anonymous post is live in the feed.');
      setTimeout(() => {
        onPostSuccess();
      }, 700);
    }, 350);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-fade-in pb-12">
      {/* Toast Notification */}
      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Badge variant="violet" size="sm">
            NEW DISCUSSION
          </Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-ah-text-primary tracking-tight">
          Create an Anonymous Post
        </h1>
        <p className="text-sm text-ah-text-secondary leading-relaxed font-sans">
          Share your unfiltered perspectives, ask sensitive questions, or express thoughts without real-world identity pressure.
        </p>
      </div>

      {/* Main Composer Card */}
      <Card variant="default" className="border-ah-border/80 shadow-subtle-surface">
        <form onSubmit={handleSubmit}>
          {/* Identity preview */}
          <CardHeader className="pb-3 border-b border-ah-border/40">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AvatarGlyph
                  avatarId={activePersona.avatarId}
                  colorHue={activePersona.colorHue}
                  size="sm"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ah-text-primary">
                      {activePersona.name}
                    </span>
                    <span className="text-xs font-mono text-ah-text-muted">
                      {activePersona.handle}
                    </span>
                  </div>
                  <span className="text-[11px] text-ah-lavender block">
                    Your real identity is never displayed.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ah-surface-hover text-emerald-400 text-xs font-mono border border-emerald-400/20">
                <EyeOff className="w-3.5 h-3.5" />
                <span>Mask Active</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 pt-4">
            {/* Topic selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider block">
                Select a Topic
              </label>
              <div className="flex flex-wrap gap-2">
                {INITIAL_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={cn(
                      'px-3 py-1.5 rounded-xl text-xs font-sans transition-all cursor-pointer',
                      selectedTopic === topic
                        ? 'bg-gradient-to-r from-ah-violet/25 to-ah-magenta/25 text-white border border-ah-magenta/50 font-medium shadow-[0_0_12px_rgba(232,62,202,0.2)]'
                        : 'bg-ah-surface/80 text-ah-text-secondary border border-ah-border/50 hover:text-ah-text-primary hover:border-ah-border'
                    )}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Post textarea */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-ah-text-secondary uppercase tracking-wider">
                  Your Thought or Question
                </label>
                <span className="text-[11px] font-mono text-ah-text-muted">
                  {content.length} / 500
                </span>
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What is on your mind? Be open, honest, and thoughtful..."
                rows={5}
                maxLength={500}
                className="w-full bg-ah-surface-hover/40 text-ah-text-primary text-sm rounded-xl p-3.5 border border-ah-border/70 focus:border-ah-bright-violet focus:ring-1 focus:ring-ah-magenta/30 focus:outline-none placeholder:text-ah-text-muted/60 leading-relaxed resize-none"
              />
            </div>
          </CardContent>

          <CardFooter className="pt-2 border-t border-ah-border/40 flex items-center justify-between">
            {onCancel ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onCancel}
                className="text-ah-text-muted hover:text-ah-text-primary"
              >
                Cancel
              </Button>
            ) : <div />}

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={!content.trim() || isSubmitting}
              isLoading={isSubmitting}
              rightIcon={<Send className="w-4 h-4" />}
              className="px-6 shadow-glow-sm"
            >
              Post Anonymously
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* Helpful Guidelines Card */}
      <div className="p-4 rounded-xl bg-ah-surface/50 border border-ah-border/40 text-xs text-ah-text-secondary space-y-1.5">
        <div className="flex items-center gap-1.5 text-ah-lavender font-semibold font-display">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>AFTERHOURS Community Guidelines</span>
        </div>
        <p className="leading-relaxed">
          Anonymity encourages openness, not malice. Posts that contain harassment, doxxing, hate speech, or spam are strictly removed by community moderation.
        </p>
      </div>
    </div>
  );
};
