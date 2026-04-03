'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Coffee, Droplets, CupSoda } from 'lucide-react';

const steps = [
  {
    icon: Coffee,
    title: 'Brew',
    subtitle: 'The Decoction',
    description:
      'Measure 2-3 teaspoons of VKaapi filter coffee, place in the brass filter, and let hot water (90°C) drip through slowly over 10-15 minutes.',
    number: '01',
  },
  {
    icon: Droplets,
    title: 'Pour',
    subtitle: 'The Ritual',
    description:
      'Mix the dark, concentrated decoction with hot, creamy milk. The traditional "metre kaapi" pour between two vessels creates the perfect froth.',
    number: '02',
  },
  {
    icon: CupSoda,
    title: 'Savour',
    subtitle: 'The Moment',
    description:
      'Served in a traditional stainless steel tumbler and davara. Hold it close, breathe in the aroma, and let every sip take you home.',
    number: '03',
  },
];

export default function RitualSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="bg-espresso py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3"
          >
            Step by Step
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl text-off-white font-light"
          >
            The Art of Kaapi
          </motion.h2>
        </div>

        {/* Steps */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative group"
              >
                <div className="bg-dark-brown border border-white/5 p-8 h-full hover:border-amber/20 transition-all duration-300">
                  {/* Step number */}
                  <span className="absolute top-4 right-6 font-display text-6xl font-light text-white/5 select-none">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="w-12 h-12 border border-amber/30 flex items-center justify-center mb-6 group-hover:bg-amber/10 transition-colors duration-300">
                    <Icon size={20} className="text-amber" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-2xl text-off-white mb-1">{step.title}</h3>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-amber mb-4">
                    {step.subtitle}
                  </p>
                  <p className="font-sans text-sm text-off-white/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector line (not on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-amber/20 z-10" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
