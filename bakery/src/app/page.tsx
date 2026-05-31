'use client';

import React, { useState } from 'react';
import { PRODUCTS } from '@/data/products';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { NoticeBanner } from '@/components/NoticeBanner';
import { ProductCard } from '@/components/ProductCard';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Cake, Cookie, Sandwich, LayoutGrid } from 'lucide-react';

type FilterCategory = 'All' | 'Puffs' | 'Pastries' | 'Cakes';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');

  // Filter products based on active tab
  const filteredProducts = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((product) => product.category === activeCategory);

  const categories: { name: FilterCategory; icon: React.ReactNode }[] = [
    { name: 'All', icon: <LayoutGrid className="h-4 w-4" /> },
    { name: 'Puffs', icon: <Sandwich className="h-4 w-4" /> },
    { name: 'Pastries', icon: <Cookie className="h-4 w-4" /> },
    { name: 'Cakes', icon: <Cake className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header Navigation */}
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <HeroSection />

        {/* Notice Banner */}
        <NoticeBanner />

        {/* Menu Catalog Section */}
        <section id="menu" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-16">
          <div className="flex flex-col items-center text-center space-y-4 mb-10 sm:mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Our Bakery Menu
            </h2>
            <div className="h-1 w-12 bg-primary rounded-full" />
            <p className="text-sm sm:text-base text-muted-foreground max-w-md">
              Select your favorites from our freshly baked collections. Enforcing minimum order rules on Puffs and Pastries for wholesale freshness.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-6 w-full max-w-md">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.name;
                return (
                  <Button
                    key={cat.name}
                    variant={isActive ? 'default' : 'outline'}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`rounded-full px-5 py-2 flex items-center gap-2 font-semibold shadow-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-primary-foreground hover:bg-primary/95'
                        : 'border-border/80 text-foreground/80 hover:text-primary hover:bg-secondary/40'
                    }`}
                  >
                    {cat.icon}
                    <span>{cat.name}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      {/* Cart Drawer & Floating Cart Trigger */}
      <CartDrawer />

      {/* Footer Details */}
      <Footer />
    </div>
  );
}
