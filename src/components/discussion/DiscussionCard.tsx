import React, { useState } from 'react';
import { Post } from '@/types';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { AvatarGlyph } from '@/components/persona/AvatarGlyph';
import { usePosts } from '@/context/PostContext';
import { usePersonas } from '@/context/PersonaContext';
import {
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Send,
  Check,
} from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DiscussionCardProps {
  post: Post;
  className?: string;
}

export const DiscussionCard: React.FC<DiscussionCardProps> = ({ post, className }) => {
  const { toggleReaction, toggleSavePost, addComment } = usePosts();
  const { activePersona } = usePersonas();

  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <Card
      variant="default"
      className={cn(
        'transition-all duration-200 border-ah-border/60 hover:border-ah-border bg-ah-surface/85',
        className
      )}
    >
      {/* Header: Author & Topic */}
      <CardHeader className="pb-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AvatarGlyph
              avatarId={post.authorAvatarId || 'prism'}
              colorHue={post.authorColorHue || '#8B5CF6'}
              size="xs"
              className="w-7 h-7 rounded-full shrink-0"
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-ah-text-primary font-display">
                  {post.authorName}
                </span>
                <span className="text-[10px] font-mono text-ah-text-muted">
                  {post.authorHandle}
                </span>
              </div>
              <span className="text-[10px] text-ah-text-muted font-sans">
                {post.timeAgo}
              </span>
            </div>
          </div>

          <Badge variant="surface" size="sm" className="text-ah-lavender border-ah-violet/20">
            {post.topic}
          </Badge>
        </div>
      </CardHeader>

      {/* Content */}
      <CardContent className="py-1">
        <p className="text-sm text-ah-text-primary/95 leading-relaxed font-sans font-normal whitespace-pre-line">
          {post.content}
        </p>
      </CardContent>

      {/* Footer: Reactions, Comments, Save, Share */}
      <CardFooter className="pt-3 border-t border-ah-border/40 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3 text-xs font-sans">
          {/* Reaction Button */}
          <button
            type="button"
            onClick={() => toggleReaction(post.id)}
            className={cn(
              'flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-all cursor-pointer group',
              post.hasReacted
                ? 'text-ah-magenta bg-ah-magenta/15 border border-ah-magenta/40 shadow-[0_0_12px_rgba(232,62,202,0.22)]'
                : 'text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface-hover'
            )}
            aria-label="React to discussion"
          >
            <Heart
              className={cn(
                'w-3.5 h-3.5 transition-transform group-hover:scale-110',
                post.hasReacted ? 'fill-ah-magenta text-ah-magenta' : 'text-ah-text-muted'
              )}
            />
            <span className="font-mono text-xs">{post.reactionsCount}</span>
            <span className="hidden sm:inline text-xs text-ah-text-muted">
              {post.reactionsCount === 1 ? 'Reaction' : 'Reactions'}
            </span>
          </button>

          {/* Comments Toggle Button */}
          <button
            type="button"
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
            className={cn(
              'flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-all cursor-pointer text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface-hover',
              isCommentsOpen && 'text-ah-lavender bg-ah-surface-hover'
            )}
            aria-label="View comments"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="font-mono text-xs">{post.commentsCount}</span>
            <span className="hidden sm:inline text-xs text-ah-text-muted">
              {post.commentsCount === 1 ? 'Comment' : 'Comments'}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          {/* Bookmark / Save Post */}
          <button
            type="button"
            onClick={() => toggleSavePost(post.id)}
            className={cn(
              'p-2 rounded-lg transition-colors cursor-pointer',
              post.isSaved
                ? 'text-ah-bright-violet bg-ah-bright-violet/15'
                : 'text-ah-text-muted hover:text-ah-text-primary hover:bg-ah-surface-hover'
            )}
            title={post.isSaved ? 'Remove from Saved' : 'Save post'}
            aria-label={post.isSaved ? 'Remove from Saved' : 'Save post'}
          >
            <Bookmark className={cn('w-4 h-4', post.isSaved && 'fill-ah-bright-violet')} />
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            className="p-2 rounded-lg text-ah-text-muted hover:text-ah-text-primary hover:bg-ah-surface-hover transition-colors cursor-pointer"
            title="Share discussion link"
            aria-label="Share discussion link"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </CardFooter>

      {/* Expandable Comments Section */}
      {isCommentsOpen && (
        <div className="pt-3 pb-2 px-4 sm:px-6 border-t border-ah-border/40 bg-ah-bg-secondary/40 space-y-3 rounded-b-2xl animate-fade-in">
          {/* Existing comments list */}
          {post.comments && post.comments.length > 0 ? (
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-2.5 rounded-xl bg-ah-surface/60 border border-ah-border/30 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <AvatarGlyph
                        avatarId={comment.authorAvatarId || 'prism'}
                        colorHue={comment.authorColorHue || '#8B5CF6'}
                        size="xs"
                        className="w-4 h-4 rounded-full"
                      />
                      <span className="font-semibold text-ah-text-primary">
                        {comment.authorName}
                      </span>
                      <span className="text-[10px] font-mono text-ah-text-muted">
                        {comment.authorHandle}
                      </span>
                    </div>
                    <span className="text-[10px] text-ah-text-muted">{comment.timeAgo}</span>
                  </div>
                  <p className="text-ah-text-secondary pl-5 leading-relaxed">
                    {comment.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-ah-text-muted italic py-1">
              No comments yet. Start the conversation anonymously.
            </p>
          )}

          {/* New Comment Input Form */}
          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={`Reply as ${activePersona.handle}...`}
              maxLength={300}
              className="flex-1 bg-ah-surface text-ah-text-primary text-xs rounded-xl px-3.5 py-2 border border-ah-border/60 focus:border-ah-bright-violet focus:outline-none placeholder:text-ah-text-muted/60"
            />
            <Button
              type="submit"
              variant="primary"
              size="xs"
              disabled={!commentText.trim()}
              className="px-3"
            >
              <Send className="w-3 h-3" />
            </Button>
          </form>
        </div>
      )}
    </Card>
  );
};
