# Drew Smith Art

A single-page, scroll-driven landing page for **Drew Smith Art** — a marketplace
for original western landscape oil paintings by Drew Smith
([Corwin Galleries](https://corwingalleries.com/pages/drew-smith)): the Tetons,
the Snake River, alpenglow, wetlands, and migrating waterfowl of the
Intermountain West.

## Stack

- React 18 + Vite 5 + TypeScript
- Tailwind CSS (`font-heading` / `font-body` / `font-sans` all map to
  [Inter Tight](https://fonts.google.com/specimen/Inter+Tight))
- Framer Motion for all choreography
- lucide-react icons

## The scroll experience

One vertical scroll surface with three full-height sections, and a single
global `ScrollCards` overlay that owns the seven artwork cards across the
entire page:

1. **Hero** — the lead card rises from below, flies to the rightmost fan slot,
   then sweeps left across the row; each of the six remaining cards reveals at
   the exact moment the lead card passes it (computed by numerically inverting
   the sweep's cubic-bezier easing).
2. **Marketplace** — as you scroll, the fan gathers into a single perfectly
   overlapped stack, descends, then fans out into a diagonal 7-card ladder on
   the right of Section 2. Once scroll progress crosses the lock threshold the
   overlay switches from `fixed` to `absolute`, freezing the cascade in place
   so it scrolls away with the document. The cards stay continuously mounted
   through the transition.
3. **Quick draw** — an autoplaying 3-slide banner of wide field paintings with
   dots, prev/next controls, and a pulsing "Watch" CTA.

## Development

```sh
npm install
npm run dev     # local dev server
npm run build   # type-check + production build
```

Painting images in `public/` are sourced from the Drew Smith collection at
Corwin Galleries.
