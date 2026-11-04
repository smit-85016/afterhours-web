import React, { useState } from 'react';
import { usePosts, FeedSortTab } from '@/context/PostContext';
import { usePersonas, INITIAL_TOPICS } from '@/context/PersonaContext';
import { DiscussionCard } from '@/components/discussion/DiscussionCard';
import { Button } from '@/components/common/Button';
import { Card, CardContent } from '@/components/common/Card';
import { AvatarGlyph } from '@/components/persona/AvatarGlyph';
import {
  Sparkles,
  Flame,
  Clock,
  Send,
} from 'lucide-react';
import { cn } from '@/utils/cn';

export interface HomeViewProps {
  onNavigateToExplore?: () => void;
  onNavigateToProfile?: () => void;
  searchQuery?: string;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToProfile,
  searchQuery = '',
}) => {
  const { posts, activeTopic, setActiveTopic, feedTab, setFeedTab, addPost } = usePosts();
  const { activePersona } = usePersonas();

  const [draftContent, setDraftContent] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>(activePersona.context || 'Deep Thoughts');
  const [isComposerExpanded, setIsComposerExpanded] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftContent.trim()) return;

    setIsPosting(true);
    setTimeout(() => {
      addPost(draftContent.trim(), selectedTopic);
      setDraftContent('');
      setIsComposerExpanded(false);
      setIsPosting(false);
    }, 300);
  };

  // Filter posts based on activeTopic, feedTab, and searchQuery
  const filteredPosts = posts
    .filter((post) => {
      // Topic filter
      if (activeTopic !== 'All' && post.topic !== activeTopic) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          post.content.toLowerCase().includes(query) ||
          post.topic.toLowerCase().includes(query) ||
          post.authorName.toLowerCase().includes(query) ||
          post.authorHandle.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (feedTab === 'trending') {
        return b.reactionsCount + b.commentsCount - (a.reactionsCount + a.commentsCount);
      }
      if (feedTab === 'latest') {
        return 0; // Already prepended newest first
      }
      return 0; // For You default order
    });

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      {/* 1. Simple Welcome Heading Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-ah-surface via-ah-bg-secondary to-ah-surface p-5 sm:p-6 border border-ah-border/60 shadow-subtle-surface overflow-hidden">
        {/* Subtle Violet-Magenta Corner Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-tr from-ah-violet/10 to-ah-magenta/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-ah-text-primary">
              Welcome to <span className="text-gradient-violet-magenta">AFTERHOURS</span>
            </h1>
            <p className="text-xs sm:text-sm text-ah-text-secondary leading-relaxed font-sans max-w-xl">
              Discover real discussions, ask questions, and share honest perspectives without displaying your real-world identity.
            </p>
          </div>

          {/* Current Active Identity Pill */}
          <button
            type="button"
            onClick={onNavigateToProfile}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-ah-surface/90 border border-ah-violet/30 hover:border-ah-magenta/40 transition-colors text-left shrink-0 cursor-pointer group"
            title="View your anonymous identity in My Profile"
          >
            <AvatarGlyph
              avatarId={activePersona.avatarId}
              colorHue={activePersona.colorHue}
              size="xs"
              className="w-6 h-6 rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold text-ah-text-primary group-hover:text-ah-lavender transition-colors">
                {activePersona.name}
              </span>
              <span className="text-[10px] font-mono text-ah-text-muted">
                {activePersona.handle}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Clear Anonymous Post Composer */}
      <Card variant="default" className="border-ah-border/70 shadow-subtle-surface">
        <CardContent className="p-4 sm:p-5">
          <form onSubmit={handleCreatePost} className="space-y-3">
            <div className="flex items-start gap-3">
              <AvatarGlyph
                avatarId={activePersona.avatarId}
                colorHue={activePersona.colorHue}
                size="sm"
                className="w-8 h-8 rounded-full mt-1 shrink-0"
              />
              <div className="flex-1">
                <textarea
                  value={draftContent}
                  onChange={(e) => setDraftContent(e.target.value)}
                  onFocus={() => setIsComposerExpanded(true)}
                  placeholder="Share an anonymous thought, question, or opinion..."
                  rows={isComposerExpanded ? 3 : 2}
                  maxLength={400}
                  className="w-full bg-ah-surface-hover/50 text-ah-text-primary text-sm rounded-xl p-3 border border-ah-border/60 focus:border-ah-bright-violet focus:outline-none placeholder:text-ah-text-muted/60 resize-none transition-all"
                />
              </div>
            </div>

            {/* Expanded Options (Topic selection & Submit) */}
            {isComposerExpanded && (
              <div className="space-y-3 pt-1 border-t border-ah-border/40 animate-fade-in">
                {/* Topic selector */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  <span className="text-xs text-ah-text-muted shrink-0 font-sans">
                    Topic:
                  </span>
                  {INITIAL_TOPICS.slice(0, 6).map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={cn(
                        'px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer whitespace-nowrap',
                        selectedTopic === topic
                          ? 'bg-ah-violet/25 text-ah-lavender border border-ah-violet/50 font-medium'
                          : 'bg-ah-surface text-ah-text-muted hover:text-ah-text-primary border border-ah-border/40'
                      )}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                {/* Footer bar */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-ah-text-muted font-sans">
                    Posting as <span className="text-ah-lavender font-medium">{activePersona.handle}</span> (No real identity attached)
                  </span>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => {
                        setIsComposerExpanded(false);
                        setDraftContent('');
                      }}
                      className="text-ah-text-muted hover:text-ah-text-primary"
                    >
                      Cancel
                    </Button>

                    <Button
                      type="submit"
                      variant="primary"
                      size="xs"
                      disabled={!draftContent.trim() || isPosting}
                      isLoading={isPosting}
                      rightIcon={<Send className="w-3.5 h-3.5" />}
                      className="px-4 font-medium"
                    >
                      Post Anonymously
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {/* 3. Feed Tabs & Topic Filters Bar */}
      <div className="space-y-3">
        {/* Feed Sorting Tabs: For You / Trending / Latest */}
        <div className="flex items-center justify-between border-b border-ah-border/60 pb-1">
          <div className="flex items-center gap-1 sm:gap-2">
            {[
              { id: 'for-you' as FeedSortTab, label: 'For You', icon: Sparkles },
              { id: 'trending' as FeedSortTab, label: 'Trending', icon: Flame },
              { id: 'latest' as FeedSortTab, label: 'Latest', icon: Clock },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = feedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFeedTab(tab.id)}
                  className={cn(
                    'flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer relative',
                    isActive
                      ? 'text-ah-text-primary font-semibold'
                      : 'text-ah-text-muted hover:text-ah-text-secondary'
                  )}
                >
                  <Icon className={cn('w-3.5 h-3.5', isActive ? 'text-ah-magenta' : 'text-ah-text-muted')} />
                  <span>{tab.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-ah-violet to-ah-magenta rounded-full shadow-[0_0_8px_#E83ECA]" />
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-ah-text-muted hidden sm:inline">
            {filteredPosts.length} {filteredPosts.length === 1 ? 'discussion' : 'discussions'}
          </span>
        </div>

        {/* Topic Filters Carousel Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTopic('All')}
            className={cn(
              'px-3 py-1 rounded-full text-xs transition-all cursor-pointer whitespace-nowrap',
              activeTopic === 'All'
                ? 'bg-gradient-to-r from-ah-violet/25 to-ah-magenta/20 text-white border border-ah-magenta/50 font-medium shadow-[0_0_12px_rgba(232,62,202,0.2)]'
                : 'bg-ah-surface/60 text-ah-text-secondary border border-ah-border/40 hover:text-ah-text-primary hover:border-ah-border'
            )}
          >
            All Topics
          </button>

          {INITIAL_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
              className={cn(
                'px-3 py-1 rounded-full text-xs transition-all cursor-pointer whitespace-nowrap',
                activeTopic === topic
                  ? 'bg-gradient-to-r from-ah-violet/25 to-ah-magenta/20 text-white border border-ah-magenta/50 font-medium shadow-[0_0_12px_rgba(232,62,202,0.2)]'
                  : 'bg-ah-surface/60 text-ah-text-secondary border border-ah-border/40 hover:text-ah-text-primary hover:border-ah-border'
              )}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Discussions Feed Stream */}
      <div className="space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <DiscussionCard key={post.id} post={post} />
          ))
        ) : (
          <Card variant="default" className="p-8 text-center space-y-3 border-ah-border/60">
            <p className="text-sm text-ah-text-secondary">
              No discussions found in <strong className="text-ah-lavender">{activeTopic}</strong>.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveTopic('All')}
              className="mx-auto"
            >
              Show All Topics
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};
