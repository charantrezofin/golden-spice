import { useState, type FormEvent } from 'react';
import { useToast } from '../context/ToastContext';

export default function ContactSection() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      showToast('Thank you. We’ll contact you soon.');
      setForm({ name: '', email: '', phone: '', message: '' });
      setSending(false);
    }, 600);
  };

  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#FBE9C2]/40 to-cream" />
      <div className="max-shell container-px">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-brown leading-tight">
              Have a question? We’re here to help.
            </h2>
            <p className="mt-4 text-brown/70 leading-relaxed max-w-md">
              Reach out for bulk orders, distributor enquiries, or anything you’d like to know about
              Shyamala Turmeric + Black Pepper.
            </p>

            <div className="mt-8 space-y-4">
              <ContactRow
                title="Brand"
                value="The Golden Spice Products"
              />
              <ContactRow
                title="Location"
                value="Hyderabad, India"
              />
              <ContactRow
                title="Email"
                value="hello@shyamala.demo"
              />
            </div>
          </div>

          <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-4">
            <Field
              label="Name"
              type="text"
              required
              value={form.name}
              onChange={(v) => update('name', v)}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Email"
                type="email"
                required
                value={form.email}
                onChange={(v) => update('email', v)}
              />
              <Field
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={(v) => update('phone', v)}
              />
            </div>
            <Field
              label="Message"
              type="textarea"
              required
              value={form.message}
              onChange={(v) => update('message', v)}
            />
            <button
              type="submit"
              disabled={sending}
              className="btn-primary w-full disabled:opacity-60"
            >
              {sending ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white/70 ring-1 ring-brown/10 px-5 py-4 backdrop-blur">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient text-white">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-brown/60 font-semibold">
          {title}
        </div>
        <div className="text-base font-medium text-brown">{value}</div>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea';
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
};

function Field({ label, type, value, onChange, required }: FieldProps) {
  const baseCls =
    'w-full rounded-xl border border-brown/15 bg-white px-4 py-3 text-sm text-brown placeholder:text-brown/40 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition';
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-brown/70">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      {type === 'textarea' ? (
        <textarea
          required={required}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseCls}
          placeholder="Tell us what you’re looking for…"
        />
      ) : (
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseCls}
          placeholder={
            type === 'email'
              ? 'you@example.com'
              : type === 'tel'
              ? '+91 90000 00000'
              : 'Your name'
          }
        />
      )}
    </label>
  );
}
