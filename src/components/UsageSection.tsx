import { usageCards } from '../data/usage';

export default function UsageSection() {
  return (
    <section id="usage" className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#FBE9C2]/40 via-cream to-cream" />
      <div className="max-shell container-px">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-end">
          <div>
            <span className="eyebrow">Daily Routine</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
              How to use Shyamala every day
            </h2>
          </div>
          <p className="text-brown/75 leading-relaxed">
            Built for the Indian kitchen and the modern wellness routine. A spoon in your dal,
            a pinch in your golden milk, or a quiet morning ritual with warm water — all in one pack.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {usageCards.map((u) => (
            <div
              key={u.title}
              className="card p-7 flex flex-col gap-3 hover:-translate-y-1 transition-transform"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cream to-turmeric/40 ring-1 ring-brown/10 text-3xl">
                <span aria-hidden>{u.emoji}</span>
              </div>
              <h3 className="font-display text-xl text-brown">{u.title}</h3>
              <p className="text-sm text-brown/70 leading-relaxed">{u.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-3xl mx-auto rounded-2xl bg-white/70 ring-1 ring-brown/10 px-5 py-4 text-sm text-brown/70 text-center">
          <span className="font-semibold text-brown">Note: </span>
          Use moderately as part of a balanced diet. People with medical conditions, pregnancy,
          liver concerns, or those on medication should consult a healthcare professional before regular high intake.
        </div>
      </div>
    </section>
  );
}
