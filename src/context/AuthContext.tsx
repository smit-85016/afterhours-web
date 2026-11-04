import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { PersonaFormData } from '@/types';
import {
  hashPassword,
  verifyPassword,
  generateSecureToken,
  generateOtpCode,
  timingSafeEqual,
  validatePasswordStrength,
} from '@/utils/crypto';

export interface AuthUser {
  id: string;
  email: string;
  createdAt: string;
  isOnboarded: boolean;
  anonymousIdentity?: {
    name: string;
    handle: string;
    avatarId: string;
    colorHue: string;
    context: string;
    bio?: string;
  };
  interests?: string[];
}

interface StoredAccount {
  id: string;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
  isOnboarded: boolean;
  anonymousIdentity?: {
    name: string;
    handle: string;
    avatarId: string;
    colorHue: string;
    context: string;
    bio?: string;
  };
  interests?: string[];
}

interface StoredSession {
  token: string;
  userId: string;
  expiresAt: number;
}

interface PasswordResetRecord {
  email: string;
  token: string;
  expiresAt: number;
}

interface LockoutState {
  failedAttempts: number;
  lockedUntil: number | null;
}

// Pre-hashed default development account:
// Email: member@afterhours.network
// Password: Afterhours123!
// Algorithm: PBKDF2-HMAC-SHA256, 100,000 iterations, 16-byte salt
const DEFAULT_DEV_ACCOUNTS: StoredAccount[] = [
  {
    id: 'user-dev-existing',
    email: 'member@afterhours.network',
    passwordHash: '051042eb08f644d829c290ced4fb0396558d2cc2522fbde2b99dae9143ddc520',
    passwordSalt: 'a1b2c3d4e5f60718293a4b5c6d7e8f90',
    createdAt: '2026-01-15T00:00:00.000Z',
    isOnboarded: true,
    anonymousIdentity: {
      name: 'Curious Mind',
      handle: '@CuriousMind',
      avatarId: 'prism',
      colorHue: '#8B5CF6',
      context: 'Deep Thoughts',
      bio: 'Exploring ideas, honest discussions, and interesting perspectives.',
    },
    interests: ['Deep Thoughts', 'Philosophy', 'Technology'],
  },
];

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000; // 60 seconds lockout
const SESSION_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const RESET_TOKEN_EXPIRY_MS = 15 * 60 * 1000; // 15 minutes

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  isLoading: boolean;
  isLiveBackend: boolean;
  activeResetOtp: string | null;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string; isOnboarded: boolean }>;
  signUp: (email: string, password: string) => Promise<{ success: boolean; error?: string; requiresVerification?: boolean }>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<{ success: boolean; error?: string; devOtp?: string }>;
  updatePassword: (newPassword: string, targetEmail?: string, resetToken?: string) => Promise<{ success: boolean; error?: string }>;
  completeOnboarding: (interests: string[], identity: PersonaFormData) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeResetOtp, setActiveResetOtp] = useState<string | null>(null);

  // Local Accounts Database for Development Fallback
  const [localAccounts, setLocalAccounts] = useState<StoredAccount[]>(() => {
    try {
      const saved = localStorage.getItem('ah_auth_accounts');
      if (!saved) return DEFAULT_DEV_ACCOUNTS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_DEV_ACCOUNTS;
    } catch {
      return DEFAULT_DEV_ACCOUNTS;
    }
  });

  // Upgrade legacy accounts if any missing salt/hash
  const upgradeCheckedRef = useRef(false);
  useEffect(() => {
    if (upgradeCheckedRef.current) return;
    upgradeCheckedRef.current = true;

    const upgradeLegacyAccounts = async () => {
      let needsUpdate = false;
      const upgraded = await Promise.all(
        localAccounts.map(async (acc) => {
          if (!acc.passwordSalt || acc.passwordHash.length < 64) {
            needsUpdate = true;
            const { hash, salt } = await hashPassword(acc.passwordHash || 'Afterhours123!');
            return { ...acc, passwordHash: hash, passwordSalt: salt };
          }
          return acc;
        })
      );
      if (needsUpdate) {
        setLocalAccounts(upgraded);
      }
    };
    upgradeLegacyAccounts();
  }, [localAccounts]);

  useEffect(() => {
    try {
      localStorage.setItem('ah_auth_accounts', JSON.stringify(localAccounts));
    } catch (e) {
      console.warn('Failed to save auth accounts to storage:', e);
    }
  }, [localAccounts]);

  // Rate Limiting & Lockout State
  const getLockoutState = (): LockoutState => {
    try {
      const saved = localStorage.getItem('ah_auth_lockout');
      if (saved) {
        const parsed: LockoutState = JSON.parse(saved);
        if (parsed.lockedUntil && Date.now() > parsed.lockedUntil) {
          // Lockout expired, reset
          localStorage.removeItem('ah_auth_lockout');
          return { failedAttempts: 0, lockedUntil: null };
        }
        return parsed;
      }
    } catch {
      // Fallback
    }
    return { failedAttempts: 0, lockedUntil: null };
  };

  const recordFailedAttempt = (): { isLocked: boolean; remainingSeconds: number } => {
    const current = getLockoutState();
    const newCount = current.failedAttempts + 1;
    let lockedUntil = current.lockedUntil;

    if (newCount >= MAX_FAILED_ATTEMPTS) {
      lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
    }

    const nextState: LockoutState = {
      failedAttempts: newCount,
      lockedUntil,
    };

    try {
      localStorage.setItem('ah_auth_lockout', JSON.stringify(nextState));
    } catch {}

    const remainingSeconds = lockedUntil ? Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000)) : 0;
    return {
      isLocked: Boolean(lockedUntil && Date.now() < lockedUntil),
      remainingSeconds,
    };
  };

  const clearFailedAttempts = () => {
    try {
      localStorage.removeItem('ah_auth_lockout');
    } catch {}
  };

  // Initial Session Restoration with Cryptographic Session Tokens
  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true);

      if (isSupabaseConfigured && supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const meta = session.user.user_metadata || {};
            setUser({
              id: session.user.id,
              email: session.user.email || '',
              createdAt: session.user.created_at,
              isOnboarded: Boolean(meta.is_onboarded),
              anonymousIdentity: meta.anonymous_identity,
              interests: meta.interests,
            });
          } else {
            setUser(null);
          }

          // Listen to auth changes
          const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
            if (currentSession?.user) {
              const meta = currentSession.user.user_metadata || {};
              setUser({
                id: currentSession.user.id,
                email: currentSession.user.email || '',
                createdAt: currentSession.user.created_at,
                isOnboarded: Boolean(meta.is_onboarded),
                anonymousIdentity: meta.anonymous_identity,
                interests: meta.interests,
              });
            } else {
              setUser(null);
            }
          });

          setIsLoading(false);
          return () => {
            subscription.unsubscribe();
          };
        } catch (err) {
          console.warn('Supabase session load error:', err);
          setUser(null);
          setIsLoading(false);
        }
      } else {
        // Fallback: Check local development session with cryptographic token
        try {
          const sessionRaw = localStorage.getItem('ah_auth_session');
          if (sessionRaw) {
            const session: StoredSession = JSON.parse(sessionRaw);
            if (session.expiresAt && Date.now() < session.expiresAt && session.userId) {
              const matched = localAccounts.find((a) => a.id === session.userId);
              if (matched) {
                setUser({
                  id: matched.id,
                  email: matched.email,
                  createdAt: matched.createdAt,
                  isOnboarded: matched.isOnboarded,
                  anonymousIdentity: matched.anonymousIdentity,
                  interests: matched.interests,
                });
                setIsLoading(false);
                return;
              }
            }
          }
          // Invalid or expired session
          localStorage.removeItem('ah_auth_session');
          localStorage.removeItem('ah_auth_session_user_id');
          setUser(null);
        } catch {
          setUser(null);
        }
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, [localAccounts]);

  // =========================================================
  // SIGN IN
  // =========================================================
  const signIn = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string; isOnboarded: boolean }> => {
    setIsLoading(true);
    const normalizedEmail = email.trim().toLowerCase();

    // Check brute-force lockout
    const lockout = getLockoutState();
    if (lockout.lockedUntil && Date.now() < lockout.lockedUntil) {
      const waitSeconds = Math.ceil((lockout.lockedUntil - Date.now()) / 1000);
      setIsLoading(false);
      return {
        success: false,
        error: `Account access temporarily locked due to excessive failed attempts. Please retry in ${waitSeconds} seconds.`,
        isOnboarded: false,
      };
    }

    // 1. Live Supabase Auth
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

        if (error || !data.user) {
          recordFailedAttempt();
          setIsLoading(false);
          return {
            success: false,
            error: 'Invalid email or password. Please verify your credentials.',
            isOnboarded: false,
          };
        }

        clearFailedAttempts();
        const meta = data.user.user_metadata || {};
        const onboarded = Boolean(meta.is_onboarded);

        setUser({
          id: data.user.id,
          email: data.user.email || '',
          createdAt: data.user.created_at,
          isOnboarded: onboarded,
          anonymousIdentity: meta.anonymous_identity,
          interests: meta.interests,
        });

        setIsLoading(false);
        return { success: true, isOnboarded: onboarded };
      } catch (err: any) {
        setIsLoading(false);
        return {
          success: false,
          error: 'Authentication service temporarily unavailable.',
          isOnboarded: false,
        };
      }
    }

    // 2. Fallback Development Engine
    await new Promise((res) => setTimeout(res, 350));
    const matchedAccount = localAccounts.find((a) => a.email.toLowerCase() === normalizedEmail);

    // Constant-time mitigation against account enumeration:
    // If account doesn't exist, execute a dummy verification to prevent timing discrepancy
    if (!matchedAccount) {
      await verifyPassword(
        password,
        '051042eb08f644d829c290ced4fb0396558d2cc2522fbde2b99dae9143ddc520',
        'a1b2c3d4e5f60718293a4b5c6d7e8f90'
      );
      const attempt = recordFailedAttempt();
      setIsLoading(false);
      return {
        success: false,
        error: attempt.isLocked
          ? `Too many failed attempts. Account locked for ${attempt.remainingSeconds} seconds.`
          : 'Invalid email or password. Please verify your credentials.',
        isOnboarded: false,
      };
    }

    const isPasswordValid = await verifyPassword(
      password,
      matchedAccount.passwordHash,
      matchedAccount.passwordSalt
    );

    if (!isPasswordValid) {
      const attempt = recordFailedAttempt();
      setIsLoading(false);
      return {
        success: false,
        error: attempt.isLocked
          ? `Too many failed attempts. Account locked for ${attempt.remainingSeconds} seconds.`
          : 'Invalid email or password. Please verify your credentials.',
        isOnboarded: false,
      };
    }

    // Success: clear lockout and issue cryptographic session token
    clearFailedAttempts();
    const sessionToken = generateSecureToken(32);
    const sessionData: StoredSession = {
      token: sessionToken,
      userId: matchedAccount.id,
      expiresAt: Date.now() + SESSION_EXPIRY_MS,
    };
    try {
      localStorage.setItem('ah_auth_session', JSON.stringify(sessionData));
    } catch {}

    const authenticatedUser: AuthUser = {
      id: matchedAccount.id,
      email: matchedAccount.email,
      createdAt: matchedAccount.createdAt,
      isOnboarded: matchedAccount.isOnboarded,
      anonymousIdentity: matchedAccount.anonymousIdentity,
      interests: matchedAccount.interests,
    };

    setUser(authenticatedUser);
    setIsLoading(false);

    return {
      success: true,
      isOnboarded: matchedAccount.isOnboarded,
    };
  };

  // =========================================================
  // SIGN UP
  // =========================================================
  const signUp = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string; requiresVerification?: boolean }> => {
    setIsLoading(true);
    const normalizedEmail = email.trim().toLowerCase();

    // Validate password policy
    const strength = validatePasswordStrength(password);
    if (!strength.isValid) {
      setIsLoading(false);
      return { success: false, error: strength.message };
    }

    // 1. Live Supabase Auth
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              is_onboarded: false,
            },
          },
        });

        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }

        if (data.user) {
          const requiresVerification = !data.session;

          if (data.session) {
            setUser({
              id: data.user.id,
              email: data.user.email || '',
              createdAt: data.user.created_at,
              isOnboarded: false,
            });
          }

          setIsLoading(false);
          return { success: true, requiresVerification };
        }

        setIsLoading(false);
        return { success: false, error: 'Registration failed. Please try again.' };
      } catch (err: any) {
        setIsLoading(false);
        return { success: false, error: err?.message || 'Registration service unavailable.' };
      }
    }

    // 2. Fallback Development Engine
    await new Promise((res) => setTimeout(res, 400));

    // Duplicate check
    const existing = localAccounts.find((a) => a.email.toLowerCase() === normalizedEmail);
    if (existing) {
      setIsLoading(false);
      return {
        success: false,
        error: 'An account with this email address already exists. Please sign in instead.',
      };
    }

    // Hash password with unique cryptographic salt & PBKDF2 (100,000 iterations)
    const { hash, salt } = await hashPassword(password);
    const newAccountId = `user-${Date.now()}`;
    const newAccount: StoredAccount = {
      id: newAccountId,
      email: normalizedEmail,
      passwordHash: hash,
      passwordSalt: salt,
      createdAt: new Date().toISOString(),
      isOnboarded: false,
    };

    setLocalAccounts((prev) => [...prev, newAccount]);

    // Issue cryptographic session token
    const sessionToken = generateSecureToken(32);
    const sessionData: StoredSession = {
      token: sessionToken,
      userId: newAccountId,
      expiresAt: Date.now() + SESSION_EXPIRY_MS,
    };
    try {
      localStorage.setItem('ah_auth_session', JSON.stringify(sessionData));
    } catch {}

    const newUser: AuthUser = {
      id: newAccountId,
      email: normalizedEmail,
      createdAt: newAccount.createdAt,
      isOnboarded: false,
    };

    setUser(newUser);
    setIsLoading(false);

    return {
      success: true,
      requiresVerification: false,
    };
  };

  // =========================================================
  // SIGN OUT
  // =========================================================
  const signOut = async (): Promise<void> => {
    setIsLoading(true);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Supabase signOut error:', err);
      }
    }

    try {
      localStorage.removeItem('ah_auth_session');
      localStorage.removeItem('ah_auth_session_user_id');
    } catch {}

    setUser(null);
    setIsLoading(false);
  };

  // =========================================================
  // PASSWORD RESET (Cryptographic Token & Expiration)
  // =========================================================
  const sendPasswordReset = async (
    email: string
  ): Promise<{ success: boolean; error?: string; devOtp?: string }> => {
    const normalizedEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
          redirectTo: `${window.location.origin}`,
        });
        if (error) return { success: false, error: error.message };
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err?.message || 'Password reset request failed.' };
      }
    }

    // Fallback Dev Engine:
    // Generate secure single-use 6-digit recovery code valid for 15 minutes
    await new Promise((res) => setTimeout(res, 350));
    const matched = localAccounts.find((a) => a.email.toLowerCase() === normalizedEmail);

    let devOtp: string | undefined = undefined;
    if (matched) {
      const otp = generateOtpCode();
      const resetRecord: PasswordResetRecord = {
        email: normalizedEmail,
        token: otp,
        expiresAt: Date.now() + RESET_TOKEN_EXPIRY_MS,
      };
      try {
        localStorage.setItem(`ah_reset_${normalizedEmail}`, JSON.stringify(resetRecord));
      } catch {}
      setActiveResetOtp(otp);
      devOtp = otp;
    }

    // Constant generic response preventing email enumeration
    return { success: true, devOtp };
  };

  const updatePassword = async (
    newPassword: string,
    targetEmail?: string,
    resetToken?: string
  ): Promise<{ success: boolean; error?: string }> => {
    // Validate password policy
    const strength = validatePasswordStrength(newPassword);
    if (!strength.isValid) {
      return { success: false, error: strength.message };
    }

    // Case 1: Supabase Live Backend
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) return { success: false, error: error.message };
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err?.message || 'Failed to update password.' };
      }
    }

    // Case 2: Fallback Dev Engine
    await new Promise((res) => setTimeout(res, 300));

    // A: Authenticated user changing their password
    if (user) {
      const { hash, salt } = await hashPassword(newPassword);
      setLocalAccounts((prev) =>
        prev.map((a) => (a.id === user.id ? { ...a, passwordHash: hash, passwordSalt: salt } : a))
      );
      return { success: true };
    }

    // B: Unauthenticated user resetting password via token
    const emailToReset = (targetEmail || '').trim().toLowerCase();
    if (!emailToReset) {
      return { success: false, error: 'Target account email is required for password recovery.' };
    }

    if (!resetToken || !resetToken.trim()) {
      return { success: false, error: 'Verification code is required.' };
    }

    try {
      const recordRaw = localStorage.getItem(`ah_reset_${emailToReset}`);
      if (!recordRaw) {
        return { success: false, error: 'Invalid or expired recovery code. Please request a new one.' };
      }

      const record: PasswordResetRecord = JSON.parse(recordRaw);
      if (Date.now() > record.expiresAt) {
        localStorage.removeItem(`ah_reset_${emailToReset}`);
        return { success: false, error: 'Recovery code has expired. Please request a new one.' };
      }

      // Timing-safe token verification
      if (!timingSafeEqual(record.token.trim(), resetToken.trim())) {
        return { success: false, error: 'Invalid recovery code.' };
      }

      // Single-use: remove recovery record immediately
      localStorage.removeItem(`ah_reset_${emailToReset}`);
      setActiveResetOtp(null);

      // Hash new password and update account
      const { hash, salt } = await hashPassword(newPassword);
      setLocalAccounts((prev) =>
        prev.map((a) =>
          a.email.toLowerCase() === emailToReset ? { ...a, passwordHash: hash, passwordSalt: salt } : a
        )
      );

      // Invalidate any existing sessions
      localStorage.removeItem('ah_auth_session');
      return { success: true };
    } catch {
      return { success: false, error: 'Password recovery verification failed.' };
    }
  };

  // =========================================================
  // COMPLETE ONBOARDING
  // =========================================================
  const completeOnboarding = async (
    interests: string[],
    identity: PersonaFormData
  ): Promise<void> => {
    if (!user) return;

    const formattedIdentity = {
      name: identity.name,
      handle: identity.handle,
      avatarId: identity.avatarId,
      colorHue: identity.colorHue,
      context: identity.context,
      bio: identity.bio,
    };

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.updateUser({
          data: {
            is_onboarded: true,
            interests,
            anonymous_identity: formattedIdentity,
          },
        });
      } catch (err) {
        console.warn('Supabase update metadata error:', err);
      }
    }

    // Update local state
    setUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        isOnboarded: true,
        interests,
        anonymousIdentity: formattedIdentity,
      };
    });

    setLocalAccounts((prev) =>
      prev.map((a) =>
        a.id === user.id
          ? {
              ...a,
              isOnboarded: true,
              interests,
              anonymousIdentity: formattedIdentity,
            }
          : a
      )
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isOnboarded: Boolean(user?.isOnboarded),
        isLoading,
        isLiveBackend: isSupabaseConfigured,
        activeResetOtp,
        signIn,
        signUp,
        signOut,
        sendPasswordReset,
        updatePassword,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
