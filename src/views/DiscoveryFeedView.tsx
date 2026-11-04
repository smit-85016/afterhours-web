import React, { useState } from 'react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/common/Button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Textarea } from '@/components/common/Textarea';
import { usePersonas } from '@/context/PersonaContext';
import { AvatarGlyph } from '@/components/persona/AvatarGlyph';
import {
  Sparkles,
  MessageCircle,
  Share2,
  Shield,
  Send,
  Zap,
  Filter,
  EyeOff,
} from 'lucide-react';

interface DiscoveryPost {
  id: string;
  authorMask: string;
  authorCode: string;
  timeAgo: string;
  contextTag: string;
  content: string;
  resonanceCount: number;
  repliesCount: number;
  hasResonated?: boolean;
}

const SAMPLE_POSTS: DiscoveryPost[] = [
  {
    id: 'post-1',
    authorMask: 'Neon Nomad',
    authorCode: '#4092-NX',
    timeAgo: '14m ago',
    contextTag: 'Late Night Thoughts',
    content:
      'Isn’t it wild how we spend all day curating personas for jobs, friends, and family, but the purest conversations happen at 2 AM with strangers who will never know your name?',
    resonanceCount: 142,
    repliesCount: 28,
  },
  {
    id: 'post-2',
    authorMask: 'Velvet Seeker',
    authorCode: '#8124-VS',
    timeAgo: '38m ago',
    contextTag: 'Existential Frequency',
    content:
      'What is an opinion you hold strongly, but would never say out loud in your professional circle because of social conformity?',
    resonanceCount: 89,
    repliesCount: 45,
  },
  {
    id: 'post-3',
    authorMask: 'Cipher Echo',
    authorCode: '#1903-CP',
    timeAgo: '1h ago',
    contextTag: 'Midnight Confession',
    content:
      'I deleted my main social media accounts 6 months ago. The craving for social validation never fully disappeared, but it transformed into an appetite for authentic, unfiltered ideas.',
    resonanceCount: 231,
    repliesCount: 64,
  },
];

export const DiscoveryFeedView: React.FC = () => {
  const { activePersona } = usePersonas();
  const [posts, setPosts] = useState<DiscoveryPost[]>(SAMPLE_POSTS);
  const [draftThought, setDraftThought] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filters = ['All Frequencies', 'Late Night', 'Existential', 'Confessions'];

  const handleResonate = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const hasResonated = !post.hasResonated;
          return {
            ...post,
            hasResonated,
            resonanceCount: hasResonated ? post.resonanceCount + 1 : post.resonanceCount - 1,
          };
        }
        return post;
      })
    );
  };

  const handlePostThought = () => {
    if (!draftThought.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const newPost: DiscoveryPost = {
        id: `post-${Date.now()}`,
        authorMask: activePersona.name,
        authorCode: activePersona.handle,
        timeAgo: 'Just now',
        contextTag: activePersona.context || 'Live Whisper',
        content: draftThought,
        resonanceCount: 1,
        repliesCount: 0,
        hasResonated: true,
      };
      setPosts([newPost, ...posts]);
      setDraftThought('');
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Brand Hero Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-ah-surface via-ah-bg-secondary to-ah-surface p-6 sm:p-8 border border-ah-border/80 shadow-subtle-surface overflow-hidden">
        {/* Violet & Magenta ambient glow corner flare */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-tr from-ah-violet/15 to-ah-magenta/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl">
          <Badge variant="live" size="sm" pulse className="mb-3">
            ANONYMOUS DISCOVERY REALM
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-ah-text-primary mb-2">
            No identity. No pressure.{' '}
            <span className="text-gradient-violet-magenta">Just curiosity.</span>
          </h1>
          <p className="text-sm text-ah-text-secondary leading-relaxed font-sans mb-4">
            Enter the late-night stream. Express unfiltered perspectives, connect through context-isolated identities, and explore authentic conversations.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-ah-text-muted">
            <div className="flex items-center gap-1.5 text-ah-lavender">
              <EyeOff className="w-3.5 h-3.5 text-ah-bright-violet" />
              <span>Full Masking</span>
            </div>
            <div className="flex items-center gap-1.5 text-ah-lavender">
              <Shield className="w-3.5 h-3.5 text-ah-bright-violet" />
              <span>Zero Tracing</span>
            </div>
            <div className="flex items-center gap-1.5 text-ah-lavender">
              <Zap className="w-3.5 h-3.5 text-ah-magenta" />
              <span>Ephemeral Frequencies</span>
            </div>
          </div>
        </div>
      </div>

      {/* Anonymous Thought Composer Card */}
      <Card variant="default" className="border-ah-border/80">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AvatarGlyph
                avatarId={activePersona.avatarId}
                colorHue={activePersona.colorHue}
                size="xs"
                className="w-6 h-6 rounded-md"
              />
              <span className="text-xs font-mono text-ah-text-secondary">
                POSTING AS <span className="text-ah-lavender font-semibold">{activePersona.handle}</span> ({activePersona.name})
              </span>
            </div>
            <Badge variant="surface" size="sm">
              {activePersona.context}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Textarea
            value={draftThought}
            onChange={(e) => setDraftThought(e.target.value)}
            placeholder="Cast an anonymous thought into the night stream..."
            maxLength={300}
            className="min-h-[85px] border-ah-border/60 focus:bg-ah-surface-hover/50"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-[11px] font-mono text-ah-text-muted hidden sm:inline">
              ENCRYPTED ON TRANSMIT • AUTO-EXPIRES IN 24H
            </span>
            <Button
              variant="primary"
              size="sm"
              disabled={!draftThought.trim()}
              isLoading={isSubmitting}
              onClick={handlePostThought}
              rightIcon={<Send className="w-3.5 h-3.5" />}
              className="ml-auto"
            >
              Whisper Anonymously
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Frequency Filter Pills */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 scrollbar-none">
        <div className="flex items-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer whitespace-nowrap',
                activeFilter === filter
                  ? 'bg-gradient-to-r from-ah-violet/25 to-ah-magenta/20 text-white border border-ah-magenta/50 shadow-[0_0_12px_rgba(232,62,202,0.25)]'
                  : 'bg-ah-surface/60 text-ah-text-secondary border border-ah-border/40 hover:text-ah-text-primary hover:border-ah-magenta/30'
              )}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-ah-text-muted font-mono shrink-0">
          <Filter className="w-3.5 h-3.5" />
          <span>FILTERED FEED</span>
        </div>
      </div>

      {/* Posts Stream */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} variant="default" className="hover:border-ah-magenta/35 transition-all duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-ah-purpleDeep to-ah-bright-violet/80 border border-ah-lavender/20 flex items-center justify-center text-white text-xs font-mono font-bold shadow-sm">
                    {post.authorMask.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-ah-text-primary font-display">
                        {post.authorMask}
                      </span>
                      <span className="text-[10px] font-mono text-ah-text-muted">
                        {post.authorCode}
                      </span>
                    </div>
                    <span className="text-[10px] text-ah-text-muted font-mono">
                      {post.timeAgo}
                    </span>
                  </div>
                </div>

                <Badge variant="surface" size="sm">
                  {post.contextTag}
                </Badge>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-ah-text-primary/90 leading-relaxed font-sans font-normal">
                {post.content}
              </p>
            </CardContent>

            <CardFooter>
              <div className="flex items-center gap-4 text-xs font-mono">
                {/* Resonance Button */}
                <button
                  type="button"
                  onClick={() => handleResonate(post.id)}
                  className={cn(
                    'flex items-center gap-1.5 py-1 px-2.5 rounded-lg transition-all cursor-pointer group',
                    post.hasResonated
                      ? 'text-ah-magenta bg-ah-magenta/15 border border-ah-magenta/40 shadow-[0_0_12px_rgba(232,62,202,0.22)]'
                      : 'text-ah-text-secondary hover:text-ah-lavender hover:bg-ah-surface-hover'
                  )}
                >
                  <Sparkles
                    className={cn(
                      'w-3.5 h-3.5 transition-transform group-hover:scale-110',
                      post.hasResonated ? 'fill-ah-magenta text-ah-magenta' : ''
                    )}
                  />
                  <span>{post.resonanceCount} Resonance</span>
                </button>

                {/* Replies Button */}
                <button
                  type="button"
                  className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface-hover transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{post.repliesCount} Echoes</span>
                </button>
              </div>

              <button
                type="button"
                className="p-1.5 rounded-lg text-ah-text-muted hover:text-ah-text-primary hover:bg-ah-surface-hover transition-colors cursor-pointer"
                aria-label="Share whisper"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
