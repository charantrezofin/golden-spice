import ProductMockup from './ProductMockup';
import { heroHighlights } from '../data/site';

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-cream-gradient" />
      <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-turmeric/40 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-forest/15 blur-3xl" />
      <div className="absolute inset-0 -z-10 grain" />

      <div className="max-shell container-px grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="animate-fade-up">
          <span className="chip mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            Naturally Grown · Made in India
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-brown leading-[1.05]">
            High-Curcumin Turmeric,
            <br />
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              Enhanced with Black Pepper
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-brown/75 leading-relaxed">
            A natural daily-use blend made for cooking, golden milk, tea, and everyday wellness routines —
            crafted with high-curcumin turmeric and black pepper to support better curcumin absorption.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => scrollTo('#product')} className="btn-primary">
              Buy Now
              <Arrow />
            </button>
            <button onClick={() => scrollTo('#benefits')} className="btn-outline">
              Explore Benefits
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {heroHighlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl bg-white/70 backdrop-blur ring-1 ring-brown/10 px-3 py-3 text-center shadow-sm"
              >
                <div className="grid place-items-center h-8 w-8 mx-auto mb-1.5 rounded-full bg-gold-gradient text-white">
                  <HighlightIcon name={h.icon} />
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-brown leading-tight">
                  {h.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-in">
          <ProductMockup />
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function HighlightIcon({ name }: { name: string }) {
  const props = {
    width: 14,
    height: 14,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  if (name === 'sparkle')
    return (
      <svg {...props}>
        <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" />
      </svg>
    );
  if (name === 'leaf')
    return (
      <svg {...props}>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2c1 2.6 0 4-3.5 7s-7 4.6-9.5 5" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6" />
      </svg>
    );
  if (name === 'box')
    return (
      <svg {...props}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.27 6.96 12 12l8.73-5.04" />
        <path d="M12 22V12" />
      </svg>
    );
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}
