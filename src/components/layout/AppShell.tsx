import React, { useState } from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { Sidebar } from '@/components/navigation/Sidebar';
import { MobileNav } from '@/components/navigation/MobileNav';

export interface AppShellProps {
  children: React.ReactNode;
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  onLogoClick?: () => void;
  onSignOut?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  activeTab,
  onSelectTab,
  searchQuery = '',
  onSearchChange,
  onLogoClick,
  onSignOut,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ah-bg text-ah-text-primary flex flex-col relative selection:bg-ah-violet/30 selection:text-ah-lavender bg-ambient-grid">
      {/* Ambient Lighting Backgrounds */}
      <div className="fixed top-0 left-1/3 -translate-x-1/2 w-[900px] h-[350px] bg-ah-violet/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="fixed top-12 right-1/4 w-[650px] h-[300px] bg-ah-magenta/8 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed -bottom-32 -right-32 w-[600px] h-[600px] bg-ah-purpleDeep/20 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Top Application Header */}
      <Navbar
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onOpenQuickSearch={() => setIsMobileMenuOpen(true)}
        onLogoClick={onLogoClick}
        onNavigateToProfile={() => onSelectTab('profile')}
        onNavigateToSaved={() => onSelectTab('saved')}
        onNavigateToCreate={() => onSelectTab('create')}
        onSignOut={onSignOut}
      />

      {/* Main Container Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex">
        {/* Desktop Sidebar Navigation */}
        <Sidebar activeTab={activeTab} onSelectTab={onSelectTab} />

        {/* Main Dynamic View Area */}
        <main className="flex-1 min-w-0 py-6 lg:pl-6 pb-24 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Navigation (Bottom Bar + Sheet) */}
      <MobileNav
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onSignOut={onSignOut}
      />
    </div>
  );
};
