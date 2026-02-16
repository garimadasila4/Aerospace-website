# Jesko Jets Clone — Implementation Plan

> A blueprint for building a cinematic luxury aviation web experience using Next.js 14, WebGL-ready canvas sequences, and Framer Motion.

---

## 1. Overview

### 1.1 Project Summary
Build a premium, dark-mode luxury website clone inspired by Jesko Jets—a private aviation brand. The site uses **canvas-based scrollytelling** with image sequences for the hero and plane morph sections, and an HTML5 video loop for the globe footer. The aesthetic is minimalist, high-contrast, and cinematic.

### 1.2 Design Philosophy
- **Confidence & Clarity** — Direct messaging, clean layouts, intuitive navigation
- **Cinematic Motion** — Smooth fly-through transitions that evoke the sensation of flight
- **Premium Micro-interactions** — Refined easing, subtle parallax, high-end feel
- **Dark Luxury** — Deep black/charcoal background (#050505) with high-contrast white text

---

## 2. Technology Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Smooth Scroll | Lenis (@studio-freight/lenis) |
| Lint/Format | ESLint, Prettier |

---

## 3. Asset Structure (Public Folder)

```
public/
├── sequence-1/          # Hero — Clouds animation (JPEG sequence)
│   ├── 00001.jpg
│   ├── 00002.jpg
│   ├── ...
│   └── XXXXX.jpg
├── sequence-2/          # Plane Morph animation (JPEG sequence)
│   ├── 00001.jpg
│   ├── 00002.jpg
│   ├── ...
│   └── XXXXX.jpg
└── globe-loop.mp4       # Globe animation (looping video)
```

**Naming Convention for Sequences:**
- Zero-padded numeric filenames (e.g., `00001.jpg`, `00100.jpg`)
- Consistent extension (`.jpg` or `.jpeg`)
- Total frame count must be known and passed to preloader

---

## 4. Project Structure

```
jet/
├── public/
│   ├── sequence-1/
│   ├── sequence-2/
│   └── globe-loop.mp4
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── HeroScroll.tsx      # Hero canvas sequence
│   │   ├── PlaneMorph.tsx      # Plane morph canvas sequence
│   │   ├── Globe.tsx           # Globe video section
│   │   ├── Navigation.tsx      # Header nav
│   │   └── SmoothScroll.tsx    # Lenis wrapper
│   ├── hooks/
│   │   └── useImagePreloader.ts  # Image sequence preloader
│   ├── lib/
│   │   └── lenis.ts            # Lenis smooth scroll setup
│   └── types/
│       └── index.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── implementation_plan.md
```

---

## 5. Component Specifications

### 5.1 HeroScroll.tsx (Hero Section)

**Purpose:** Canvas-based scrollytelling showing the clouds/hero sequence. Scroll progress drives frame playback.

**Structure:**
- **Container:** `h-[400vh]` — Creates 4x viewport height for scroll-driven animation
- **Sticky wrapper:** `position: sticky; top: 0` — Keeps canvas fixed while user scrolls
- **Canvas:** Full viewport, `object-fit: cover` behavior

**Logic:**
1. Load image sequence from `/public/sequence-1/` via `useImagePreloader`
2. On scroll (Lenis), compute scroll progress: `progress = scrollTop / (sectionHeight - viewportHeight)`
3. Clamp progress to `[0, 1]`
4. Map progress to frame index: `frameIndex = Math.floor(progress * (totalFrames - 1))`
5. Draw `images[frameIndex]` to canvas with `ctx.drawImage()`

**Props:**
- `frameCount: number` — Total frames in sequence-1
- `basePath?: string` — Default `/sequence-1/`

**Dependencies:**
- `useImagePreloader` (must resolve before rendering)
- Scroll progress from parent or Lenis

---

### 5.2 PlaneMorph.tsx (Plane Morph Section)

**Purpose:** Same scrollytelling pattern as hero, using sequence-2 (plane morph animation).

**Logic:**
- Identical to HeroScroll
- Uses `/public/sequence-2/`
- Same sticky + canvas + scroll-driven frame logic

**Props:**
- `frameCount: number` — Total frames in sequence-2
- `basePath?: string` — Default `/sequence-2/`

---

### 5.3 Globe.tsx (Globe Footer)

**Purpose:** Full-screen looping video background.

**Implementation:**
```tsx
<video
  src="/globe-loop.mp4"
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover -z-10"
/>
```

**Layout:**
- Section with `position: relative`
- Video: `absolute inset-0`, `object-cover`, `z-index` behind content
- Overlay text/content on top with appropriate z-index

---

### 5.4 useImagePreloader Hook

**Purpose:** Preload all images in a sequence to prevent flickering during scroll.

**Signature:**
```ts
function useImagePreloader(
  basePath: string,
  frameCount: number,
  extension?: string
): { images: HTMLImageElement[]; isLoading: boolean; progress: number }
```

**Logic:**
1. Build URLs: `basePath + zeroPaddedIndex + extension` (e.g., `/sequence-1/00001.jpg`)
2. Create `HTMLImageElement` for each, set `src`
3. Track load state via `onload` / `onerror`
4. Return `{ images, isLoading, progress }` where `progress` is 0–1

**Zero-padding:** Use `String(index).padStart(5, '0')` for 5-digit filenames. Make configurable if needed.

---

## 6. Smooth Scroll (Lenis)

**Setup:**
1. Install `@studio-freight/lenis`
2. Create `SmoothScroll.tsx` that:
   - Initializes Lenis on mount
   - Exposes scroll position/progress via ref or context
   - Calls `lenis.raf()` in requestAnimationFrame loop
3. Wrap app or page content in `<SmoothScroll>`

**Integration with Canvas:**
- HeroScroll and PlaneMorph need scroll position
- Pass via React context or ref from SmoothScroll
- Or use `window.scrollY` + Lenis (Lenis manipulates scroll, so use its internal scroll value)

---

## 7. Layout & Styling

### 7.1 Global Styles (Tailwind)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #050505;
  --foreground: #ffffff;
}

body {
  background: var(--background);
  color: var(--foreground);
}
```

### 7.2 Typography
- **Font:** Geist (or Inter) — elegant sans-serif
- **Letter-spacing:** Wide (`tracking-widest` for headlines)
- **Weights:** 300 (light), 400 (regular), 500 (medium), 600 (semibold)

### 7.3 Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#050505` | Page, sections |
| Text Primary | `#ffffff` | Headlines, body |
| Text Muted | `#a3a3a3` | Subheaders, captions |
| Accent | `#e5e5e5` | Hover states, subtle highlights |

---

## 8. Luxury Copy (Content Generation)

### 8.1 Hero Section
- **Headline:** *"Your Freedom to Enjoy Life"*
- **Subheader:** *"Seamless worldwide flights across 150+ countries. Private aviation, redefined."*

### 8.2 Plane Morph Section
- **Headline:** *"Precision in Motion"*
- **Subheader:** *"Every detail engineered for excellence. From Dubai to anywhere on earth."*

### 8.3 Features / Value Props
- *Fast* — "Time is your most valuable asset. We respect it."
- *Precise* — "Intelligently managed flights. No compromises."
- *Global* — "150+ countries. Your world, your schedule."

### 8.4 Globe Section
- **Headline:** *"The World Awaits"*
- **Subheader:** *"Where will you go next?"*
- **CTA:** *"Request a Flight"*

### 8.5 Navigation
- Links: Home, Our Fleet, Destinations, About, Contact
- CTA Button: "Book Now" or "Request Flight"

---

## 9. Page Structure (page.tsx)

```
1. SmoothScroll (wrapper)
2. Navigation (fixed header)
3. HeroScroll (sequence-1, h-[400vh])
4. PlaneMorph (sequence-2, h-[400vh])
5. [Optional] Features section (static, dark)
6. Globe (globe-loop.mp4 video + overlay copy)
7. Footer
```

---

## 10. Performance Optimization

### 10.1 Image Preloading
- **Required:** `useImagePreloader` must complete before HeroScroll/PlaneMorph render
- Show loading state (e.g., minimal splash) until `isLoading === false`
- Consider loading sequence-2 in background after sequence-1 is ready

### 10.2 Canvas Optimization
- Use `will-change: transform` on canvas parent
- Match canvas resolution to display (devicePixelRatio) for crispness, scale down if needed for perf
- Use `requestAnimationFrame` for draw loop; only redraw when scroll progress changes

### 10.3 Video
- `preload="auto"` for globe-loop.mp4
- Ensure video is compressed (H.264, reasonable bitrate) for fast load

### 10.4 Lenis
- Disable during heavy animations if needed
- Use `lenis.stop()` / `lenis.start()` for modals or overlays

---

## 11. Build & Run

```bash
npm install
npm run dev
```

**Environment:**
- Node 18+
- Next.js 14

---

## 12. Implementation Checklist

- [ ] Initialize Next.js 14 project with TypeScript, Tailwind, ESLint
- [ ] Install Framer Motion, Lenis
- [ ] Create `/public/sequence-1/`, `/public/sequence-2/`, add `globe-loop.mp4`
- [ ] Implement `useImagePreloader` hook
- [ ] Implement `HeroScroll.tsx` with canvas + scroll logic
- [ ] Implement `PlaneMorph.tsx` with canvas + scroll logic
- [ ] Implement `Globe.tsx` with video
- [ ] Implement `SmoothScroll.tsx` with Lenis
- [ ] Create `Navigation.tsx`
- [ ] Build `page.tsx` with full section order
- [ ] Add luxury copy throughout
- [ ] Apply Tailwind styles (colors, typography, spacing)
- [ ] Test on desktop and mobile (consider reduced motion / fallbacks)
- [ ] Optimize image sequences (compress JPEGs if needed)
- [ ] Add loading state / splash

---

## 13. Notes for Coding Agent

1. **Frame counts:** The implementation assumes `frameCount` is passed as a prop. You may need to derive this from a manifest file or environment variable if frame counts vary.
2. **Sequence naming:** If filenames use a different pattern (e.g., `frame_1.jpg`), adjust `useImagePreloader` URL generation.
3. **Mobile:** Consider using fewer frames or a lower-res sequence on mobile for performance. Use `matchMedia('(max-width: 768px)')` to switch.
4. **Accessibility:** Provide `prefers-reduced-motion` fallback (e.g., show single frame instead of scroll-driven animation).
5. **Framer Motion:** Use for section transitions, nav animations, and text reveals—not for canvas drawing (that stays in requestAnimationFrame/scroll handlers).
