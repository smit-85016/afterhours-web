import React, { useState, useEffect } from 'react';
import { cn } from '@/utils/cn';
import { Logo } from '@/components/navigation/Logo';
import { Button } from '@/components/common/Button';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';

export interface LandingNavbarProps {
  onEnterApp: () => void;
  onOpenAuth?: () => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onEnterApp, onOpenAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'What is AFTERHOURS?', href: '#what-is-afterhours' },
    { label: 'Anonymous Identity', href: '#anonymous-identity' },
    { label: 'Discover', href: '#discover' },
    { label: 'Conversations', href: '#conversations' },
    { label: 'How It Works', href: '#how-it-works' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-ah-bg/85 backdrop-blur-xl border-b border-ah-border/60 py-3 shadow-glass'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="outline-none focus-visible:ring-2 focus-visible:ring-ah-violet rounded-lg">
          <Logo size="md" showTagline={false} />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-sans font-medium text-ah-text-secondary hover:text-ah-text-primary transition-colors duration-200 tracking-wide uppercase hover:text-ah-lavender"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          {onOpenAuth && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenAuth}
              className="text-xs text-ah-text-secondary hover:text-white"
            >
              Sign In
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={onEnterApp}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            className="shadow-glow-sm hover:shadow-glow-md"
          >
            Enter AFTERHOURS
          </Button>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-2">
          {onOpenAuth && (
            <Button
              variant="ghost"
              size="xs"
              onClick={onOpenAuth}
              className="text-ah-text-secondary"
            >
              Sign In
            </Button>
          )}
          <Button
            variant="primary"
            size="xs"
            onClick={onEnterApp}
          >
            Enter
          </Button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-ah-text-secondary hover:text-ah-text-primary bg-ah-surface/60 border border-ah-border/60"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-ah-bg-secondary/95 backdrop-blur-2xl border-b border-ah-border/80 px-4 py-5 space-y-3 animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-ah-text-secondary hover:text-ah-lavender py-2 border-b border-ah-border/20 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onEnterApp();
              }}
              rightIcon={<Sparkles className="w-4 h-4" />}
              className="w-full justify-center"
            >
              Enter AFTERHOURS
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
