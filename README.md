# Bodhi's Kitchen — A Kitchen-Science Storybook

A warm, illustrated kitchen-science web book built with **React + TypeScript + Vite**, designed for effortless hosting on **GitHub + Vercel**.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Adding Your Illustrations

Place your Chapter 1 illustrations inside:

```text
public/images/ch01/
```

Expected filenames:
1. `01-chefs-deal.png`
2. `02-measuring-milk.png`
3. `03-custard-thickening-safe.png` *(updated scene with Amma handling the stove)*
4. `04-photosynthesis.png`
5. `05-starch-structures.png`
6. `06-gelatinisation.png`
7. `07-retrogradation.png`
8. `08-starch-test.png`
9. `09-iodine-liquids.png`
10. `10-measurement-maths.png`

> **Performance tip:** Convert large PNGs to `.webp` using https://squoosh.app (80–85% quality) so chapters load fast on phones, then update the extension in `src/chapters/001-custard-mystery.tsx`.

## Adding Chapter 2 Later

1. Drop Chapter 2's images into `public/images/ch02/`.
2. Duplicate `src/chapters/001-custard-mystery.tsx` as `src/chapters/002-garden-flowers.tsx`.
3. Register the new chapter in `src/chapters/index.ts`.
4. Commit and push to GitHub — Vercel deploys automatically!
