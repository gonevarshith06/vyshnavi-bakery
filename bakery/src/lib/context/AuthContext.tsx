'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  guestUserId: string | null;
  authUserType: 'guest' | 'google' | null;
  authUserId: string | null;
  loading: boolean;
  loginAsGuest: () => void;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const GUEST_SESSION_KEY = 'vyshnavi_bakery_guest_session';
const GUEST_USER_ID_KEY = 'vyshnavi_bakery_guest_user_id';
const LEGACY_GUEST_MODE_KEY = 'guestMode';
const LEGACY_USER_TYPE_KEY = 'userType';

const createGuestUserId = () => {
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
};

const deactivateGuestSession = () => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(GUEST_SESSION_KEY);
    window.localStorage.removeItem(LEGACY_GUEST_MODE_KEY);
    window.localStorage.removeItem(LEGACY_USER_TYPE_KEY);
  } catch (error) {
    console.error('Failed to clear guest session from localStorage:', error);
  }
};

const getOrCreateGuestUserId = () => {
  const storedGuestUserId = window.localStorage.getItem(GUEST_USER_ID_KEY);

  if (storedGuestUserId) {
    return storedGuestUserId;
  }

  const guestUserId = createGuestUserId();
  window.localStorage.setItem(GUEST_USER_ID_KEY, guestUserId);
  return guestUserId;
};

const readStoredGuestSession = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const hasGuestSession =
      window.localStorage.getItem(GUEST_SESSION_KEY) === 'true' ||
      window.localStorage.getItem(LEGACY_GUEST_MODE_KEY) === 'true';

    if (!hasGuestSession) {
      return null;
    }

    const guestUserId = getOrCreateGuestUserId();
    window.localStorage.setItem(GUEST_SESSION_KEY, 'true');
    window.localStorage.removeItem(LEGACY_GUEST_MODE_KEY);
    window.localStorage.removeItem(LEGACY_USER_TYPE_KEY);

    return guestUserId;
  } catch (error) {
    console.error('Failed to read guest session from localStorage:', error);
    return null;
  }
};

const startGuestSession = () => {
  const guestUserId = getOrCreateGuestUserId();
  window.localStorage.setItem(GUEST_SESSION_KEY, 'true');
  window.localStorage.removeItem(LEGACY_GUEST_MODE_KEY);
  window.localStorage.removeItem(LEGACY_USER_TYPE_KEY);

  return guestUserId;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initialGuestUserId] = useState<string | null>(() =>
    !isFirebaseConfigured ? readStoredGuestSession() : null
  );
  const [user, setUser] = useState<User | null>(null);
  const [guestUserId, setGuestUserId] = useState<string | null>(initialGuestUserId);
  const [isGuest, setIsGuest] = useState<boolean>(() => Boolean(initialGuestUserId));
  const [loading, setLoading] = useState<boolean>(() => isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      return;
    }

    let unsubscribe = () => {};
    const authTimeout = window.setTimeout(() => {
      console.warn('Firebase auth check timed out. Continuing without a signed-in user.');
      const storedGuestUserId = readStoredGuestSession();
      setUser(null);
      setGuestUserId(storedGuestUserId);
      setIsGuest(Boolean(storedGuestUserId));
      setLoading(false);
    }, 6000);

    try {
      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        window.clearTimeout(authTimeout);
        if (firebaseUser) {
          setUser(firebaseUser);
          setGuestUserId(null);
          setIsGuest(false);
          deactivateGuestSession();
        } else {
          const storedGuestUserId = readStoredGuestSession();
          setUser(null);
          setGuestUserId(storedGuestUserId);
          setIsGuest(Boolean(storedGuestUserId));
        }
        setLoading(false);
      }, (error) => {
        window.clearTimeout(authTimeout);
        console.error('Firebase auth state listener error:', error);
        setLoading(false);
      });
    } catch (error) {
      window.clearTimeout(authTimeout);
      console.error('Failed to subscribe to auth changes:', error);
      window.setTimeout(() => setLoading(false), 0);
    }

    return () => {
      window.clearTimeout(authTimeout);
      unsubscribe();
    };
  }, []);

  const loginAsGuest = () => {
    const nextGuestUserId = startGuestSession();
    setGuestUserId(nextGuestUserId);
    setIsGuest(true);
    setUser(null);
    setLoading(false);
  };

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  };

  const logout = async () => {
    if (user && isFirebaseConfigured) {
      try {
        await firebaseSignOut(auth);
      } catch (error) {
        console.error('Firebase Sign-Out Error:', error);
      }
    }

    deactivateGuestSession();

    setGuestUserId(null);
    setIsGuest(false);
    setUser(null);
    setLoading(false);
  };

  const authUserType = user ? 'google' : isGuest ? 'guest' : null;
  const authUserId = user ? user.uid : isGuest ? guestUserId : null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isGuest,
        guestUserId,
        authUserType,
        authUserId,
        loading,
        loginAsGuest,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
