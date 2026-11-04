import React from 'react';
import { cn } from '@/utils/cn';
import {
  Home,
  Compass,
  PlusCircle,
  Bookmark,
  User,
  Shield,
  PenSquare,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { usePosts } from '@/context/PostContext';

export interface NavDestination {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const PRIMARY_NAV_ITEMS: NavDestination[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'create', label: 'Create', icon: PlusCircle },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export const POPULAR_TOPICS = [
  'Deep Thoughts',
  'Technology',
  'Relationships',
  'Career',
  'Unpopular Opinions',
];

export interface SidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onSelectTab, className }) => {
  const { setActiveTopic } = usePosts();

  const handleTopicClick = (topic: string) => {
    setActiveTopic(topic);
    onSelectTab('home');
  };

  return (
    <aside
      className={cn(
        'w-64 shrink-0 hidden lg:flex flex-col justify-between py-6 pr-4 pl-2 h-[calc(100vh-4rem)] sticky top-16 select-none',
        className
      )}
    >
      <div className="space-y-6">
        {/* 1. Primary 5 Destinations */}
        <div>
          <span className="px-3 text-[10px] font-mono tracking-widest text-ah-text-muted uppercase">
            NAVIGATION
          </span>
          <nav className="mt-2 space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={cn(
                    'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer group text-left outline-none focus-visible:ring-2 focus-visible:ring-ah-violet',
                    isActive
                      ? 'bg-gradient-to-r from-ah-violet/15 to-ah-magenta/10 text-ah-text-primary border border-ah-violet/40 shadow-[0_0_15px_rgba(232,62,202,0.12)] font-semibold'
                      : 'text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface-hover/80 hover:border-ah-border/50 border border-transparent'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        'w-4 h-4 transition-colors',
                        isActive
                          ? 'text-ah-magenta'
                          : 'text-ah-text-muted group-hover:text-ah-lavender'
                      )}
                    />
                    <span className="font-sans">{item.label}</span>
                  </div>

                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-ah-magenta shadow-[0_0_8px_#E83ECA]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 2. Quick Create Post CTA */}
        <div className="px-1">
          <Button
            variant="primary"
            size="md"
            onClick={() => onSelectTab('create')}
            leftIcon={<PenSquare className="w-4 h-4" />}
            className="w-full justify-center shadow-glow-sm"
          >
            Post Anonymously
          </Button>
        </div>

        {/* 3. Topics Shortcuts */}
        <div className="pt-2">
          <span className="px-3 text-[10px] font-mono tracking-widest text-ah-text-muted uppercase">
            POPULAR TOPICS
          </span>
          <div className="mt-2 space-y-0.5">
            {POPULAR_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => handleTopicClick(topic)}
                className="w-full px-3 py-1.5 rounded-xl text-xs text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface/60 transition-colors text-left flex items-center gap-2 cursor-pointer group"
              >
                <span className="text-ah-violet font-mono text-xs group-hover:text-ah-magenta transition-colors">#</span>
                <span className="truncate">{topic}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Privacy Footer Capsule */}
      <div className="p-3.5 rounded-2xl bg-ah-surface/70 border border-ah-border/50 text-xs text-ah-text-secondary space-y-1">
        <div className="flex items-center gap-1.5 text-ah-text-primary font-semibold text-[11px] font-display">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Anonymous Social Platform</span>
        </div>
        <p className="text-[11px] text-ah-text-muted leading-tight font-sans">
          No real names, no phone numbers displayed, no follower counts.
        </p>
      </div>
    </aside>
  );
};
