import React from 'react';
import { cn } from '@/utils/cn';
import { Logo } from './Logo';
import { PersonaSwitcher } from './PersonaSwitcher';
import { NotificationCenter } from './NotificationCenter';
import { Search, Menu, X, PlusCircle } from 'lucide-react';
import { Button } from '@/components/common/Button';

export interface NavbarProps {
  onToggleMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
  onOpenQuickSearch?: () => void;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  onLogoClick?: () => void;
  onNavigateToProfile?: () => void;
  onNavigateToSaved?: () => void;
  onNavigateToCreate?: () => void;
  onSignOut?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleMobileMenu,
  isMobileMenuOpen,
  onOpenQuickSearch,
  searchQuery = '',
  onSearchChange,
  onLogoClick,
  onNavigateToProfile,
  onNavigateToSaved,
  onNavigateToCreate,
  onSignOut,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-ah-bg/85 backdrop-blur-xl border-b border-ah-border/60 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <div className="flex items-center gap-6">
          <div onClick={onLogoClick} className="cursor-pointer" title="AFTERHOURS Home">
            <Logo size="md" />
          </div>
        </div>

        {/* Center: Search Field */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-ah-text-muted group-focus-within:text-ah-magenta transition-colors">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search discussions, topics, keywords..."
              className={cn(
                'w-full bg-ah-surface/70 text-ah-text-primary text-xs rounded-full pl-9 pr-14 py-2 transition-all duration-200',
                'border border-ah-border hover:border-ah-magenta/35',
                'placeholder:text-ah-text-muted/60',
                'focus:outline-none focus:border-ah-bright-violet focus:ring-1 focus:ring-ah-magenta/40 focus:bg-ah-surface focus:shadow-[0_0_16px_rgba(232,62,202,0.2)]'
              )}
            />
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center">
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-ah-text-muted bg-ah-bg-secondary rounded border border-ah-border/60">
                /
              </kbd>
            </div>
          </div>
        </div>

        {/* Right: New Post, Notifications, Identity Dropdown */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search on mobile */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenQuickSearch}
            className="md:hidden text-ah-text-secondary hover:text-ah-text-primary"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </Button>

          {/* Quick Create Button (Desktop) */}
          {onNavigateToCreate && (
            <Button
              variant="outline"
              size="xs"
              onClick={onNavigateToCreate}
              leftIcon={<PlusCircle className="w-3.5 h-3.5 text-ah-magenta" />}
              className="hidden sm:inline-flex border-ah-violet/30 hover:border-ah-magenta/50"
            >
              New Post
            </Button>
          )}

          {/* Notification Center */}
          <NotificationCenter />

          {/* Anonymous Identity & Profile Dropdown */}
          <PersonaSwitcher
            onNavigateToProfile={onNavigateToProfile}
            onNavigateToSaved={onNavigateToSaved}
            onSignOut={onSignOut}
          />

          {/* Mobile Menu Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleMobileMenu}
            className="lg:hidden text-ah-text-secondary hover:text-ah-text-primary"
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
};
