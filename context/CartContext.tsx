'use client';
import { createContext, useContext, useState } from 'react';
import { Product } from '@/lib/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedWeight?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, weight?: string) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, qty: number) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  total: { gbp: number; usd: number };
  itemCount: number;
  justAdded: boolean;
}

const CartContext = createContext<CartContextType>({} as CartContextType);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const addItem = (product: Product, weight?: string) => {
    setItems(prev => {
      const key = `${product.slug}-${weight}`;
      const existing = prev.find(i => `${i.product.slug}-${i.selectedWeight}` === key);
      if (existing) {
        return prev.map(i =>
          `${i.product.slug}-${i.selectedWeight}` === key
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1, selectedWeight: weight }];
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1000);
    setIsOpen(true);
  };

  const removeItem = (slug: string) => {
    setItems(prev => prev.filter(i => i.product.slug !== slug));
  };

  const updateQuantity = (slug: string, qty: number) => {
    if (qty <= 0) {
      removeItem(slug);
      return;
    }
    setItems(prev =>
      prev.map(i => (i.product.slug === slug ? { ...i, quantity: qty } : i))
    );
  };

  const total = items.reduce(
    (acc, item) => ({
      gbp: acc.gbp + item.product.priceGBP * item.quantity,
      usd: acc.usd + item.product.priceUSD * item.quantity,
    }),
    { gbp: 0, usd: 0 }
  );

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, isOpen, setIsOpen, total, itemCount, justAdded }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
