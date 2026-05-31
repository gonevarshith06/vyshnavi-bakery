'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Utensils } from 'lucide-react';
import { Button } from './ui/button';

export const HeroSection: React.FC = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-background py-12 md:py-20 lg:py-24">
      {/* Decorative backdrop blobs */}
      <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1 text-xs sm:text-sm font-semibold text-primary">
              <Utensils className="h-3.5 w-3.5" />
              <span>Hyderabad&apos;s Finest Local Bakery</span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.15]">
              Fresh Cakes, <br />
              <span className="text-primary italic">Pastries & Snacks</span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
              Order directly on WhatsApp with quick pickup and freshly prepared cakes. Handcrafted daily with premium local ingredients.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button
                onClick={scrollToMenu}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-8 shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 justify-center"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative h-[300px] w-full max-w-[450px] sm:h-[400px] lg:h-[480px] lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 dark:border-card/80 transition-transform duration-500 hover:scale-[1.01]">
              <Image
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200"
                alt="Vyshnavi Bakery Showcase"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
