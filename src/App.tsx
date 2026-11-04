import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppShell } from '@/components/layout/AppShell';
import { HomeView } from '@/views/HomeView';
import { ExploreView } from '@/views/ExploreView';
import { CreatePostView } from '@/views/CreatePostView';
import { SavedView } from '@/views/SavedView';
import { ProfileView } from '@/views/ProfileView';
import { LandingPageView } from '@/views/LandingPageView';
import { AuthView } from '@/views/AuthView';
import { OnboardingView } from '@/views/OnboardingView';
import { Spinner } from '@/components/feedback/Spinner';
import { Logo } from '@/components/navigation/Logo';
import { HourglassCursor } from '@/components/common/HourglassCursor';
import { PrimaryNavTab, AuthScreen } from '@/types';

export const App: React.FC = () => {
  const { isAuthenticated, isOnboarded, isLoading, signOut } = useAuth();

  const [viewMode, setViewMode] = useState<'landing' | 'app' | 'auth' | 'onboarding'>('landing');
  const [authInitialScreen, setAuthInitialScreen] = useState<AuthScreen>('signup');
  const [activeTab, setActiveTab] = useState<PrimaryNavTab>('home');
  const [requestedDestination, setRequestedDestination] = useState<PrimaryNavTab>('home');
  const [searchQuery, setSearchQuery] = useState('');

  // Protect internal routes from unauthenticated access
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated && (viewMode === 'app' || viewMode === 'onboarding')) {
        // Redirect to authentication and preserve requested destination
        setAuthInitialScreen('login');
        setViewMode('auth');
      }
    }
  }, [isAuthenticated, isLoading, viewMode]);

  // Handle Enter AFTERHOURS CTA
  const handleEnterApp = (targetTab: string = 'home') => {
    const normalized = (targetTab === 'discover' ? 'home' : targetTab === 'personas' ? 'profile' : targetTab) as PrimaryNavTab;
    setRequestedDestination(normalized || 'home');

    if (!isAuthenticated) {
      // Logged out -> open authentication on Sign Up tab
      setAuthInitialScreen('signup');
      setViewMode('auth');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!isOnboarded) {
      // Authenticated but onboarding incomplete -> resume onboarding
      setViewMode('onboarding');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Authenticated and onboarded -> go directly to requested tab
    setActiveTab(normalized || 'home');
    setViewMode('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Sign In CTA from Landing Navbar
  const handleOpenSignIn = () => {
    if (isAuthenticated) {
      if (isOnboarded) {
        setViewMode('app');
        setActiveTab('home');
      } else {
        setViewMode('onboarding');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setAuthInitialScreen('login');
    setViewMode('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Tab Switch inside App Shell
  const handleSelectTab = (tabId: string) => {
    if (tabId === 'landing') {
      setViewMode('landing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tabId === 'auth') {
      if (!isAuthenticated) {
        setAuthInitialScreen('login');
        setViewMode('auth');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const normalized = (tabId === 'discover' ? 'home' : tabId === 'personas' ? 'profile' : tabId) as PrimaryNavTab;
      setActiveTab(normalized || 'home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle Auth Success from AuthView
  const handleAuthSuccess = (userIsOnboarded: boolean) => {
    if (userIsOnboarded) {
      // Existing user: direct to Home Feed or requested tab without repeating onboarding
      setActiveTab(requestedDestination || 'home');
      setViewMode('app');
    } else {
      // New user: guide through onboarding
      setViewMode('onboarding');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Onboarding Completion
  const handleOnboardingComplete = () => {
    setActiveTab('home');
    setViewMode('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Sign Out
  const handleSignOut = async () => {
    await signOut();
    setRequestedDestination('home');
    setViewMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Loading Screen while restoring session
  if (isLoading) {
    return (
      <div className="min-h-screen bg-ah-bg flex flex-col items-center justify-center p-4 bg-ambient-grid">
        <HourglassCursor />
        <Logo size="lg" />
        <div className="mt-6 flex items-center gap-2.5 text-xs font-mono text-ah-lavender">
          <Spinner size="sm" />
          <span>Verifying authentication session...</span>
        </div>
      </div>
    );
  }

  // Active view router within Protected App Shell
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            onNavigateToProfile={() => setActiveTab('profile')}
            onNavigateToExplore={() => setActiveTab('explore')}
            searchQuery={searchQuery}
          />
        );
      case 'explore':
        return <ExploreView />;
      case 'create':
        return (
          <CreatePostView
            onPostSuccess={() => setActiveTab('home')}
            onCancel={() => setActiveTab('home')}
          />
        );
      case 'saved':
        return (
          <SavedView
            onNavigateToHome={() => setActiveTab('home')}
            onNavigateToExplore={() => setActiveTab('explore')}
          />
        );
      case 'profile':
        return (
          <ProfileView
            onSignOut={handleSignOut}
            onNavigateToCreate={() => setActiveTab('create')}
          />
        );
      default:
        return (
          <HomeView
            onNavigateToProfile={() => setActiveTab('profile')}
            onNavigateToExplore={() => setActiveTab('explore')}
            searchQuery={searchQuery}
          />
        );
    }
  };

  return (
    <>
      <HourglassCursor />
      {viewMode === 'landing' && (
        <LandingPageView
          onEnterApp={handleEnterApp}
          onOpenAuth={handleOpenSignIn}
        />
      )}

      {viewMode === 'auth' && (
        <AuthView
          initialScreen={authInitialScreen}
          onAuthSuccess={handleAuthSuccess}
          onBackToHome={() => {
            setViewMode('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {viewMode === 'onboarding' && (
        <OnboardingView
          onComplete={handleOnboardingComplete}
          onExit={handleOnboardingComplete}
        />
      )}

      {viewMode === 'app' && (
        <AppShell
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onLogoClick={() => {
            setViewMode('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSignOut={handleSignOut}
        >
          {renderActiveView()}
        </AppShell>
      )}
    </>
  );
};

export default App;
