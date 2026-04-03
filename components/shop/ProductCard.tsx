'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/lib/products';
import { useCurrency } from '@/context/CurrencyContext';
import { useCart } from '@/context/CartContext';
import Badge from '@/components/ui/Badge';

interface ProductCardProps {
  product: Product;
  index: number;
}

const gradients = [
  'from-amber/25 via-sienna/15 to-espresso',
  'from-sienna/35 via-amber/10 to-dark-brown',
  'from-amber/15 via-amber/5 to-dark-brown',
  'from-sienna/15 via-sienna/10 to-espresso',
];

export default function ProductCard({ product, index }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const handleMouseEnter = () => setHovered(true);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: hovered ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
        boxShadow: hovered ? '0 0 30px rgba(200,134,42,0.08)' : 'none',
      }}
      className="group bg-dark-brown border border-white/5 hover:border-amber/20 overflow-hidden flex flex-col transition-colors duration-300"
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
      <Link href={`/shop/${product.slug}`} className="block relative">
        <div
          className={`product-image h-60 bg-gradient-to-br ${gradients[index % gradients.length]} relative overflow-hidden`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-8xl font-light text-amber/10 select-none">
              {product.category === 'coffee'
                ? 'K'
                : product.category === 'accessories'
                ? 'B'
                : 'S'}
            </span>
          </div>
          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            className="absolute inset-0 bg-espresso/70 flex items-center justify-center"
          >
            <span className="font-sans text-[10px] tracking-widest uppercase text-amber border border-amber px-4 py-2">
              Quick View
            </span>
          </motion.div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-display text-lg text-off-white">{product.name}</h3>
            {product.weight && (
              <span className="font-sans text-xs text-off-white/40">{product.weight}</span>
            )}
          </div>
          <p className="font-display text-lg text-amber shrink-0 ml-2">
            {formatPrice(product.priceGBP, product.priceUSD)}
          </p>
        </div>
        <p className="font-sans text-xs text-off-white/50 leading-relaxed mb-4 flex-1">
          {product.description}
        </p>
        <button
          onClick={() => addItem(product)}
          className="w-full py-2.5 font-sans text-xs tracking-widest uppercase border border-amber/40 text-amber hover:bg-amber hover:text-espresso transition-all duration-200"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
