import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function CartDrawer() {
  const { items, isOpen, close, setQuantity, removeItem, subtotal, totalCount, clear } = useCart();
  const { showToast } = useToast();
  const [checkingOut, setCheckingOut] = useState(false);

  const handleCheckout = () => {
    setCheckingOut(true);
  };

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[55] h-full w-full sm:max-w-md bg-cream shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <header className="flex items-center justify-between px-6 py-5 border-b border-brown/10">
          <div>
            <h3 className="font-display text-2xl text-brown">Your Cart</h3>
            <p className="text-xs text-brown/60">
              {totalCount === 0
                ? 'Your cart is empty'
                : `${totalCount} item${totalCount > 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={close}
            className="grid h-10 w-10 place-items-center rounded-full bg-white ring-1 ring-brown/10 text-brown hover:bg-cream"
            aria-label="Close cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <EmptyCart onClose={close} />
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-brown/10"
                >
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cream to-turmeric ring-1 ring-brown/10">
                    <span className="text-2xl">🌿</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h4 className="font-semibold text-brown leading-tight">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-brown/40 hover:text-charcoal text-xs"
                        aria-label="Remove"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="text-xs text-brown/60 mt-0.5">{item.packSize}</div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full ring-1 ring-brown/15 bg-cream/60">
                        <button
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          className="grid h-8 w-8 place-items-center text-brown rounded-l-full"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-semibold text-brown">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          className="grid h-8 w-8 place-items-center text-brown rounded-r-full"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-lg text-brown">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-brown/10 bg-white/60 px-6 py-5 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-brown/70">Subtotal</span>
              <span className="font-display text-2xl text-brown">₹{subtotal}</span>
            </div>
            <p className="text-[11px] text-brown/50">
              Shipping and taxes calculated at checkout.
            </p>

            {checkingOut ? (
              <div className="rounded-2xl bg-cream ring-1 ring-brown/10 p-5 text-center space-y-3">
                <div className="text-3xl">🛒</div>
                <h4 className="font-display text-lg text-brown">
                  Checkout & payment integration coming soon.
                </h4>
                <p className="text-xs text-brown/60">
                  This is a demo build. We’ll connect a real payment gateway in production.
                </p>
                <button
                  onClick={() => {
                    setCheckingOut(false);
                    clear();
                    close();
                    showToast('Demo order placed. Thank you!');
                  }}
                  className="btn-dark w-full"
                >
                  Got it
                </button>
              </div>
            ) : (
              <button onClick={handleCheckout} className="btn-primary w-full">
                Checkout
              </button>
            )}
          </footer>
        )}
      </aside>
    </>
  );
}

function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center text-center py-16">
      <div className="grid h-20 w-20 place-items-center rounded-full bg-white ring-1 ring-brown/10 text-3xl">
        🌿
      </div>
      <h4 className="mt-5 font-display text-xl text-brown">Your cart is feeling light.</h4>
      <p className="mt-2 text-sm text-brown/60 max-w-xs">
        Add a pack of Shyamala Turmeric + Black Pepper to start your daily wellness routine.
      </p>
      <button
        onClick={() => {
          onClose();
          setTimeout(() => {
            document.querySelector('#product')?.scrollIntoView({ behavior: 'smooth' });
          }, 200);
        }}
        className="btn-primary mt-6"
      >
        Shop now
      </button>
    </div>
  );
}
