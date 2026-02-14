# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR at http://localhost:5173
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

No test framework is configured.

## Architecture

Valentine is a React 19 SPA built with Vite. It renders an interactive Valentine's Day bouquet — 5 animated flowers that reveal hidden notes when clicked, plus a central envelope that opens a full love letter.

### State & Component Flow

`App.jsx` owns all state:
- `activeFlower` (null or flower object) — controls `NoteModal`
- `letterOpen` (boolean) — controls `LetterModal`

Component tree: `App` → `Bouquet` → `FlowerSVG` × 5 + `Letter`, with `NoteModal` and `LetterModal` as siblings rendered conditionally at the `App` level.

### Data

All content lives in `src/data/flowers.js`:
- `flowers` array — 5 objects with petal colors, rotation angle, stem length, and per-flower message
- `letterContent` string — full love letter text rendered in `LetterModal`

### Key Components

- **`FlowerSVG.jsx`** — Procedurally generates an SVG flower: 8 outer petals + 8 inner petals (offset 22.5°), golden center, stem with S-curve, leaf. Accepts petal colors and stem length as props.
- **`Bouquet.jsx`** — Arranges flowers in a fan (rotations: ±38°, ±19°, 0°) with z-index stacking. Includes a decorative SVG ribbon base.
- **`LetterModal.jsx`** — Uses a 700ms `useEffect` delay before revealing letter text, with a slide-up entrance animation.

### Styling

All component styles are in `src/App.css` (325 lines). Animations use CSS `@keyframes` (popIn, slideUp, float, sway). Fonts are "Dancing Script" and "Lato" loaded via Google Fonts in `index.html`.
