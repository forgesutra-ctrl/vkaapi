import ScrollReveal from '@/components/animations/ScrollReveal';
import Button from '@/components/ui/Button';
import { Leaf, Heart, Globe } from 'lucide-react';

const timeline = [
  {
    year: '2019',
    title: 'The Coorg Connection',
    description:
      'It begins in the mist-covered hills of Coorg (Kodagu), Karnataka. Our founder, visiting family, rediscovers the magic of authentic South Indian filter kaapi — and wonders why nobody in London is serving it right.',
  },
  {
    year: '2022',
    title: 'VKaapi Launches in London',
    description:
      'After years of sourcing, blending, and tasting, VKaapi officially launches in the UK. The first 250g packs sell out within a week. The diaspora has found its kaapi.',
  },
  {
    year: '2023',
    title: 'Ships to the US',
    description:
      'Requests from the South Indian community in New York, Chicago, and San Jose are too many to ignore. VKaapi begins shipping to the United States.',
  },
  {
    year: '2024',
    title: '10,000 Happy Cups',
    description:
      'A milestone worth celebrating: over 10,000 cups of VKaapi have been brewed in homes across the UK and USA. Every cup tells a story of home.',
  },
];

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-dark-brown overflow-hidden pt-16">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, #2A1A0A 0%, #0D0906 70%)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="font-display text-[20vw] font-light text-white/[0.03]">STORY</span>
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <ScrollReveal>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-4">
              Who We Are
            </p>
            <h1 className="font-display text-6xl md:text-8xl text-off-white font-light mb-6">
              Our Story
            </h1>
            <p className="font-display text-xl md:text-2xl italic text-cream/70 leading-relaxed">
              &ldquo;Filter coffee is not just a drink. It&apos;s a ritual, a memory, a homecoming in a cup.&rdquo;
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Opening narrative */}
      <section className="bg-espresso py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <p className="font-sans text-base md:text-lg text-off-white/70 leading-loose mb-6">
              There is something profoundly comforting about South Indian filter coffee. It is the sound of steel-on-steel as the tumbler meets the davara. The smell that fills the kitchen before anyone else is awake. The unhurried ritual of waiting for the decoction to drip through.
            </p>
            <p className="font-sans text-base md:text-lg text-off-white/70 leading-loose mb-6">
              For millions of South Indians living abroad, that comfort — that piece of home — is exactly what VKaapi was created to deliver.
            </p>
            <p className="font-sans text-base md:text-lg text-off-white/70 leading-loose">
              We are a small, passionate brand built by and for the South Indian diaspora in the UK and USA. Every product we make is a love letter to the culture, the mornings, and the flavour of home.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-dark-brown py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
                Our Journey
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-off-white font-light">
                From Coorg to Your Cup
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-12 md:left-1/2 top-0 bottom-0 w-px bg-amber/15 -translate-x-1/2" />

            <div className="space-y-16">
              {timeline.map((item, i) => (
                <ScrollReveal key={item.year} delay={i * 0.1}>
                  <div className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Year bubble */}
                    <div className="absolute left-12 md:left-1/2 -translate-x-1/2 w-6 h-6 bg-amber rounded-full border-2 border-espresso top-1" />

                    {/* Content */}
                    <div className={`md:w-1/2 pl-24 md:pl-0 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                      <span className="font-display text-4xl text-amber/30 font-light block mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-display text-2xl text-off-white mb-3">{item.title}</h3>
                      <p className="font-sans text-sm text-off-white/60 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Filter Coffee */}
      <section className="bg-espresso py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
                Cultural Roots
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-off-white font-light">
                Why Filter Coffee?
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={0.1}>
              <div className="border border-white/5 p-8 hover:border-amber/20 transition-colors duration-300">
                <p className="font-sans text-sm text-off-white/70 leading-loose">
                  South Indian filter coffee — known as &ldquo;kaapi&rdquo; in Tamil and Telugu — is unlike any other coffee tradition in the world. It is a slow process: the dark decoction drips through a traditional brass filter over 10-15 minutes, concentrating the flavour into something rich and complex.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="border border-white/5 p-8 hover:border-amber/20 transition-colors duration-300">
                <p className="font-sans text-sm text-off-white/70 leading-loose">
                  Mixed with hot, creamy milk and a touch of sugar, it becomes something transcendent. Not bitter like espresso, not weak like drip coffee — just perfectly balanced, deeply aromatic, and unmistakably South Indian. It is a daily ritual for millions.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="bg-dark-brown py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-3">
                Our Commitment
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-off-white font-light">
                Our Promise
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Leaf,
                title: 'Sustainably Sourced',
                description:
                  'We source directly from estates in Coorg that practice shade-grown, eco-friendly farming. Good for the planet, great for the cup.',
              },
              {
                icon: Heart,
                title: 'Farmer Relationships',
                description:
                  'We maintain direct, fair relationships with our farmers. Every bag you buy helps support a family in the Coorg hills.',
              },
              {
                icon: Globe,
                title: 'Authentic Always',
                description:
                  'We never compromise on the traditional blend. 80% coffee, 20% chicory — the way it has always been, the way it should always be.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={i * 0.1}>
                  <div className="bg-espresso border border-white/5 p-8 hover:border-amber/20 transition-colors duration-300">
                    <div className="w-10 h-10 border border-amber/30 flex items-center justify-center mb-6">
                      <Icon size={16} className="text-amber" />
                    </div>
                    <h3 className="font-display text-xl text-off-white mb-3">{item.title}</h3>
                    <p className="font-sans text-sm text-off-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-espresso py-20 px-6 text-center">
        <ScrollReveal>
          <h2 className="font-display text-4xl text-off-white font-light mb-4">
            Taste Our Story
          </h2>
          <p className="font-sans text-sm text-off-white/60 mb-8 max-w-md mx-auto">
            The best way to understand VKaapi is to brew a cup. Your first sip will tell you everything.
          </p>
          <Button href="/shop" variant="primary">
            Shop Now
          </Button>
        </ScrollReveal>
      </section>
    </>
  );
}
