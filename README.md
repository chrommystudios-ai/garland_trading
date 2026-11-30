# Garland Trading — Heritage Silver Showcase (Dubai Demo)

An editorial, image-led luxury silver coins, bullion bars, and jewellery showcase built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, and Lenis. Includes **EN / AR** bilingual support with true RTL layout.

## Running Locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Customization

- **Brand Name, Address, Hours, WhatsApp**: Edit `src/config/brand.ts`.
- **Colors & Typography**: Edit `src/index.css` (Pearl `#F3F1ED`, Ivory `#FAF9F6`, Graphite `#121212`, Charcoal `#0E0E0F`, Silver `#A7ABB0`, Muted `#6B6B6B`, Bodoni Moda, Jost, Noto Naskh Arabic).
- **Products (21 items across 7 categories)**: Edit `src/data/products.ts` and `src/data/categories.ts`.
- **Swapping Images**: Place local assets under `/public/images/<category>/` and update the `images` paths in `src/data/products.ts` and `src/data/categories.ts`.
