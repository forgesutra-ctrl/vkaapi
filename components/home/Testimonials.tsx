'use client';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Nostalgic and authentic filter coffee — exactly what I&apos;ve been missing since leaving India.',
    name: 'Priya S.',
    city: 'London',
    rating: 5,
  },
  {
    quote: 'Rich, intensely flavoured South Indian coffee that takes me right back home to Madras mornings.',
    name: 'Rajan M.',
    city: 'New York',
    rating: 5,
  },
  {
    quote: 'Best find — my in-laws relished every drop. Ordering again! The 500g pack is incredible value.',
    name: 'Deepa K.',
    city: 'Birmingham',
    rating: 5,
  },
  {
    quote: 'The brass filter is absolutely gorgeous. Quality you can feel. A truly premium product.',
    name: 'Anand P.',
    city: 'Chicago',
    rating: 5,
  },
  {
    quote: 'Finally, a proper kaapi in London. VKaapi has nailed the blend — smooth and never bitter.',
    name: 'Lakshmi R.',
    city: 'Manchester',
    rating: 5,
  },
];

// Duplicate for seamless loop
const doubled = [...testimonials, ...testimonials];

export default function Testimonials() {
  return (
    <section className="bg-dark-brown py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
            Customer Reviews
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-off-white font-light">
            What Our Kaapi Lovers Say
          </h2>
        </div>
      </div>

      {/* Scrolling strip */}
      <div className="relative">
        <div
          className="flex gap-4"
          style={{
            animation: 'marquee 40s linear infinite',
            width: 'max-content',
          }}
        >
          {doubled.map((t, i) => (
            <div
              key={i}
              className="w-80 shrink-0 bg-espresso border border-white/5 p-6 hover:border-amber/20 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={12} fill="#C8862A" className="text-amber" />
                ))}
              </div>
              {/* Quote */}
              <p className="font-display text-base italic text-off-white/80 mb-5 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              {/* Customer */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber/30 to-sienna/30 flex items-center justify-center">
                  <span className="font-display text-xs text-amber">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-sans text-xs text-off-white">{t.name}</p>
                  <p className="font-sans text-[10px] text-off-white/40">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
