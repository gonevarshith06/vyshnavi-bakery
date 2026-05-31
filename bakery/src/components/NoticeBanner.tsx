'use client';

import React from 'react';
import { AlertCircle, Clock, Info } from 'lucide-react';

export const NoticeBanner: React.FC = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
      <div className="relative overflow-hidden rounded-2xl bg-secondary/60 border border-border/80 px-6 py-6 sm:py-8 shadow-sm">
        {/* Subtle background circle decoration */}
        <div className="absolute -top-12 -right-12 h-24 w-24 rounded-full bg-primary/5 blur-xl" />
        
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold text-foreground flex items-center gap-2">
              <Info className="h-5 w-5 text-primary shrink-0" />
              <span>Important Order Guidelines</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Item 1 */}
              <div className="flex items-start space-x-3 bg-background/50 p-3.5 rounded-xl border border-border/30">
                <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Minimum Order Limit</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Puffs require a minimum of <strong className="text-foreground">10 pieces</strong> and pastries require a minimum of <strong className="text-foreground">5 pieces</strong> per order.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start space-x-3 bg-background/50 p-3.5 rounded-xl border border-border/30">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Half KG Cakes</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Ready in just <strong className="text-foreground">30 minutes</strong> from order confirmation.
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start space-x-3 bg-background/50 p-3.5 rounded-xl border border-border/30">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">1 KG Cakes</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Ready in <strong className="text-foreground">1 hr 30 mins</strong> (subject to availability).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-4 pt-4 border-t border-border/40 flex items-center space-x-2 text-xs text-muted-foreground">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
          <span>Some ready-made cakes may be immediately available for walk-in depending on stock.</span>
        </div>
      </div>
    </section>
  );
};
export default NoticeBanner;
