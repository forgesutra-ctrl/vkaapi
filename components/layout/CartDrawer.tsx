'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import Button from '@/components/ui/Button';

export default function CartDrawer() {
  const { isOpen, setIsOpen, items, removeItem, updateQuantity, total, itemCount } = useCart();
  const { formatPrice } = useCurrency();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-dark-brown border-l border-white/5 z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-amber" />
                <span className="font-display text-xl text-off-white">
                  Your Cart
                </span>
                {itemCount > 0 && (
                  <span className="font-sans text-xs text-amber">({itemCount})</span>
                )}
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-off-white/60 hover:text-off-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-espresso flex items-center justify-center">
                    <ShoppingBag size={32} className="text-amber/40" />
                  </div>
                  <div>
                    <p className="font-display text-2xl text-off-white/60 mb-2">Your cart is empty</p>
                    <p className="font-sans text-sm text-off-white/40">
                      Add some authentic kaapi to get started.
                    </p>
                  </div>
                  <Button href="/shop" onClick={() => setIsOpen(false)} variant="primary">
                    Browse Products
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.slug}-${item.selectedWeight}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4 py-4 border-b border-white/5"
                      >
                        {/* Image placeholder */}
                        <div className="w-16 h-16 shrink-0 rounded bg-gradient-to-br from-amber/20 to-sienna/20 flex items-center justify-center">
                          <span className="text-amber/40 text-xs font-display">VK</span>
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-sm text-off-white">
                            {item.product.name}
                            {item.selectedWeight && (
                              <span className="text-off-white/50 ml-1">· {item.selectedWeight}</span>
                            )}
                          </p>
                          <p className="font-sans text-xs text-amber mt-0.5">
                            {formatPrice(item.product.priceGBP, item.product.priceUSD)}
                          </p>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.slug, item.quantity - 1)}
                              className="w-6 h-6 border border-white/10 flex items-center justify-center text-off-white/60 hover:text-amber hover:border-amber/40 transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="font-sans text-sm text-off-white w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.slug, item.quantity + 1)}
                              className="w-6 h-6 border border-white/10 flex items-center justify-center text-off-white/60 hover:text-amber hover:border-amber/40 transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                            <button
                              onClick={() => removeItem(item.product.slug)}
                              className="ml-auto font-sans text-[10px] tracking-wider uppercase text-off-white/30 hover:text-sienna transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Line total */}
                        <div className="text-right shrink-0">
                          <p className="font-sans text-sm text-off-white">
                            {formatPrice(
                              item.product.priceGBP * item.quantity,
                              item.product.priceUSD * item.quantity
                            )}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm text-off-white/60">Subtotal</span>
                  <span className="font-display text-xl text-off-white">
                    {formatPrice(total.gbp, total.usd)}
                  </span>
                </div>
                <p className="font-sans text-xs text-off-white/40">
                  Shipping calculated at checkout
                </p>
                <Button variant="primary" className="w-full">
                  Checkout
                </Button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full font-sans text-xs tracking-widest uppercase text-off-white/40 hover:text-off-white transition-colors py-2"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
