'use client';
import { motion } from 'framer-motion';

type Category = 'all' | 'coffee' | 'accessories' | 'snacks' | 'bundles';

interface FilterTabsProps {
  active: Category;
  onChange: (c: Category) => void;
}

const tabs: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Coffee', value: 'coffee' },
  { label: 'Brass Filters', value: 'accessories' },
  { label: 'Snacks', value: 'snacks' },
  { label: 'Bundles', value: 'bundles' },
];

export default function FilterTabs({ active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`relative px-5 py-2 font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
            active === tab.value
              ? 'text-espresso'
              : 'text-off-white/50 hover:text-off-white border border-white/10 hover:border-white/20'
          }`}
        >
          {active === tab.value && (
            <motion.span
              layoutId="activeTab"
              className="absolute inset-0 bg-amber"
              style={{ borderRadius: 0 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
