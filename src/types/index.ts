import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'pill';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon';

export interface Persona {
  id: string;
  name: string;
  handle: string; // e.g. @CuriousMind
  bio?: string;
  context: string; // e.g. "Deep Thoughts", "Technology"
  avatarId: string; // abstract geometric avatar identifier
  colorHue: string; // violet/magenta accent flavor
  isActive?: boolean;
  postsCount?: number;
  reactionsCount?: number;
  whispersCount?: number; // legacy alias
  sparksCount?: number;   // legacy alias
  createdAt?: string;
}

export type PrimaryNavTab = 'home' | 'explore' | 'create' | 'saved' | 'profile';

export interface PostComment {
  id: string;
  authorName: string;
  authorHandle: string;
  authorAvatarId?: string;
  authorColorHue?: string;
  content: string;
  timeAgo: string;
}

export interface Post {
  id: string;
  authorName: string;
  authorHandle: string;
  authorAvatarId?: string;
  authorColorHue?: string;
  timeAgo: string;
  topic: string;
  content: string;
  reactionsCount: number;
  hasReacted?: boolean;
  commentsCount: number;
  comments: PostComment[];
  isSaved?: boolean;
}

export type OnboardingTopic =
  | 'Technology'
  | 'Deep Thoughts'
  | 'Relationships'
  | 'Career'
  | 'Unpopular Opinions'
  | 'Life'
  | 'Entertainment'
  | 'Philosophy'
  | 'Late Night Thoughts';

export interface PersonaFormData {
  name: string;
  handle: string;
  bio: string;
  context: string;
  avatarId: string;
  colorHue: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  preview: string;
  timeAgo: string;
  read: boolean;
  type: 'whisper' | 'reaction' | 'circle' | 'system';
  personaName?: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  active?: boolean;
}

// Authentication Interfaces (Ready for Supabase integration)
export type AuthScreen = 'login' | 'signup' | 'forgot-password' | 'reset-password' | 'verify-email';

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface ResetPasswordFormData {
  token?: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyEmailFormData {
  email: string;
  code: string;
}
