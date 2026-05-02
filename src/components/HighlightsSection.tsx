import { highlights, type Highlight } from '../data/highlights';

export default function HighlightsSection() {
  return (
    <section id="benefits" className="section relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream to-[#FBE9C2]/40" />
      <div className="max-shell container-px">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">What Sets it Apart</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
            What makes Shyamala different
          </h2>
          <p className="mt-4 text-brown/70">
            A thoughtfully crafted blend that brings together tradition, sourcing, and simple science —
            in a pack made for daily Indian kitchens.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {highlights.map((h) => (
            <HighlightCard key={h.title} item={h} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightCard({ item }: { item: Highlight }) {
  return (
    <div className="card p-7 hover:-translate-y-1 hover:shadow-card transition-all duration-300">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-gradient text-white shadow-soft">
        <Icon name={item.icon} />
      </div>
      <h3 className="mt-5 text-xl font-display text-brown">{item.title}</h3>
      <p className="mt-2 text-sm text-brown/70 leading-relaxed">{item.description}</p>
    </div>
  );
}

function Icon({ name }: { name: Highlight['icon'] }) {
  const p = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'curcumin':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
        </svg>
      );
    case 'pepper':
      return (
        <svg {...p}>
          <circle cx="12" cy="14" r="6" />
          <path d="M12 8V4M9 4h6" />
        </svg>
      );
    case 'leaf':
      return (
        <svg {...p}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2c1 2.6 0 4-3.5 7s-7 4.6-9.5 5" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg {...p}>
          <path d="M3 11h18l-1.5 9a2 2 0 0 1-2 1.7H6.5A2 2 0 0 1 4.5 20L3 11z" />
          <path d="M5 11V8a7 7 0 0 1 14 0v3" />
          <path d="M9 6v2M15 6v2" />
        </svg>
      );
    case 'pack':
      return (
        <svg {...p}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <path d="M3.27 6.96 12 12l8.73-5.04M12 22V12" />
        </svg>
      );
    case 'india':
      return (
        <svg {...p}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
  }
}
