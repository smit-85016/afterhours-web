import React from 'react';
import { cn } from '@/utils/cn';
import {
  PlusCircle,
  X,
  Shield,
  LogOut,
} from 'lucide-react';
import { Logo } from './Logo';
import { PRIMARY_NAV_ITEMS, POPULAR_TOPICS } from './Sidebar';
import { usePosts } from '@/context/PostContext';

export interface MobileNavProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onSignOut?: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeTab,
  onSelectTab,
  isOpen,
  onClose,
  onSignOut,
}) => {
  const { setActiveTopic } = usePosts();

  const handleTopicClick = (topic: string) => {
    setActiveTopic(topic);
    onSelectTab('home');
    onClose();
  };

  return (
    <>
      {/* 1. Mobile Bottom 5-Tab Bar (Always visible on mobile & tablet) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-ah-bg/95 backdrop-blur-2xl border-t border-ah-border/70 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-glass">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isCreate = item.id === 'create';

            if (isCreate) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab('create')}
                  className="flex flex-col items-center justify-center -mt-5 cursor-pointer group select-none"
                  aria-label="Create Anonymous Post"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-ah-violet via-ah-bright-violet to-ah-magenta flex items-center justify-center text-white shadow-glow-magenta group-active:scale-95 transition-transform border-2 border-ah-bg">
                    <PlusCircle className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-sans font-medium text-ah-text-secondary mt-1">
                    Create
                  </span>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={cn(
                  'flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 cursor-pointer relative select-none',
                  isActive
                    ? 'text-ah-text-primary'
                    : 'text-ah-text-muted hover:text-ah-text-secondary active:scale-95'
                )}
              >
                <div className="relative">
                  <Icon
                    className={cn(
                      'w-5 h-5 transition-transform duration-200',
                      isActive ? 'scale-110 text-ah-magenta' : 'text-ah-text-muted'
                    )}
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-ah-magenta shadow-[0_0_8px_#E83ECA]" />
                  )}
                </div>
                <span className="text-[10px] font-sans font-medium mt-1">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 2. Mobile Drawer / Sheet (When hamburger menu opened) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
            onClick={onClose}
          />

          {/* Drawer Sheet */}
          <div className="relative w-4/5 max-w-xs h-full bg-ah-bg-secondary/95 backdrop-blur-2xl border-r border-ah-violet/30 p-5 flex flex-col justify-between z-10 animate-fade-in">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-ah-border/40">
                <Logo size="sm" />
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-ah-text-muted hover:text-ah-text-primary hover:bg-ah-surface transition-colors cursor-pointer"
                  aria-label="Close navigation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 5 Primary Destinations */}
              <div className="space-y-1">
                <span className="px-2 text-[10px] font-mono tracking-widest text-ah-text-muted uppercase">
                  DESTINATIONS
                </span>
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectTab(item.id);
                        onClose();
                      }}
                      className={cn(
                        'w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer text-left',
                        isActive
                          ? 'bg-ah-violet/20 text-ah-text-primary border border-ah-violet/40 font-semibold'
                          : 'text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={cn('w-4 h-4', isActive ? 'text-ah-magenta' : 'text-ah-text-muted')} />
                        <span>{item.label}</span>
                      </div>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-ah-magenta" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Popular Topics */}
              <div className="space-y-1 pt-2 border-t border-ah-border/40">
                <span className="px-2 text-[10px] font-mono tracking-widest text-ah-text-muted uppercase">
                  POPULAR TOPICS
                </span>
                {POPULAR_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicClick(topic)}
                    className="w-full px-3 py-1.5 rounded-lg text-xs text-ah-text-secondary hover:text-ah-text-primary hover:bg-ah-surface text-left flex items-center gap-2 cursor-pointer"
                  >
                    <span className="text-ah-violet font-mono text-xs">#</span>
                    <span>{topic}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom info & Sign Out */}
            <div className="pt-4 border-t border-ah-border/40 space-y-3">
              <div className="flex items-center gap-2 text-xs text-ah-text-muted">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero real-world identity pressure.</span>
              </div>

              {onSignOut && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSignOut();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer border border-red-500/20"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
