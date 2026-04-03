'use client';
import { useRouter } from 'next/navigation';
import { products } from '@/lib/products';
import { useCurrency } from '@/context/CurrencyContext';

interface SizeSelectorProps {
  currentSlug: string;
  productName: string;
}

export default function SizeSelector({ currentSlug, productName }: SizeSelectorProps) {
  const router = useRouter();
  const { formatPrice } = useCurrency();

  const variants = products.filter(
    (p) => p.name === productName && p.category === 'coffee'
  );

  if (variants.length <= 1) return null;

  return (
    <div>
      <p className="font-sans text-[10px] tracking-widest uppercase text-off-white/40 mb-3">
        Size
      </p>
      <div className="flex gap-2">
        {variants.map((v) => (
          <button
            key={v.slug}
            onClick={() => router.push(`/shop/${v.slug}`)}
            className={`px-4 py-2.5 font-sans text-xs tracking-wider border transition-all duration-200 ${
              v.slug === currentSlug
                ? 'bg-amber text-espresso border-amber'
                : 'border-white/10 text-off-white/60 hover:border-amber/40 hover:text-off-white'
            }`}
          >
            <div>
              <div>{v.weight}</div>
              <div className="text-[10px] opacity-70 mt-0.5">
                {formatPrice(v.priceGBP, v.priceUSD)}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
