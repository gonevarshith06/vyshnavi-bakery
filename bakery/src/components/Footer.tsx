'use client';

import React from 'react';
import { Phone, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary/40 border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <h3 className="font-serif text-2xl font-bold text-foreground">Vyshnavi Bakery</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Hyderabad&apos;s cozy local bakery specializing in fresh-out-of-the-oven cakes, flaky pastries, and delicious golden puffs. Handcrafted with love daily.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 text-primary" />
              <span>+91 97013 72203</span>
            </div>
          </div>

          {/* Timings / Schedule */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Store Timings</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span>Open Everyday: 9:00 AM - 10:00 PM</span>
              </li>
              <li>Pickup & Delivery hours may vary.</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Vyshnavi Bakery. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Freshly baked daily in Hyderabad.
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
