import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { NotificationItem } from '@/types';
import { Bell, MessageSquare, Radio, Sparkles, CheckCheck } from 'lucide-react';

const SAMPLE_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Anonymous Reply',
    preview: 'Someone commented on your post: "I completely agree with this perspective..."',
    timeAgo: '4m ago',
    read: false,
    type: 'whisper',
    personaName: 'Phantom-81',
  },
  {
    id: 'notif-2',
    title: 'Discussion Reaction',
    preview: 'Your anonymous question received 42 reactions.',
    timeAgo: '22m ago',
    read: false,
    type: 'reaction',
  },
  {
    id: 'notif-3',
    title: 'Trending in Deep Thoughts',
    preview: 'A discussion in your favorite topic is gaining high community interest.',
    timeAgo: '1h ago',
    read: true,
    type: 'reaction',
  },
];

export const NotificationCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(SAMPLE_NOTIFICATIONS);
  const containerRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'whisper':
        return <MessageSquare className="w-3.5 h-3.5 text-ah-violet" />;
      case 'circle':
        return <Radio className="w-3.5 h-3.5 text-emerald-400" />;
      case 'reaction':
        return <Sparkles className="w-3.5 h-3.5 text-ah-lavender" />;
      default:
        return <Bell className="w-3.5 h-3.5 text-ah-violet" />;
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Bell Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'relative p-2.5 rounded-xl text-ah-text-secondary hover:text-ah-text-primary bg-ah-surface/80 hover:bg-ah-surface-hover border border-ah-border hover:border-ah-magenta/40 transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ah-violet',
          isOpen && 'border-ah-magenta text-ah-lavender shadow-[0_0_16px_rgba(232,62,202,0.25)] bg-ah-surface-hover'
        )}
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ah-magenta opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-ah-magenta" />
          </span>
        )}
      </button>

      {/* Popover */}
      {isOpen && (
        <div className="absolute right-0 top-[calc(100%+8px)] w-80 sm:w-96 bg-ah-bg-secondary/95 backdrop-blur-2xl border border-ah-violet/30 rounded-2xl p-4 shadow-glass z-50 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-ah-border/40">
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold text-sm text-ah-text-primary">
                Notifications
              </span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-ah-violet/20 text-ah-lavender border border-ah-violet/30">
                  {unreadCount} new
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs text-ah-text-muted hover:text-ah-lavender transition-colors flex items-center gap-1 font-sans cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                Mark read
              </button>
            )}
          </div>

          {/* List */}
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {notifications.length === 0 ? (
              <div className="py-8 text-center text-xs text-ah-text-muted font-sans">
                No active signals right now.
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    'p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex gap-3',
                    item.read
                      ? 'bg-ah-surface/40 border-transparent hover:bg-ah-surface-hover/60 text-ah-text-secondary'
                      : 'bg-ah-violet/10 border-ah-violet/30 text-ah-text-primary hover:bg-ah-violet/15'
                  )}
                >
                  <div className="mt-0.5 p-1.5 rounded-lg bg-ah-surface border border-ah-border/60 shrink-0 h-fit">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-medium text-ah-text-primary font-display truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono text-ah-text-muted shrink-0 ml-2">
                        {item.timeAgo}
                      </span>
                    </div>
                    <p className="text-[11px] text-ah-text-secondary line-clamp-2 leading-relaxed">
                      {item.preview}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer note */}
          <div className="pt-2.5 mt-2.5 border-t border-ah-border/40 text-center">
            <span className="text-[10px] font-mono text-ah-text-muted">
              ALL SIGNALS ENCRYPTED & EXPIRING IN 24H
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
