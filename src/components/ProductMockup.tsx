type Props = { className?: string };

export default function ProductMockup({ className = '' }: Props) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-6 rounded-[3rem] bg-gold-gradient opacity-20 blur-2xl" />
      <div className="relative aspect-[3/4] w-full max-w-sm mx-auto rounded-[2rem] bg-gradient-to-br from-[#FBE9C2] via-[#F4B63F] to-[#B57A12] p-6 shadow-card overflow-hidden">
        {/* Decorative grain */}
        <div className="absolute inset-0 opacity-30 mix-blend-multiply" style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.6), transparent 40%), radial-gradient(circle at 80% 80%, rgba(75,46,31,0.25), transparent 50%)',
        }} />

        {/* Pack body */}
        <div className="relative h-full w-full rounded-2xl bg-gradient-to-b from-cream via-[#FBE9C2] to-[#F4B63F] ring-1 ring-brown/10 shadow-inner flex flex-col justify-between p-5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.25em] text-brown/70 uppercase">
              The Golden Spice Co.
            </span>
            <span className="rounded-full bg-charcoal/90 px-2 py-0.5 text-[10px] font-semibold text-cream">
              100g
            </span>
          </div>

          <div className="flex flex-col items-center text-center gap-2">
            <div className="text-[11px] font-medium uppercase tracking-[0.3em] text-brown/70">
              Premium Blend
            </div>
            <h3 className="font-display text-3xl sm:text-4xl leading-tight text-brown">
              Shyamala
            </h3>
            <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brown/80">
              Turmeric · Black Pepper
            </div>

            {/* Ingredient illustration */}
            <div className="my-3 flex items-center justify-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gold shadow-inner ring-2 ring-white/60" />
              <span className="text-brown/60 text-sm">+</span>
              <div className="h-7 w-7 rounded-full bg-charcoal shadow-inner ring-2 ring-white/60" />
            </div>

            <div className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-brown ring-1 ring-brown/10">
              5.39% Curcumin
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 text-center">
            <div className="rounded-lg bg-white/60 px-1 py-1.5 text-[9px] font-medium text-brown/80">
              Cooking
            </div>
            <div className="rounded-lg bg-white/60 px-1 py-1.5 text-[9px] font-medium text-brown/80">
              Golden Milk
            </div>
            <div className="rounded-lg bg-white/60 px-1 py-1.5 text-[9px] font-medium text-brown/80">
              Tea
            </div>
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <div className="absolute -left-4 top-10 hidden md:block animate-float">
        <div className="rounded-2xl bg-white/95 px-4 py-2.5 shadow-soft ring-1 ring-brown/10">
          <div className="text-[10px] uppercase tracking-widest text-gold font-semibold">
            High Curcumin
          </div>
          <div className="text-sm font-semibold text-brown">5.39%</div>
        </div>
      </div>
      <div className="absolute -right-2 bottom-12 hidden md:block animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="rounded-2xl bg-white/95 px-4 py-2.5 shadow-soft ring-1 ring-brown/10">
          <div className="text-[10px] uppercase tracking-widest text-forest font-semibold">
            Black Pepper
          </div>
          <div className="text-sm font-semibold text-brown">+ Piperine</div>
        </div>
      </div>
    </div>
  );
}
