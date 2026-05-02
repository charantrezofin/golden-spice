import { useState } from 'react';
import { faqs } from '../data/faqs';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="max-shell container-px">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
              Questions, answered.
            </h2>
            <p className="mt-4 text-brown/70 leading-relaxed">
              Everything you might want to know about how Shyamala fits into your kitchen and routine.
            </p>
          </div>

          <div className="divide-y divide-brown/10 rounded-3xl bg-white/70 ring-1 ring-brown/10 backdrop-blur shadow-soft">
            {faqs.map((f, i) => {
              const open = openIdx === i;
              return (
                <div key={i}>
                  <button
                    onClick={() => setOpenIdx(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-semibold text-brown text-base sm:text-lg">{f.q}</span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-brown transition-transform ${
                        open ? 'rotate-45' : ''
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid overflow-hidden transition-all duration-300 ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0">
                      <p className="px-6 pb-6 -mt-1 text-brown/75 leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
