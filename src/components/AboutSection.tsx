export default function AboutSection() {
  return (
    <section className="section relative overflow-hidden">
      <div className="max-shell container-px">
        <div className="relative card overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-gradient opacity-20 blur-3xl" />
          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <div>
              <span className="eyebrow">About Shyamala</span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
                Rooted in tradition.
                <br />
                Refined with science.
              </h2>
              <p className="mt-5 text-base text-brown/75 leading-relaxed max-w-xl">
                Shyamala Turmeric + Black Pepper is created by The Golden Spice Products,
                Hyderabad, with a simple purpose: to make turmeric more useful for daily life.
                By combining high-curcumin turmeric with black pepper, Shyamala brings together
                Indian kitchen tradition and modern bioavailability science in one easy-to-use blend.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
                <Stat value="5.39%" label="Curcumin" />
                <Stat value="100g" label="Pack" />
                <Stat value="2-in-1" label="Blend" />
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-turmeric via-gold to-brown p-1 shadow-card">
                <div className="h-full w-full rounded-[1.4rem] bg-cream/90 grid place-items-center text-center px-8">
                  <div>
                    <div className="font-display text-4xl text-brown leading-tight">
                      “A daily spoon
                      <br />
                      of tradition,
                      <br />
                      improved with science.”
                    </div>
                    <div className="mt-5 text-xs uppercase tracking-[0.3em] text-brown/60">
                      The Shyamala Promise
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/70 ring-1 ring-brown/10 px-4 py-4 text-center backdrop-blur">
      <div className="font-display text-2xl text-brown">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-brown/60 mt-1">{label}</div>
    </div>
  );
}
