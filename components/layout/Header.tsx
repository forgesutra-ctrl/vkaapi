'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, setIsOpen, justAdded } = useCart();
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/shop', label: 'Products' },
    { href: '/story', label: 'Our Story' },
    { href: '/brew', label: 'Brew Guide' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-md bg-espresso/80 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-2xl text-amber font-light tracking-widest">
              VKaapi
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link font-sans text-xs tracking-widest uppercase text-off-white/80 hover:text-off-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-4">
            {/* Currency Toggle */}
            <div className="hidden sm:flex items-center gap-0 border border-white/10 overflow-hidden">
              <button
                onClick={() => setCurrency('GBP')}
                className={`px-3 py-1 font-sans text-xs tracking-wider transition-colors ${
                  currency === 'GBP'
                    ? 'bg-amber text-espresso'
                    : 'text-off-white/60 hover:text-off-white'
                }`}
              >
                £ UK
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 font-sans text-xs tracking-wider transition-colors ${
                  currency === 'USD'
                    ? 'bg-amber text-espresso'
                    : 'text-off-white/60 hover:text-off-white'
                }`}
              >
                $ US
              </button>
            </div>

            {/* Cart */}
            <button
              onClick={() => setIsOpen(true)}
              className={`relative p-2 text-off-white hover:text-amber transition-colors ${
                justAdded ? 'cart-bounce' : ''
              }`}
              aria-label={`Cart (${itemCount} items)`}
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber text-espresso text-[9px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu */}
            <button
              className="md:hidden p-2 text-off-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-dark-brown border-t border-white/5 px-6 py-6 flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm tracking-widest uppercase text-off-white/80 hover:text-amber transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrency('GBP')}
                className={`px-4 py-2 font-sans text-xs tracking-wider border transition-colors ${
                  currency === 'GBP'
                    ? 'bg-amber text-espresso border-amber'
                    : 'text-off-white/60 border-white/10'
                }`}
              >
                £ UK
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-4 py-2 font-sans text-xs tracking-wider border transition-colors ${
                  currency === 'USD'
                    ? 'bg-amber text-espresso border-amber'
                    : 'text-off-white/60 border-white/10'
                }`}
              >
                $ US
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
