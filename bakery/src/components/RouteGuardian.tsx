'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import { Cake } from 'lucide-react';

const BakeryLoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center overflow-hidden bg-background bg-[radial-gradient(circle_at_50%_20%,_var(--color-secondary),_transparent_42%)] px-6">
    <div className="relative flex flex-col items-center gap-5 text-center">
      <div className="absolute -inset-10 rounded-full bg-primary/5 blur-3xl" />
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-primary/15 bg-card shadow-lg shadow-primary/10">
        <span className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
        <span className="absolute h-12 w-12 rounded-full border border-primary/20 animate-pulse" />
        <Cake className="relative h-9 w-9 text-primary" />
      </div>
      <div className="relative space-y-3">
        <p className="font-serif text-xl font-semibold text-foreground">
          Your sweet moment is loading…
        </p>
        <div className="mx-auto flex w-fit items-center gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-primary/80 animate-bounce" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:120ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce [animation-delay:240ms]" />
        </div>
      </div>
    </div>
  </div>
);

export const RouteGuardian: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isGuest, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Wait until the authentication check is completed
    if (loading) return;

    const isAuthenticated = !!user || isGuest;

    if (isAuthenticated) {
      // If user is authenticated and tries to visit `/auth`, redirect them to the home page `/`
      if (pathname === '/auth') {
        router.replace('/');
      }
    } else {
      // If user is NOT authenticated and is on any page other than `/auth`, redirect them to `/auth`
      if (pathname !== '/auth') {
        router.replace('/auth');
      }
    }
  }, [user, isGuest, loading, pathname, router]);

  // While checking original authentication state, show a clean, branded loading spinner.
  if (loading) {
    return <BakeryLoadingScreen />;
  }

  const isAuthenticated = !!user || isGuest;

  // Prevent flash of protected content during redirection to `/auth`
  if (!isAuthenticated && pathname !== '/auth') {
    return <BakeryLoadingScreen />;
  }

  // Prevent rendering `/auth` content if the user is already authenticated and redirecting to `/`
  if (isAuthenticated && pathname === '/auth') {
    return <BakeryLoadingScreen />;
  }

  return <>{children}</>;
};

export default RouteGuardian;
