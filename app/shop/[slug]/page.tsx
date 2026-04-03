'use client';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/lib/products';
import { useCurrency } from '@/context/CurrencyContext';
import { useCart } from '@/context/CartContext';
import ImageGallery from '@/components/product/ImageGallery';
import SizeSelector from '@/components/product/SizeSelector';
import ProductTabs from '@/components/product/ProductTabs';
import Badge from '@/components/ui/Badge';
import ProductCard from '@/components/shop/ProductCard';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const { formatPrice } = useCurrency();
  const { addItem } = useCart();

  const related = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-dark-brown pt-24 pb-0 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto py-4 flex items-center gap-2">
          <Link href="/shop" className="flex items-center gap-2 font-sans text-xs text-off-white/40 hover:text-amber transition-colors">
            <ArrowLeft size={12} />
            Back to Shop
          </Link>
          <span className="text-off-white/20">/</span>
          <span className="font-sans text-xs text-off-white/60">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <section className="bg-dark-brown py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <ImageGallery category={product.category} name={product.name} />
            </motion.div>

            {/* Right: Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              {/* Badge */}
              {product.badge && (
                <div>
                  <Badge variant={product.badge === 'New' ? 'sienna' : 'amber'}>
                    {product.badge}
                  </Badge>
                </div>
              )}

              {/* Name & Price */}
              <div>
                <h1 className="font-display text-4xl md:text-5xl text-off-white font-light mb-1">
                  {product.name}
                </h1>
                {product.weight && (
                  <p className="font-sans text-sm text-off-white/40 mb-3">{product.weight}</p>
                )}
                <p className="font-display text-3xl text-amber">
                  {formatPrice(product.priceGBP, product.priceUSD)}
                </p>
              </div>

              {/* Description */}
              <p className="font-sans text-sm text-off-white/70 leading-relaxed border-t border-white/5 pt-6">
                {product.description}
              </p>

              {/* Size Selector (coffee only) */}
              {product.category === 'coffee' && (
                <SizeSelector currentSlug={product.slug} productName={product.name} />
              )}

              {/* Add to Cart */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => addItem(product, product.weight ?? undefined)}
                className="w-full py-4 bg-amber text-espresso font-sans text-sm tracking-widest uppercase font-semibold hover:bg-amber-light transition-colors duration-200"
              >
                Add to Cart
              </motion.button>

              {/* Trust signals */}
              <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
                <div className="flex items-center gap-2">
                  <Truck size={14} className="text-amber/60" />
                  <span className="font-sans text-xs text-off-white/50">UK & US delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-amber/60" />
                  <span className="font-sans text-xs text-off-white/50">Quality guaranteed</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-espresso py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <ProductTabs product={product} />
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-dark-brown py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl text-off-white font-light mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((p, i) => (
              <div key={p.slug} className="relative">
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
