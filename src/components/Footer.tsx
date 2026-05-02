const productLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Product', href: '#product' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Usage', href: '#usage' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const policyLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Shipping Policy', href: '#' },
  { label: 'Refund Policy', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative bg-brown text-cream/90">
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{
        backgroundImage:
          'radial-gradient(circle at 10% 0%, rgba(244,182,63,0.18), transparent 40%), radial-gradient(circle at 90% 100%, rgba(63,107,58,0.18), transparent 40%)',
      }} />
      <div className="relative max-shell container-px py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-gradient text-white font-display font-bold">
                S
              </span>
              <span className="font-display text-2xl text-cream">Shyamala</span>
            </div>
            <p className="mt-5 max-w-md text-sm text-cream/70 leading-relaxed">
              A natural daily-use turmeric blend with black pepper, made by The Golden Spice Products,
              Hyderabad. Crafted for everyday cooking, beverages, and balanced wellness routines.
            </p>
          </div>

          <FooterCol title="Explore" items={productLinks} />
          <FooterCol title="Policies" items={policyLinks} />
        </div>

        <div className="mt-14 pt-8 border-t border-cream/10">
          <p className="text-xs text-cream/60 leading-relaxed max-w-3xl">
            <span className="font-semibold text-cream">Disclaimer: </span>
            This product is a food/spice product and is not intended to diagnose, treat, cure, or
            prevent any disease. Please consult a healthcare professional if you are pregnant, on
            medication, or have a medical condition.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-cream/50">
            <span>© {new Date().getFullYear()} The Golden Spice Products. All rights reserved.</span>
            <span>Made in Hyderabad, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#') && href !== '#') {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-widest text-cream">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <a
              href={i.href}
              onClick={(e) => handleClick(e, i.href)}
              className="text-cream/70 hover:text-gold transition"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
