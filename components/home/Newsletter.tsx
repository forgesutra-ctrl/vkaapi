'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <section className="bg-espresso py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-4">
            Stay Connected
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-off-white font-light mb-4">
            Stay in the Loop
          </h2>
          <p className="font-sans text-sm text-off-white/60 mb-10 leading-relaxed">
            Coffee stories, brewing tips, and first dibs on new blends. No spam, just kaapi.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-amber/10 border border-amber/30 px-6 py-4"
              >
                <p className="font-display text-xl text-amber">Welcome to the VKaapi family!</p>
                <p className="font-sans text-sm text-off-white/60 mt-1">
                  Your first brew guide is on its way.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button
                  type="submit"
                  variant="primary"
                  disabled={loading}
                  className="sm:w-auto"
                >
                  {loading ? 'Subscribing...' : 'Subscribe'}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="font-sans text-[11px] text-off-white/30 mt-4">
            Unsubscribe anytime. We respect your inbox.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
