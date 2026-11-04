import React from 'react';
import { usePosts } from '@/context/PostContext';
import { DiscussionCard } from '@/components/discussion/DiscussionCard';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Bookmark, Compass } from 'lucide-react';

export interface SavedViewProps {
  onNavigateToHome?: () => void;
  onNavigateToExplore?: () => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  onNavigateToHome,
  onNavigateToExplore,
}) => {
  const { savedPosts } = usePosts();

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ah-border/60">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="surface" size="sm" className="text-ah-lavender border-ah-violet/30">
              BOOKMARKS
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-ah-text-primary tracking-tight">
            Saved Posts
          </h1>
          <p className="text-sm text-ah-text-secondary leading-relaxed font-sans">
            Discussions and perspectives you have bookmarked to revisit.
          </p>
        </div>

        <span className="text-xs font-mono text-ah-text-muted shrink-0">
          {savedPosts.length} {savedPosts.length === 1 ? 'saved post' : 'saved posts'}
        </span>
      </div>

      {/* Posts List or Clean Empty State */}
      <div className="space-y-4">
        {savedPosts.length > 0 ? (
          savedPosts.map((post) => (
            <DiscussionCard key={post.id} post={post} />
          ))
        ) : (
          <Card variant="default" className="p-10 text-center space-y-4 border-ah-border/60">
            <div className="w-12 h-12 rounded-2xl bg-ah-violet/10 border border-ah-violet/25 flex items-center justify-center text-ah-lavender mx-auto shadow-subtle-surface">
              <Bookmark className="w-6 h-6 text-ah-violet" />
            </div>

            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-base font-semibold text-ah-text-primary font-display">
                No saved posts yet
              </h3>
              <p className="text-xs text-ah-text-secondary leading-relaxed font-sans">
                Whenever you find an interesting conversation or perspective in your feed, tap the bookmark icon to save it here for later.
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              {onNavigateToHome && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={onNavigateToHome}
                  className="px-5 shadow-glow-sm"
                >
                  Explore Home Feed
                </Button>
              )}
              {onNavigateToExplore && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onNavigateToExplore}
                  leftIcon={<Compass className="w-3.5 h-3.5" />}
                >
                  Browse Topics
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
