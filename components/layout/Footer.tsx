'use client';
import Link from 'next/link';
import { Instagram, Facebook, Leaf } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

export default function Footer() {
  const { currency, setCurrency } = useCurrency();

  const shopLinks = [
    { href: '/shop', label: 'All Products' },
    { href: '/shop?category=coffee', label: 'Filter Coffee' },
    { href: '/shop?category=accessories', label: 'Brass Filters' },
    { href: '/shop?category=snacks', label: 'Snacks' },
  ];

  const companyLinks = [
    { href: '/story', label: 'Our Story' },
    { href: '/brew', label: 'Brew Guide' },
    { href: '#', label: 'Stockists' },
    { href: '#', label: 'Press' },
  ];

  const brewLinks = [
    { href: '/brew', label: 'The Ritual' },
    { href: '/brew#tips', label: 'Tips & Tricks' },
    { href: '/brew#methods', label: 'Methods' },
    { href: '#', label: 'Video Guides' },
  ];

  return (
    <footer className="bg-espresso border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="block mb-4">
              <span className="font-display text-3xl text-amber font-light tracking-widest">
                VKaapi
              </span>
            </Link>
            <p className="font-sans text-sm text-off-white/50 mb-6 max-w-xs leading-relaxed">
              Authentic South Indian filter coffee, delivered from the hills of Coorg to your cup. Taste the Tradition.
            </p>
            <div className="flex items-center gap-4 mb-6">
              <a href="#" className="p-2 border border-white/10 text-off-white/60 hover:text-amber hover:border-amber/40 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="p-2 border border-white/10 text-off-white/60 hover:text-amber hover:border-amber/40 transition-colors">
                <Facebook size={16} />
              </a>
            </div>
            {/* Sustainability badge */}
            <div className="flex items-center gap-2 text-green-400/80 border border-green-400/20 px-3 py-2 w-fit">
              <Leaf size={12} />
              <span className="font-sans text-[10px] tracking-widest uppercase">Sustainably Sourced</span>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-sans text-[10px] tracking-widest uppercase text-off-white/40 mb-4">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-sm text-off-white/60 hover:text-amber transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans text-[10px] tracking-widest uppercase text-off-white/40 mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-sm text-off-white/60 hover:text-amber transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brewing */}
          <div>
            <h4 className="font-sans text-[10px] tracking-widest uppercase text-off-white/40 mb-4">Brewing</h4>
            <ul className="space-y-3">
              {brewLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-sm text-off-white/60 hover:text-amber transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-sans text-[10px] tracking-widest uppercase text-off-white/30 border border-white/10 px-3 py-1">
              🇬🇧 Ships UK
            </span>
            <span className="font-sans text-[10px] tracking-widest uppercase text-off-white/30 border border-white/10 px-3 py-1">
              🇺🇸 Ships USA
            </span>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center gap-0 border border-white/10 overflow-hidden">
            <button
              onClick={() => setCurrency('GBP')}
              className={`px-3 py-1 font-sans text-xs tracking-wider transition-colors ${
                currency === 'GBP' ? 'bg-amber text-espresso' : 'text-off-white/40 hover:text-off-white'
              }`}
            >
              £ GBP
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1 font-sans text-xs tracking-wider transition-colors ${
                currency === 'USD' ? 'bg-amber text-espresso' : 'text-off-white/40 hover:text-off-white'
              }`}
            >
              $ USD
            </button>
          </div>

          <p className="font-sans text-[11px] text-off-white/30">
            &copy; {new Date().getFullYear()} VKaapi Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
