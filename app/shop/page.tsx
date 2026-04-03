'use client';
import { useState } from 'react';
import { products } from '@/lib/products';
import ProductGrid from '@/components/shop/ProductGrid';
import FilterTabs from '@/components/shop/FilterTabs';
import ScrollReveal from '@/components/animations/ScrollReveal';

type Category = 'all' | 'coffee' | 'accessories' | 'snacks' | 'bundles';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-dark-brown pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
          <span className="font-display text-[25vw] font-light text-white/[0.02]">SHOP</span>
        </div>
        <div className="max-w-7xl mx-auto relative">
          <ScrollReveal>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-4">
              Premium Selection
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-off-white font-light mb-3">
              The Collection
            </h1>
            <div className="flex items-center gap-3">
              <div className="h-px w-16 bg-amber" />
              <p className="font-sans text-sm text-off-white/50">
                Authentic South Indian filter coffee and more
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Shop Content */}
      <section className="bg-espresso py-12 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <FilterTabs active={activeCategory} onChange={setActiveCategory} />
            <p className="font-sans text-xs text-off-white/40">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Grid */}
          <ProductGrid products={filtered} />
        </div>
      </section>
    </>
  );
}
