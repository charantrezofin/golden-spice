import { testimonials } from '../data/testimonials';

export default function TestimonialsSection() {
  return (
    <section className="section relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream to-[#FBE9C2]/40" />
      <div className="max-shell container-px">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Demo Reviews</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
            Loved by everyday kitchens
          </h2>
          <p className="mt-3 text-brown/60 text-sm">
            Placeholder reviews for the demo build.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="card p-7 flex flex-col h-full hover:-translate-y-1 transition-transform"
            >
              <div className="flex gap-1 mb-4 text-gold">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} />
                ))}
              </div>
              <blockquote className="text-brown/85 leading-relaxed font-display text-lg">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient text-white font-display text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-brown">{t.name}</div>
                  <div className="text-xs text-brown/60">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 15 9l7 .8-5.2 4.7L18.5 22 12 18.3 5.5 22l1.7-7.5L2 9.8 9 9z" />
    </svg>
  );
}
