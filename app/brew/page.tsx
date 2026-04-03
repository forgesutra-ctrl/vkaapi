import ScrollReveal from '@/components/animations/ScrollReveal';
import Button from '@/components/ui/Button';
import { Download } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Measure',
    description: 'Measure 2-3 teaspoons of VKaapi filter coffee powder into the upper chamber of your brass filter. The amount depends on how strong you like your kaapi.',
  },
  {
    number: '02',
    title: 'Press',
    description: 'Place the pressing disc on top of the coffee powder and press gently. Do not pack too tightly — the water needs to flow through evenly. A light touch is all you need.',
  },
  {
    number: '03',
    title: 'Pour Water',
    description: 'Pour hot water at around 90°C (not fully boiling). Use approximately 150ml for the first pour. The water should drip through slowly — this is the art of kaapi.',
  },
  {
    number: '04',
    title: 'Wait',
    description: 'Patience is the secret ingredient. Wait 10-15 minutes for the dark, concentrated decoction to drip into the lower chamber. Resist the urge to rush it.',
  },
  {
    number: '05',
    title: 'Mix',
    description: 'In your tumbler, pour 2-3 tablespoons of the dark decoction. Add hot, creamy milk — ideally whole milk, warmed but not boiled. Proportion is personal: more milk for a lighter cup, less for a strong one.',
  },
  {
    number: '06',
    title: 'Savour',
    description: 'Sweeten to taste. For the full experience, pour your kaapi between the tumbler and davara (saucer) to cool it and create a frothy top. Hold the tumbler close, breathe in the aroma, and enjoy.',
  },
];

const methods = [
  {
    name: 'Traditional Brass Filter',
    rating: 5,
    time: '15 min',
    difficulty: 'Easy',
    verdict: 'The authentic choice. Produces the richest, most complex decoction. The way it was always meant to be made.',
    recommended: true,
  },
  {
    name: 'Cafetiere / French Press',
    rating: 3,
    time: '5 min',
    difficulty: 'Easy',
    verdict: 'Works in a pinch. Add 3 tablespoons to the cafetiere, steep for 4 minutes. Lacks the slow drip complexity but delivers a decent cup.',
    recommended: false,
  },
  {
    name: 'Drip Machine',
    rating: 3,
    time: '8 min',
    difficulty: 'Easy',
    verdict: 'Convenient but not ideal. The heat from the warming plate can make VKaapi slightly bitter. Use the lowest heat setting.',
    recommended: false,
  },
];

export default function BrewPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-espresso overflow-hidden pt-16">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 60% 40%, #2A1A0A 0%, #0D0906 70%)',
          }}
        />
        {/* Steam wisps */}
        <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 flex gap-6 pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-0.5 h-12 rounded-full"
              style={{
                background: 'linear-gradient(to top, transparent, rgba(200,134,42,0.25), transparent)',
                animation: `steam ${3 + i}s ease-out ${i}s infinite`,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <ScrollReveal>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-4">
              The Guide
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-off-white font-light mb-4">
              The Ritual of Kaapi
            </h1>
            <p className="font-sans text-sm text-off-white/60 max-w-xl mx-auto leading-relaxed">
              Kaapi is not made, it is crafted. Follow these steps for an authentic South Indian filter coffee experience, exactly as it has been enjoyed for generations.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-dark-brown py-20 px-6" id="steps">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-0">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.05}>
                <div className="flex gap-8 py-10 border-b border-white/5 group hover:bg-espresso/30 px-4 transition-colors duration-300">
                  {/* Number */}
                  <div className="shrink-0">
                    <span className="font-display text-5xl md:text-7xl font-light text-amber/20 group-hover:text-amber/40 transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="flex-1 pt-3">
                    <h3 className="font-display text-2xl md:text-3xl text-off-white mb-3">
                      {step.title}
                    </h3>
                    <p className="font-sans text-sm text-off-white/60 leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pro Tips */}
      <section className="bg-espresso py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
                Expert Advice
              </p>
              <h2 className="font-display text-4xl text-off-white font-light">Tips for the Perfect Cup</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                tip: 'Water Temperature',
                detail: 'Never use boiling water (100°C). Let it cool for 30 seconds after boiling. 90°C is the sweet spot for extracting the best flavour without bitterness.',
              },
              {
                tip: 'Milk Matters',
                detail: 'Full-fat whole milk, steamed to 65°C, creates the creamiest kaapi. Oat milk works surprisingly well as a dairy-free alternative.',
              },
              {
                tip: 'The Press',
                detail: 'A light press allows for an even, slow drip. Too tight and the water won\'t flow; too loose and it drips too fast. Aim for a 12-minute extraction.',
              },
              {
                tip: 'Storage',
                detail: 'Store your VKaapi in an airtight container away from sunlight. Avoid the fridge — coffee absorbs odours. Use within 3 months of opening for peak freshness.',
              },
              {
                tip: 'The Metre Kaapi',
                detail: 'The traditional "metre kaapi" technique involves pouring coffee between the tumbler and davara from a height of about a metre to cool it and create a beautiful froth.',
              },
              {
                tip: 'Cleaning Your Filter',
                detail: 'Rinse your brass filter with hot water after each use. Once a week, boil it in water with a pinch of baking soda to remove coffee oils.',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.tip} delay={(i % 2) * 0.1}>
                <div className="bg-dark-brown border border-white/5 p-6 hover:border-amber/20 transition-colors duration-300">
                  <h4 className="font-display text-lg text-amber mb-2">{item.tip}</h4>
                  <p className="font-sans text-sm text-off-white/60 leading-relaxed">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Methods Comparison */}
      <section className="bg-dark-brown py-20 px-6" id="methods">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
                Method Guide
              </p>
              <h2 className="font-display text-4xl text-off-white font-light">
                Traditional Filter vs Other Methods
              </h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            {methods.map((method, i) => (
              <ScrollReveal key={method.name} delay={i * 0.1}>
                <div className={`border p-6 relative ${method.recommended ? 'border-amber/40 bg-amber/5' : 'border-white/5'}`}>
                  {method.recommended && (
                    <span className="absolute top-3 right-3 font-sans text-[10px] tracking-widest uppercase text-espresso bg-amber px-2 py-0.5">
                      Recommended
                    </span>
                  )}
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <h3 className="font-display text-xl text-off-white mb-1">{method.name}</h3>
                      <p className="font-sans text-sm text-off-white/60 leading-relaxed">{method.verdict}</p>
                    </div>
                    <div className="flex gap-6 shrink-0">
                      <div className="text-center">
                        <p className="font-display text-2xl text-amber">{method.time}</p>
                        <p className="font-sans text-[10px] uppercase tracking-wider text-off-white/40">Time</p>
                      </div>
                      <div className="text-center">
                        <p className="font-display text-2xl text-amber">{method.difficulty}</p>
                        <p className="font-sans text-[10px] uppercase tracking-wider text-off-white/40">Difficulty</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Download Guide CTA */}
      <section className="bg-espresso py-20 px-6 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl text-off-white font-light mb-4">
            Get the Full Guide
          </h2>
          <p className="font-sans text-sm text-off-white/60 mb-8 max-w-md mx-auto">
            Download our complete brewing guide as a beautifully designed PDF — perfect to keep in your kitchen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary">
              <Download size={14} className="mr-2 inline" />
              Download Guide (PDF)
            </Button>
            <Button variant="ghost" href="/shop">
              Shop Now
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
