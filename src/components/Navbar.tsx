import { useEffect, useState } from 'react';
import { navLinks } from '../data/site';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/85 backdrop-blur-xl shadow-soft border-b border-brown/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-shell container-px flex h-16 sm:h-20 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-gradient text-white font-display font-bold shadow-soft">
            S
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl text-brown">
              The Golden Spice
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-brown/60">
              Co.
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleLink(l.href);
              }}
              className="text-sm font-medium text-brown/80 hover:text-brown transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={open}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-white/80 ring-1 ring-brown/10 shadow-sm hover:bg-white transition"
            aria-label="Open cart"
          >
            <CartIcon />
            {totalCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-charcoal px-1 text-[10px] font-bold text-cream">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => handleLink('#product')}
            className="hidden sm:inline-flex btn-primary !py-2.5 !px-5 text-xs"
          >
            Buy Now
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full bg-white/80 ring-1 ring-brown/10"
            aria-label="Menu"
          >
            <Hamburger open={mobileOpen} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="container-px max-shell pb-4 pt-2 flex flex-col gap-1 bg-cream/95 backdrop-blur">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleLink(l.href);
              }}
              className="rounded-xl px-4 py-3 text-base font-medium text-brown hover:bg-white/70"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => handleLink('#product')}
            className="btn-primary mt-2"
          >
            Buy Now
          </button>
        </div>
      </div>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brown">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
    </svg>
  );
}

function Hamburger({ open }: { open: boolean }) {
  return (
    <div className="relative h-4 w-5">
      <span
        className={`absolute left-0 top-0 h-0.5 w-full rounded bg-brown transition-transform ${
          open ? 'translate-y-1.5 rotate-45' : ''
        }`}
      />
      <span
        className={`absolute left-0 top-1.5 h-0.5 w-full rounded bg-brown transition-opacity ${
          open ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <span
        className={`absolute left-0 top-3 h-0.5 w-full rounded bg-brown transition-transform ${
          open ? '-translate-y-1.5 -rotate-45' : ''
        }`}
      />
    </div>
  );
}
