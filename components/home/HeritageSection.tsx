'use client';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function HeritageSection() {
  return (
    <section className="bg-dark-brown py-24 px-6 overflow-hidden relative">
      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[20vw] font-light text-white/[0.02] whitespace-nowrap">
          KAAPI
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: SVG World Map */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 bg-espresso border border-white/5 p-8 relative overflow-hidden">
                {/* Simplified world map SVG */}
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Ocean background */}
                  <rect width="400" height="300" fill="#0D0906" />

                  {/* Simplified continents */}
                  {/* Europe */}
                  <path
                    d="M160 60 L180 55 L200 60 L205 80 L185 90 L165 85 Z"
                    fill="#1A1008"
                    stroke="#C8862A"
                    strokeWidth="0.5"
                    strokeOpacity="0.3"
                  />
                  {/* Africa */}
                  <path
                    d="M170 95 L195 90 L205 110 L200 150 L185 165 L165 155 L155 130 L158 110 Z"
                    fill="#1A1008"
                    stroke="#C8862A"
                    strokeWidth="0.5"
                    strokeOpacity="0.3"
                  />
                  {/* India — highlighted */}
                  <path
                    d="M240 90 L260 85 L270 100 L265 125 L250 140 L235 125 L230 105 Z"
                    fill="#9B4A1F"
                    fillOpacity="0.5"
                    stroke="#C8862A"
                    strokeWidth="1"
                  />
                  {/* Americas */}
                  <path
                    d="M60 60 L85 55 L90 80 L80 110 L65 130 L50 120 L45 95 Z"
                    fill="#1A1008"
                    stroke="#C8862A"
                    strokeWidth="0.5"
                    strokeOpacity="0.3"
                  />
                  {/* South America */}
                  <path
                    d="M75 140 L95 135 L100 165 L85 195 L65 185 L60 160 Z"
                    fill="#1A1008"
                    stroke="#C8862A"
                    strokeWidth="0.5"
                    strokeOpacity="0.3"
                  />

                  {/* India dot */}
                  <circle cx="252" cy="112" r="4" fill="#C8862A">
                    <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                  </circle>

                  {/* London dot */}
                  <circle cx="175" cy="68" r="3" fill="#C8862A">
                    <animate attributeName="r" values="3;5;3" dur="2s" begin="0.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="1;0.5;1" dur="2s" begin="0.5s" repeatCount="indefinite" />
                  </circle>

                  {/* New York dot */}
                  <circle cx="80" cy="75" r="3" fill="#C8862A">
                    <animate attributeName="r" values="3;5;3" dur="2s" begin="1s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="1;0.5;1" dur="2s" begin="1s" repeatCount="indefinite" />
                  </circle>

                  {/* Animated route: India to London */}
                  <path
                    d="M252 112 Q210 50 175 68"
                    stroke="#C8862A"
                    strokeWidth="1"
                    strokeOpacity="0.6"
                    strokeDasharray="80"
                    fill="none"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="80;0;80"
                      dur="4s"
                      repeatCount="indefinite"
                    />
                  </path>

                  {/* Route: London to New York */}
                  <path
                    d="M175 68 Q128 40 80 75"
                    stroke="#C8862A"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                    strokeDasharray="80"
                    fill="none"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="80;0;80"
                      dur="4s"
                      begin="2s"
                      repeatCount="indefinite"
                    />
                  </path>

                  {/* Labels */}
                  <text x="248" y="155" fill="#C8862A" fontSize="7" textAnchor="middle" fontFamily="serif">
                    Coorg
                  </text>
                  <text x="175" y="62" fill="#F0EAD6" fontSize="7" textAnchor="middle" fontFamily="serif" opacity="0.8">
                    London
                  </text>
                  <text x="80" y="68" fill="#F0EAD6" fontSize="7" textAnchor="middle" fontFamily="serif" opacity="0.8">
                    New York
                  </text>
                </svg>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Text */}
          <ScrollReveal direction="right" delay={0.2}>
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-amber mb-4">
                From Source to Cup
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-off-white font-light mb-6 leading-tight">
                Where Heritage<br />Meets Home
              </h2>
              <blockquote className="border-l-2 border-amber pl-6 mb-8">
                <p className="font-display text-xl italic text-cream/80 leading-relaxed">
                  &ldquo;Filter coffee is not just a drink. It&apos;s a ritual, a memory, a homecoming in a cup.&rdquo;
                </p>
              </blockquote>
              <p className="font-sans text-sm text-off-white/60 leading-relaxed mb-6">
                VKaapi was born from a simple desire: to bring the authentic, soul-warming kaapi of South Indian homes to the South Indian diaspora across the UK and USA. Every pack we send carries the flavour of tradition.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mt-8">
                {[
                  { value: '10,000+', label: 'Happy Cups' },
                  { value: '2', label: 'Countries' },
                  { value: '1', label: 'Authentic Blend' },
                  { value: '2022', label: 'Founded' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl text-amber">{stat.value}</p>
                    <p className="font-sans text-xs tracking-widest uppercase text-off-white/40 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
