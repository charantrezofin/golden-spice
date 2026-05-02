import { useState } from 'react';
import ProductMockup from './ProductMockup';
import { product } from '../data/site';
import { useCart } from '../context/CartContext';

const trustPoints = [
  'Secure checkout',
  'Fast delivery',
  'Freshly packed',
  'Quality checked',
  'Made in India',
];

export default function BuySection() {
  const { addItem, open } = useCart();
  const [qty, setQty] = useState(1);

  const handleBuyNow = () => {
    addItem(qty);
    open();
  };

  return (
    <section id="product" className="section relative">
      <div className="absolute inset-0 -z-10 bg-cream" />
      <div className="max-shell container-px">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <ProductMockup />
          </div>

          <div className="order-1 lg:order-2">
            <span className="eyebrow">Buy Online</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
              Buy Shyamala Turmeric + Black Pepper
            </h2>
            <p className="mt-4 text-brown/70 leading-relaxed">
              A 100g pack of high-curcumin turmeric powder, blended with black pepper.
              Crafted for daily Indian cooking, golden milk, tea, and balanced wellness routines.
            </p>

            <div className="mt-8 card p-6 sm:p-7">
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <div>
                  <h3 className="font-display text-2xl text-brown">{product.name}</h3>
                  <div className="text-sm text-brown/60 mt-1">
                    {product.packSize} · {product.form} · {product.curcumin} curcumin
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-display text-brown">
                    {product.currency}{product.price}
                  </span>
                  <span className="text-sm text-brown/50 line-through">₹249</span>
                </div>
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-brown/80">
                <li className="flex items-center gap-2">
                  <Tick /> Turmeric powder
                </li>
                <li className="flex items-center gap-2">
                  <Tick /> Black pepper
                </li>
                <li className="flex items-center gap-2">
                  <Tick /> Daily wellness use
                </li>
                <li className="flex items-center gap-2">
                  <Tick /> Cooking + beverages
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-4">
                <span className="text-sm font-medium text-brown/70">Quantity</span>
                <div className="flex items-center rounded-full ring-1 ring-brown/15 bg-white">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-10 w-10 place-items-center text-brown hover:bg-cream rounded-l-full"
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-semibold text-brown">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    className="grid h-10 w-10 place-items-center text-brown hover:bg-cream rounded-r-full"
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
                <span className="ml-auto text-sm text-brown/60">
                  Subtotal: <span className="font-semibold text-brown">₹{qty * product.price}</span>
                </span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button onClick={() => addItem(qty)} className="btn-outline flex-1">
                  Add to Cart
                </button>
                <button onClick={handleBuyNow} className="btn-primary flex-1">
                  Buy Now
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {trustPoints.map((t) => (
                <span key={t} className="chip">
                  <Tick small /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tick({ small = false }: { small?: boolean }) {
  return (
    <svg
      width={small ? 12 : 16}
      height={small ? 12 : 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-forest"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
