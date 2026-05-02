# Shyamala — Turmeric + Black Pepper

A premium, mobile-first React + Vite + TypeScript + Tailwind CSS demo website for **Shyamala Turmeric + Black Pepper**, a 100g high-curcumin turmeric blend by The Golden Spice Products, Hyderabad.

This is a **static demo** for pitching to the brand — no backend, no real payments, no admin panel.

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Static data only (typed arrays)
- Deployable to Vercel

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default: http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push the project to a Git repo (GitHub / GitLab / Bitbucket).
2. Import it into Vercel.
3. Vercel auto-detects Vite — keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

## Project structure

```
src/
├── components/        # Reusable UI sections
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ProductMockup.tsx
│   ├── ProblemSection.tsx
│   ├── HighlightsSection.tsx
│   ├── UsageSection.tsx
│   ├── BuySection.tsx
│   ├── AboutSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── FAQSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── CartDrawer.tsx
├── context/
│   ├── CartContext.tsx    # Frontend-only cart state
│   └── ToastContext.tsx   # Lightweight toast notifications
├── data/                  # Static product / copy data
│   ├── site.ts
│   ├── highlights.ts
│   ├── usage.ts
│   ├── testimonials.ts
│   └── faqs.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Compliance

- No medical or disease cure claims anywhere.
- Uses safe FSSAI-aligned phrases like "supports everyday wellness", "rich in curcumin", "blended with black pepper for better absorption".
- Footer disclaimer included on every page.

## Customization

- Brand colors live in `tailwind.config.js` under `theme.extend.colors` (`gold`, `turmeric`, `cream`, `brown`, `forest`, `charcoal`).
- Product details, price, and pack size live in `src/data/site.ts`.
- All section copy is editable via the corresponding `data/*.ts` files.
