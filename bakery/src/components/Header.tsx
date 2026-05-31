'use client';

import React from 'react';
import { MapPin, LogOut, User as UserIcon } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '@/lib/context/AuthContext';
import Image from 'next/image';

export const Header: React.FC = () => {
  const { user, isGuest, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 transition-all duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="group flex items-center space-x-2">
          <span className="font-serif text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
            Vyshnavi Bakery
          </span>
        </a>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <a
            href="https://www.google.com/maps/place/17%C2%B031'18.7%22N+78%C2%B053'44.4%22E/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-full border border-border/80 bg-background px-4 text-xs font-semibold text-foreground/80 hover:text-primary hover:bg-secondary/50 transition-all shadow-sm"
          >
            <MapPin className="h-4 w-4 text-primary" />
            <span>View Location</span>
          </a>

          {/* Location button for mobile (just icon) */}
          <a
            href="https://www.google.com/maps/place/17%C2%B031'18.7%22N+78%C2%B053'44.4%22E/"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden flex h-8 w-8 items-center justify-center rounded-full border border-border/80 bg-background text-foreground/80 hover:text-primary hover:bg-secondary/50 transition-all shadow-sm"
            aria-label="View Location"
          >
            <MapPin className="h-4 w-4 text-primary" />
          </a>

          {/* User profile / Guest info & Logout button */}
          {(user || isGuest) && (
            <div className="flex items-center gap-2 border-l border-border pl-3 ml-1">
              <div className="hidden md:flex flex-col items-end text-right">
                <span className="text-xs font-semibold text-foreground/90 max-w-[120px] truncate">
                  {user ? (user.displayName || user.email || 'User') : 'Guest'}
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
                  {user ? 'Google' : 'Guest'}
                </span>
              </div>
              {user?.photoURL ? (
                <Image
                  src={user.photoURL}
                  alt="Profile"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border border-border shadow-sm"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-primary border border-border shadow-sm">
                  <UserIcon className="h-4 w-4" />
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={logout}
                className="h-8 w-8 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                title="Log Out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default Header;
