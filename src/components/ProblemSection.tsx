const steps = [
  {
    title: 'Turmeric contains curcumin',
    description:
      'Curcumin is the natural compound in turmeric valued for its antioxidant properties.',
    color: 'bg-turmeric',
    label: '01',
  },
  {
    title: 'Curcumin has low absorption',
    description:
      'On its own, curcumin is poorly absorbed by the body during regular consumption.',
    color: 'bg-brown/80',
    label: '02',
  },
  {
    title: 'Black pepper supports bioavailability',
    description:
      'Piperine in black pepper has been studied for improving curcumin absorption.',
    color: 'bg-charcoal',
    label: '03',
  },
];

export default function ProblemSection() {
  return (
    <section className="section relative">
      <div className="max-shell container-px">
        <div className="max-w-3xl">
          <span className="eyebrow">The Curcumin Problem</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
            Plain turmeric is powerful, but curcumin is hard to absorb.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-brown/75 leading-relaxed">
            Turmeric has been part of Indian kitchens and wellness traditions for generations.
            Its key natural compound, curcumin, is valued for its natural antioxidant properties.
            But curcumin on its own has poor absorption. That is why Shyamala combines turmeric
            with black pepper, a natural source of piperine.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5 lg:gap-6">
          {steps.map((s, i) => (
            <div
              key={s.label}
              className="card p-7 relative overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className={`absolute -top-6 -right-6 h-24 w-24 rounded-full ${s.color} opacity-15 group-hover:opacity-25 transition`} />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`grid h-9 w-9 place-items-center rounded-full ${s.color} text-cream text-xs font-bold tracking-wider`}>
                    {s.label}
                  </span>
                  {i < steps.length - 1 && (
                    <div className="hidden md:flex flex-1 items-center text-brown/30">
                      <div className="h-px flex-1 bg-current" />
                    </div>
                  )}
                </div>
                <h3 className="text-xl text-brown font-display">{s.title}</h3>
                <p className="mt-2 text-sm text-brown/70 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
