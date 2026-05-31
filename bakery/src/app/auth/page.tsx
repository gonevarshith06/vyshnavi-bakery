'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Loader2 } from 'lucide-react';
import { isFirebaseConfigured } from '@/lib/firebase';

export default function AuthPage() {
  const { loginAsGuest, loginWithGoogle } = useAuth();
  const [authLoading, setAuthLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured) {
      alert("Firebase configuration keys are missing or invalid.\n\nPlease paste your Firebase config keys in src/lib/firebase.ts to enable Google Authentication, or use 'Continue as Guest' for testing.");
      return;
    }

    setAuthLoading(true);
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error('Google Auth Failed:', error);
      setAuthLoading(false);
    }
  };

  const handleGuestLogin = () => {
    setGuestLoading(true);
    try {
      loginAsGuest();
    } catch (error) {
      console.error('Guest Sign-In Failed:', error);
      setGuestLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--color-secondary),_transparent)]">
      <div className="w-full max-w-md space-y-8">
        <Card className="border-border/80 shadow-2xl bg-card/90 backdrop-blur-md transition-all duration-300">
          <CardHeader className="text-center space-y-3 pt-10">
            {/* Branded Icon Container */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border border-primary/20 shadow-inner">
              <span className="font-serif text-3xl font-bold text-primary">V</span>
            </div>
            
            <div className="space-y-1.5">
              <CardTitle className="font-serif text-3xl font-bold tracking-tight text-foreground">
                Welcome
              </CardTitle>
              <CardDescription className="text-sm sm:text-base text-muted-foreground px-4">
                Continue as guest or sign in with Google for full access.
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4 pb-10 px-6 sm:px-8">
            {/* Continue with Google Button */}
            <Button
              onClick={handleGoogleLogin}
              disabled={authLoading || guestLoading}
              variant="default"
              size="lg"
              className="w-full h-12 rounded-full flex items-center justify-center gap-3 font-semibold text-primary-foreground bg-primary hover:bg-primary/95 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md shadow-primary/20 cursor-pointer disabled:opacity-50"
            >
              {authLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.74-.08-1.3-.176-1.854H12.24z" />
                </svg>
              )}
              <span>Continue with Google</span>
            </Button>

            {/* Continue as Guest Button */}
            <Button
              onClick={handleGuestLogin}
              disabled={authLoading || guestLoading}
              variant="outline"
              size="lg"
              className="w-full h-12 rounded-full flex items-center justify-center gap-3 font-semibold text-foreground/80 hover:text-primary hover:bg-secondary/40 border-border/85 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
            >
              {guestLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <User className="h-5 w-5 text-primary" />
              )}
              <span>Continue as Guest</span>
            </Button>
          </CardContent>
        </Card>
        
        {/* Footer Brand Info */}
        <p className="text-center text-xs text-muted-foreground/80 font-medium">
          Vyshnavi Bakery &copy; {new Date().getFullYear()} &bull; Fresh & Artisanal
        </p>
      </div>
    </div>
  );
}
