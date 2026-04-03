'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { products } from '@/lib/products';
import { useCurrency } from '@/context/CurrencyContext';
import { useCart } from '@/context/CartContext';
import Badge from '@/components/ui/Badge';
import ScrollReveal from '@/components/animations/ScrollReveal';

const gradients = [
  'from-amber/30 via-sienna/20 to-espresso',
  'from-sienna/40 via-amber/10 to-dark-brown',
  'from-amber/20 via-amber/5 to-dark-brown',
  'from-sienna/20 via-sienna/10 to-espresso',
];

export default function ProductShowcase() {
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();

  return (
    <section className="bg-dark-brown py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
                The Collection
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-off-white font-light">
                Crafted with Care
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:block font-sans text-xs tracking-widest uppercase text-off-white/50 hover:text-amber transition-colors nav-link"
            >
              View All
            </Link>
          </div>
        </ScrollReveal>

        {/* Horizontal scroll grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative bg-espresso border border-white/5 hover:border-amber/20 transition-all duration-400 overflow-hidden flex flex-col"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-3 left-3 z-10">
                  <Badge variant={product.badge === 'New' ? 'sienna' : 'amber'}>
                    {product.badge}
                  </Badge>
                </div>
              )}

              {/* Image placeholder */}
              <div
                className={`product-image h-56 bg-gradient-to-br ${gradients[i % gradients.length]} relative overflow-hidden`}
              >
                {/* Coffee cup SVG decoration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-7xl font-display text-amber/10 select-none">
                    {product.category === 'coffee' ? 'K' : product.category === 'accessories' ? 'B' : 'S'}
                  </div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-espresso/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => addItem(product)}
                    className="font-sans text-xs tracking-widest uppercase text-amber border border-amber px-4 py-2 hover:bg-amber hover:text-espresso transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-display text-lg text-off-white">{product.name}</h3>
                    {product.weight && (
                      <span className="font-sans text-xs text-off-white/40">{product.weight}</span>
                    )}
                  </div>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="font-display text-lg text-amber"
                  >
                    {formatPrice(product.priceGBP, product.priceUSD)}
                  </motion.p>
                </div>
                <p className="font-sans text-xs text-off-white/50 leading-relaxed mb-4 flex-1">
                  {product.description}
                </p>
                <Link
                  href={`/shop/${product.slug}`}
                  className="font-sans text-[10px] tracking-widest uppercase text-amber/70 hover:text-amber transition-colors nav-link self-start"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
