'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/lib/products';

interface ProductTabsProps {
  product: Product;
}

export default function ProductTabs({ product }: ProductTabsProps) {
  const [active, setActive] = useState(0);

  const tabs = [
    {
      label: 'Description',
      content: (
        <div className="space-y-4">
          <p className="font-sans text-sm text-off-white/70 leading-relaxed">
            {product.description}
          </p>
          {product.category === 'coffee' && (
            <>
              <p className="font-sans text-sm text-off-white/70 leading-relaxed">
                Our premium blend is sourced from the lush coffee estates of Coorg (Kodagu) in Karnataka, India — known worldwide for its exceptional Arabica and Robusta coffee beans. Each batch is carefully roasted and blended to achieve the perfect balance of strength and smoothness.
              </p>
              <p className="font-sans text-sm text-off-white/70 leading-relaxed">
                The addition of chicory (20%) adds the characteristic South Indian kaapi flavour: slightly sweet, deeply aromatic, and wonderfully smooth — never bitter.
              </p>
            </>
          )}
          {product.category === 'accessories' && (
            <p className="font-sans text-sm text-off-white/70 leading-relaxed">
              Our traditional brass filter is handcrafted by skilled artisans in South India. It consists of two cylindrical vessels: the upper chamber holds the coffee powder and a pressing disc, while the lower chamber collects the rich, dark decoction.
            </p>
          )}
        </div>
      ),
    },
    {
      label: 'Brewing Guide',
      content: (
        <div className="space-y-4">
          <ol className="space-y-4">
            {[
              'Measure 2-3 teaspoons of VKaapi coffee powder into the upper chamber',
              'Place the pressing disc on top and press gently (do not pack too tight)',
              'Pour hot water at 90°C (not boiling) — about 150ml',
              'Wait 10-15 minutes for the decoction to drip through',
              'Mix 2-3 tablespoons of decoction with hot, creamy milk',
              'Sweeten to taste — your authentic kaapi is ready',
            ].map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-display text-2xl text-amber/50 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <p className="font-sans text-sm text-off-white/70 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      label: 'Ingredients',
      content: (
        <div className="space-y-4">
          {product.category === 'coffee' ? (
            <>
              <div className="border border-white/5 p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-sans text-xs text-off-white/60">Arabica & Robusta Coffee</span>
                  <span className="font-sans text-xs text-amber">80%</span>
                </div>
                <div className="h-0.5 bg-dark-brown w-full">
                  <div className="h-full bg-amber/60" style={{ width: '80%' }} />
                </div>
              </div>
              <div className="border border-white/5 p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-sans text-xs text-off-white/60">Chicory Root</span>
                  <span className="font-sans text-xs text-amber">20%</span>
                </div>
                <div className="h-0.5 bg-dark-brown w-full">
                  <div className="h-full bg-amber/40" style={{ width: '20%' }} />
                </div>
              </div>
              <p className="font-sans text-xs text-off-white/40">
                100% natural ingredients. No artificial flavours or preservatives.
              </p>
            </>
          ) : (
            <p className="font-sans text-sm text-off-white/60">
              {product.category === 'accessories'
                ? 'Material: Food-grade brass. Handcrafted. Dishwasher safe.'
                : 'Assorted South Indian snacks. See individual product packaging for ingredients. Contains: wheat, rice, lentils, vegetable oil, spices.'}
            </p>
          )}
        </div>
      ),
    },
    {
      label: 'Shipping',
      content: (
        <div className="space-y-4">
          {[
            { flag: '🇬🇧', country: 'United Kingdom', time: '2-3 business days', price: 'Free over £25' },
            { flag: '🇺🇸', country: 'United States', time: '5-8 business days', price: 'From $12.99' },
          ].map((s) => (
            <div key={s.country} className="border border-white/5 p-4 flex gap-4">
              <span className="text-2xl">{s.flag}</span>
              <div>
                <p className="font-display text-base text-off-white">{s.country}</p>
                <p className="font-sans text-xs text-off-white/50">{s.time}</p>
                <p className="font-sans text-xs text-amber mt-1">{s.price}</p>
              </div>
            </div>
          ))}
          <p className="font-sans text-xs text-off-white/40">
            Orders are dispatched within 1-2 business days. Track your order via the link in your confirmation email.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Tab headers */}
      <div className="flex border-b border-white/5 mb-6">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActive(i)}
            className={`relative pb-3 mr-6 font-sans text-xs tracking-wider transition-colors ${
              active === i ? 'text-amber' : 'text-off-white/40 hover:text-off-white/70'
            }`}
          >
            {tab.label}
            {active === i && (
              <motion.div
                layoutId="tabUnderline"
                className="absolute bottom-0 left-0 right-0 h-px bg-amber"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {tabs[active].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
