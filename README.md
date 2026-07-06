# Bundle Builder – Security System Configurator

A multi-step home security system bundle builder built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open http://localhost:5173
```

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| TypeScript | ~6 | Type safety |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | v4 | Utility-first styling |
| Zustand | 5 | Global state management |
| Lucide React | latest | Icon library |

## Architecture

```
src/
├── components/
│   ├── Accordion/          # 4-step collapsible builder
│   ├── ProductCard/        # Product display with variant + quantity
│   ├── ReviewPanel/        # Right-hand live summary
│   ├── QuantityStepper/    # Reusable +/- stepper (synced everywhere)
│   ├── VariantSelector/    # Color variant pill buttons
│   ├── Price/              # Price display with compare-at support
│   └── ui/
│       └── LearnMoreModal/ # Product detail modal
├── data/
│   └── bundle.json         # All product data, pricing config, defaults
├── store/
│   └── bundleStore.ts      # Zustand store — single source of truth
├── types/
│   └── bundle.ts           # TypeScript interfaces
└── utils/
    ├── pricing.ts          # Pricing calculation utilities
    └── persistence.ts      # localStorage save/restore
```

## Features

- **4-step accordion builder** — Steps 2–4 collapsed by default, "Next" button navigates sequentially
- **Product cards from JSON** — All content driven by `bundle.json`, no hardcoded product components
- **Per-variant quantities** — Each color/variant has its own independent quantity
- **Synced quantity steppers** — Changing quantity in the review panel updates the product card and vice versa
- **Live review panel** — Shows grouped items (Cameras / Sensors / Accessories / Plan) with real-time pricing
- **Pricing calculations** — Subtotal, shipping (free above threshold), savings, and 0% APR financing text
- **Mutually exclusive plans** — Selecting one plan deselects all others
- **localStorage persistence** — "Save my system for later" stores configuration; reload restores it
- **Learn More modal** — Full product specs and features with keyboard (Escape) dismissal
- **Responsive layout** — 2-column desktop, stacked single-column on mobile

## Implementation Notes

- State is normalized as `quantities: Record<ProductId, Record<VariantId, number>>` to keep updates O(1)
- The Wyze Sense Hub is marked `isRequired: true` — its quantity cannot go below 1
- Plan products are mutually exclusive at the store level; selecting one zeroes all others
- Product images fall back to inline SVG placeholders when `/public/images/*.png` files are absent
- The `--color-brand-600: #4E2FD2` token is defined in `@theme {}` for Tailwind v4 compatibility
