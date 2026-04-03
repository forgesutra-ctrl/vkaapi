'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface ImageGalleryProps {
  category: string;
  name: string;
}

const gradients = [
  'from-amber/30 via-sienna/20 to-espresso',
  'from-sienna/30 via-amber/15 to-dark-brown',
  'from-amber/20 via-dark-brown to-espresso',
  'from-sienna/20 via-amber/10 to-dark-brown',
];

export default function ImageGallery({ category, name }: ImageGalleryProps) {
  const [active, setActive] = useState(0);

  const letter =
    category === 'coffee' ? 'K' : category === 'accessories' ? 'B' : 'S';

  return (
    <div className="space-y-4">
      {/* Main image */}
      <motion.div
        key={active}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`product-image aspect-square w-full bg-gradient-to-br ${gradients[active]} relative overflow-hidden border border-white/5`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[12rem] font-light text-amber/10 select-none">
            {letter}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="font-sans text-[10px] tracking-widest uppercase text-amber/60 bg-espresso/50 px-2 py-1">
            {name}
          </span>
        </div>
      </motion.div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-2">
        {gradients.map((gradient, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`aspect-square bg-gradient-to-br ${gradient} border transition-colors duration-200 ${
              active === i ? 'border-amber' : 'border-white/5 hover:border-white/20'
            }`}
          >
            <div className="w-full h-full flex items-center justify-center">
              <span className="font-display text-2xl text-amber/20">{letter}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
