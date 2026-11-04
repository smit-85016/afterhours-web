import React, { useState } from 'react';
import { usePosts } from '@/context/PostContext';
import { DiscussionCard } from '@/components/discussion/DiscussionCard';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import {
  Compass,
  Cpu,
  Brain,
  Heart,
  Briefcase,
  Flame,
  MessageSquareText,
  Film,
  Search,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/utils/cn';

interface TopicMeta {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  color: string;
}

const EXPLORE_TOPICS: TopicMeta[] = [
  {
    name: 'Technology',
    icon: Cpu,
    description: 'AI, coding, digital privacy, and future tech.',
    color: 'text-cyan-400',
  },
  {
    name: 'Deep Thoughts',
    icon: Brain,
    description: 'Consciousness, existential questions, and midnight reflections.',
    color: 'text-ah-violet',
  },
  {
    name: 'Relationships',
    icon: Heart,
    description: 'Love, dating truths, silent heartaches, and human bonds.',
    color: 'text-rose-400',
  },
  {
    name: 'Career',
    icon: Briefcase,
    description: 'Burnout, corporate reality, ambition, and work-life balance.',
    color: 'text-amber-400',
  },
  {
    name: 'Unpopular Opinions',
    icon: Flame,
    description: 'Unfiltered, contrarian perspectives daylight keeps hidden.',
    color: 'text-orange-400',
  },
  {
    name: 'Late Night Thoughts',
    icon: MessageSquareText,
    description: 'Raw thoughts whispered between 2 AM and sunrise.',
    color: 'text-ah-magenta',
  },
  {
    name: 'Entertainment',
    icon: Film,
    description: 'Cinema, music, books, gaming, and internet culture.',
    color: 'text-pink-400',
  },
  {
    name: 'Philosophy',
    icon: Compass,
    description: 'Ethics, paradoxes, logic, and the search for meaning.',
    color: 'text-purple-400',
  },
];

export const ExploreView: React.FC = () => {
  const { posts } = usePosts();
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Count discussions per topic
  const getTopicCount = (topicName: string) => {
    return posts.filter((p) => p.topic === topicName).length;
  };

  // Filtered discussions
  const filteredPosts = posts.filter((post) => {
    if (selectedTopic && post.topic !== selectedTopic) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        post.content.toLowerCase().includes(q) ||
        post.topic.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8 max-w-4xl animate-fade-in pb-12">
      {/* 1. Explore Header & Search */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="violet" size="sm">
              DISCOVERY
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-ah-text-primary tracking-tight">
            Explore Topics & Discussions
          </h1>
          <p className="text-sm text-ah-text-secondary leading-relaxed max-w-2xl font-sans">
            Browse authentic anonymous conversations categorized by topic, or search for perspectives that interest you.
          </p>
        </div>

        {/* Explore Search Field */}
        <div className="relative max-w-lg">
          <Search className="w-4 h-4 text-ah-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics, keywords, or discussions..."
            className="w-full bg-ah-surface/80 text-ah-text-primary text-xs rounded-xl pl-10 pr-4 py-2.5 border border-ah-border/60 hover:border-ah-magenta/35 focus:border-ah-bright-violet focus:outline-none placeholder:text-ah-text-muted/60 transition-all shadow-subtle-surface"
          />
        </div>
      </div>

      {/* 2. Topics Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-display font-semibold text-ah-text-primary uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-ah-magenta" />
            <span>Popular Topics</span>
          </h2>
          {selectedTopic && (
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="text-xs text-ah-lavender hover:underline cursor-pointer"
            >
              Clear topic filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EXPLORE_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const count = getTopicCount(topic.name);
            const isSelected = selectedTopic === topic.name;

            return (
              <Card
                key={topic.name}
                variant={isSelected ? 'featured' : 'default'}
                onClick={() => setSelectedTopic(isSelected ? null : topic.name)}
                className={cn(
                  'p-4 cursor-pointer transition-all duration-200 select-none flex flex-col justify-between h-32 group',
                  isSelected
                    ? 'border-ah-magenta/60 shadow-[0_0_16px_rgba(232,62,202,0.2)] bg-ah-surface-hover'
                    : 'hover:border-ah-violet/40 hover:bg-ah-surface-hover/60'
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="p-2 rounded-xl bg-ah-bg-secondary/70 border border-ah-border/30">
                    <Icon className={cn('w-4 h-4', topic.color)} />
                  </div>
                  <span className="text-[10px] font-mono text-ah-text-muted bg-ah-bg-secondary/60 px-2 py-0.5 rounded-full border border-ah-border/30">
                    {count} {count === 1 ? 'post' : 'posts'}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-sm text-ah-text-primary group-hover:text-ah-lavender transition-colors mb-0.5">
                    {topic.name}
                  </h3>
                  <p className="text-[11px] text-ah-text-secondary leading-tight line-clamp-1 font-sans">
                    {topic.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 3. Filtered Discussions Stream */}
      <div className="space-y-4 pt-4 border-t border-ah-border/40">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-ah-text-primary">
            {selectedTopic ? `${selectedTopic} Discussions` : 'Trending Across Topics'}
          </h2>
          <span className="text-xs font-mono text-ah-text-muted">
            {filteredPosts.length} results
          </span>
        </div>

        <div className="space-y-4">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <DiscussionCard key={post.id} post={post} />
            ))
          ) : (
            <Card variant="default" className="p-8 text-center space-y-2 border-ah-border/60">
              <p className="text-sm text-ah-text-secondary">
                No discussions found for your search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic(null);
                  setSearchQuery('');
                }}
                className="text-xs text-ah-lavender hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
