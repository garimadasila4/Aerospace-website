# Jesko Jets — Luxury Aviation Web Experience

A cinematic, dark-mode luxury aviation website clone built with Next.js 14, Framer Motion, and canvas-based scrollytelling.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Smooth Scroll:** Lenis

## Setup

1. Install dependencies:

```bash
npm install
```

2. Add your assets to the `public` folder:

- **Hero (Clouds):** JPEG sequence in `public/sequence-1/` — e.g. `00001.jpg`, `00002.jpg`, …
- **Plane Morph:** JPEG sequence in `public/sequence-2/` — same naming
- **Globe:** `public/globe-loop.mp4` — looping video

3. Update frame counts in `src/app/page.tsx`:

```ts
const SEQUENCE_1_FRAME_COUNT = 150; // Match your sequence-1 frame count
const SEQUENCE_2_FRAME_COUNT = 150; // Match your sequence-2 frame count
```

4. Run the dev server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

## Project Structure

See `implementation_plan.md` for the full blueprint and component specifications.

## Assets

- Use 5-digit zero-padded filenames for sequences (e.g., `00001.jpg`, `00100.jpg`).
- If your naming differs, update `useImagePreloader` in `src/hooks/useImagePreloader.ts`.
- Compress JPEGs for performance.
