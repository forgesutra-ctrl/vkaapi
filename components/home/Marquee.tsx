const text =
  '80% Arabica & Robusta · Sourced from Coorg · Delivered UK & USA · Brass Filters · Chicory Blends · South Indian Snacks · Taste the Tradition · ';

export default function Marquee() {
  return (
    <div className="bg-espresso border-y border-white/5 py-4 overflow-hidden">
      <div
        className="flex gap-0 whitespace-nowrap"
        style={{ animation: 'marquee 25s linear infinite' }}
      >
        {[...Array(2)].map((_, i) => (
          <span
            key={i}
            className="font-sans text-[10px] tracking-[0.25em] uppercase text-cream/60 shrink-0"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
