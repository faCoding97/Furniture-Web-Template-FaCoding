# Furniture.elixflare.com — Next.js 14 + Tailwind + TypeScript (Frontend Only)

Production-ready, minimal brochure/showroom site for a furniture retailer in Port Elizabeth (Gqeberha), South Africa.

## Quickstart
```bash
npm install
npm run dev
# build: npm run build && npm start
```

> **Note:** You may see a **"Next.js outdated"** warning. This is expected due to pinned versions and can be safely ignored.

## Architecture
- App Router (`app/`), server-first.
- Interactive components isolated in `.client.tsx` files.
- All content/theme/routes come from **`data/site.json`** (single source of truth).

**Navbar rule (strict):** Only 3–4 items are rendered (Home, Products, optional About, Contact → `#contact`). Any extras in JSON are ignored.

## Edit Content & Theme
- Update `data/site.json` for:
  - `theme` (CSS variables set on `<body>`), `layout` (container & section spacing), `nav`, `hero`, `valueProps`, `features`, `products`, `testimonials`, `faq`, `contact`, `org`, `routes`.
- Images: replace files in `public/` (e.g., `public/logo/logo.png`, `public/og-image.png`, `public/icons/*`, `public/products/*`).

## Accessibility & Motion
- Sticky header with accessible hamburger.
- Cards use **subtle tilt (1–2°)** + elevation and ring on hover, reduced when `prefers-reduced-motion` is set.
- Reveal-on-scroll uses IntersectionObserver and is disabled for reduced motion.

## Lighthouse Targets
Aim for ≥90 on Performance, SEO, Accessibility, Best Practices. Replace placeholder images with optimized assets for best scores.

## Care & Maintenance Disclaimer
Wood and fabric care vary by climate and usage. Wipe spills immediately; use coasters; keep out of prolonged direct sunlight; follow product-specific care instructions.