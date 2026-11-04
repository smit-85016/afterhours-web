import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Persona, OnboardingTopic } from '@/types';
import { useAuth } from './AuthContext';
import { sanitizeInput } from '@/utils/crypto';

export const INITIAL_TOPICS: OnboardingTopic[] = [
  'Technology',
  'Deep Thoughts',
  'Relationships',
  'Career',
  'Unpopular Opinions',
  'Life',
  'Entertainment',
  'Philosophy',
  'Late Night Thoughts',
];

export const GUEST_PERSONA: Persona = {
  id: 'persona-guest',
  name: 'Curious Mind',
  handle: '@CuriousMind',
  bio: 'Exploring interesting discussions, honest thoughts, and fresh perspectives.',
  context: 'Deep Thoughts',
  avatarId: 'prism',
  colorHue: '#8B5CF6',
  isActive: true,
  postsCount: 0,
  reactionsCount: 0,
  whispersCount: 0,
  sparksCount: 0,
  createdAt: 'Joined recently',
};

interface PersonaContextType {
  personas: Persona[];
  activePersona: Persona;
  updateActiveIdentity: (updates: Partial<Persona>) => void;
  switchPersona: (id: string) => void;
  createPersona: (data: Omit<Persona, 'id'>) => Persona;
  updatePersona: (id: string, updates: Partial<Persona>) => void;
  deletePersona: (id: string) => void;
  userInterests: OnboardingTopic[];
  setUserInterests: (interests: OnboardingTopic[]) => void;
  toggleInterest: (topic: OnboardingTopic) => void;
}

const PersonaContext = createContext<PersonaContextType | undefined>(undefined);

export const PersonaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const currentUserId = user?.id || null;

  // Initialize personas for current user without leaking across accounts
  const loadPersonasForUser = (userId: string | null): Persona[] => {
    if (!userId) return [GUEST_PERSONA];

    try {
      const saved = localStorage.getItem(`ah_personas_${userId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}

    // Check if user has an anonymous identity from onboarding
    if (user?.anonymousIdentity) {
      return [
        {
          id: `persona-${Date.now()}`,
          name: user.anonymousIdentity.name,
          handle: user.anonymousIdentity.handle,
          bio: user.anonymousIdentity.bio || '',
          context: user.anonymousIdentity.context || 'Deep Thoughts',
          avatarId: user.anonymousIdentity.avatarId || 'prism',
          colorHue: user.anonymousIdentity.colorHue || '#8B5CF6',
          isActive: true,
          postsCount: 0,
          reactionsCount: 0,
          whispersCount: 0,
          sparksCount: 0,
          createdAt: 'Just now',
        },
      ];
    }

    return [
      {
        ...GUEST_PERSONA,
        id: `persona-${userId}`,
      },
    ];
  };

  const loadInterestsForUser = (userId: string | null): OnboardingTopic[] => {
    if (!userId) return ['Deep Thoughts', 'Philosophy', 'Late Night Thoughts'];

    try {
      const saved = localStorage.getItem(`ah_interests_${userId}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}

    if (user?.interests && user.interests.length > 0) {
      return user.interests as OnboardingTopic[];
    }

    return ['Deep Thoughts', 'Philosophy', 'Late Night Thoughts'];
  };

  const [personas, setPersonas] = useState<Persona[]>(() => loadPersonasForUser(currentUserId));
  const [userInterests, setUserInterests] = useState<OnboardingTopic[]>(() => loadInterestsForUser(currentUserId));

  // Sync state cleanly whenever authenticated user changes (prevents cross-account leaks)
  const prevUserIdRef = useRef<string | null>(currentUserId);
  useEffect(() => {
    if (prevUserIdRef.current !== currentUserId) {
      prevUserIdRef.current = currentUserId;
      setPersonas(loadPersonasForUser(currentUserId));
      setUserInterests(loadInterestsForUser(currentUserId));
    }
  }, [currentUserId, user]);

  // Persist strictly to user-scoped storage key
  useEffect(() => {
    if (currentUserId) {
      try {
        localStorage.setItem(`ah_personas_${currentUserId}`, JSON.stringify(personas));
      } catch (e) {
        console.warn('Failed to save personas:', e);
      }
    }
  }, [personas, currentUserId]);

  useEffect(() => {
    if (currentUserId) {
      try {
        localStorage.setItem(`ah_interests_${currentUserId}`, JSON.stringify(userInterests));
      } catch (e) {
        console.warn('Failed to save interests:', e);
      }
    }
  }, [userInterests, currentUserId]);

  const activePersona = personas.find((p) => p.isActive) || personas[0] || GUEST_PERSONA;

  const switchPersona = (id: string) => {
    setPersonas((prev) =>
      prev.map((p) => ({
        ...p,
        isActive: p.id === id,
      }))
    );
  };

  const createPersona = (data: Omit<Persona, 'id'>): Persona => {
    const sanitizedName = sanitizeInput(data.name, 30);
    const sanitizedHandle = sanitizeInput(data.handle.startsWith('@') ? data.handle : `@${data.handle}`, 24);
    const sanitizedBio = sanitizeInput(data.bio || '', 140);

    const newPersona: Persona = {
      ...data,
      name: sanitizedName,
      handle: sanitizedHandle,
      bio: sanitizedBio,
      id: `persona-${Date.now()}`,
      whispersCount: 0,
      sparksCount: 0,
      createdAt: 'Just now',
      isActive: true,
    };

    setPersonas((prev) => [
      newPersona,
      ...prev.map((p) => ({ ...p, isActive: false })),
    ]);

    return newPersona;
  };

  const updateActiveIdentity = (updates: Partial<Persona>) => {
    const sanitizedUpdates: Partial<Persona> = { ...updates };
    if (updates.name !== undefined) sanitizedUpdates.name = sanitizeInput(updates.name, 30);
    if (updates.handle !== undefined) {
      sanitizedUpdates.handle = sanitizeInput(
        updates.handle.startsWith('@') ? updates.handle : `@${updates.handle}`,
        24
      );
    }
    if (updates.bio !== undefined) sanitizedUpdates.bio = sanitizeInput(updates.bio, 140);

    setPersonas((prev) =>
      prev.map((p) => (p.isActive ? { ...p, ...sanitizedUpdates } : p))
    );
  };

  const updatePersona = (id: string, updates: Partial<Persona>) => {
    const sanitizedUpdates: Partial<Persona> = { ...updates };
    if (updates.name !== undefined) sanitizedUpdates.name = sanitizeInput(updates.name, 30);
    if (updates.handle !== undefined) {
      sanitizedUpdates.handle = sanitizeInput(
        updates.handle.startsWith('@') ? updates.handle : `@${updates.handle}`,
        24
      );
    }
    if (updates.bio !== undefined) sanitizedUpdates.bio = sanitizeInput(updates.bio, 140);

    setPersonas((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...sanitizedUpdates } : p))
    );
  };

  const deletePersona = (id: string) => {
    setPersonas((prev) => {
      if (prev.length <= 1) return prev; // Keep at least one
      const filtered = prev.filter((p) => p.id !== id);
      if (!filtered.some((p) => p.isActive)) {
        filtered[0].isActive = true;
      }
      return filtered;
    });
  };

  const toggleInterest = (topic: OnboardingTopic) => {
    setUserInterests((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  return (
    <PersonaContext.Provider
      value={{
        personas,
        activePersona,
        updateActiveIdentity,
        switchPersona,
        createPersona,
        updatePersona,
        deletePersona,
        userInterests,
        setUserInterests,
        toggleInterest,
      }}
    >
      {children}
    </PersonaContext.Provider>
  );
};

export const usePersonas = () => {
  const context = useContext(PersonaContext);
  if (!context) {
    throw new Error('usePersonas must be used within a PersonaProvider');
  }
  return context;
};

export const useIdentity = usePersonas;
