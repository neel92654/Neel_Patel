# UX & Responsive Design Report — Neel Patel Portfolio

## 1. Typography System Updates ([tokens.css](src/styles/tokens.css))

Implemented a fluid `clamp()` typography scale tailored for readability across large desktop displays (`1440px`, `1920px`) down to mobile (`320px`, `375px`):

| Token | Formula | Min | Max |
| --- | --- | --- | --- |
| `--font-hero` | `clamp(2.5rem, 5.5vw, 6.5rem)` | `40px` | `104px` |
| `--font-section` | `clamp(2.125rem, 4.2vw, 4.25rem)` | `34px` | `68px` |
| `--font-about` | `clamp(1.125rem, 1.45vw, 1.5rem)` | `18px` | `24px` |
| `--font-project` | `clamp(1.5rem, 2.2vw, 2rem)` | `24px` | `32px` |
| `--font-project-desc` | `clamp(1rem, 1.15vw, 1.25rem)` | `16px` | `20px` |
| `--font-tech` | `clamp(1rem, 1.15vw, 1.25rem)` | `16px` | `20px` |
| `--font-nav` | `clamp(0.875rem, 0.95vw, 1rem)` | `14px` | `16px` |
| `--font-small` | `clamp(0.8125rem, 0.95vw, 0.9375rem)` | `13px` | `15px` |
| `--font-footer` | `clamp(0.875rem, 0.95vw, 1rem)` | `14px` | `16px` |

## 2. Container & Spacing Changes ([global.css](src/styles/global.css))

- Updated `.container` to `width: 100%; max-width: 1600px; margin-inline: auto; padding-inline: clamp(24px, 5vw, 96px); box-sizing: border-box;`.
- Removed the narrow `56rem` cap on `.about-minimal` so the `/ about me` divider and layout span the full `.container` width while `.about-lead` keeps a comfortable `68ch` reading measure.
- Added `min-width: 0; max-width: 100%;` to `.projects-sticky-stage`, `.projects-viewport`, and `.projects-track`, plus `overflow-x: clip` on `html`, `body`, and `.projects-scroll-section`.

## 3. Sections Updated

- **Hero**: Centered full-width composition (`NEEL PATEL · PORTFOLIO`, `hi, Neel here.`, supporting paragraph, `Say hi!` button, and secondary links).
- **01 / about me ([AboutSection.jsx](src/components/AboutSection.jsx), [profile.js](src/data/profile.js))**: Simplified to the single introductory paragraph, `"A few technologies I've worked with:"`, and the 5-item two-column list (`Python`, `Java`, `JavaScript`, `C++`, `TensorFlow`).
- **02 Selected Projects ([ProjectsSection.jsx](src/components/ProjectsSection.jsx))**: Preserved the vertical-scroll-driven horizontal showcase on desktop and swipe carousel on mobile/tablet, with updated `24–32px` titles and `16–20px` descriptions.
- **Footer ([App.jsx](src/App.jsx))**: Replaced small labels with `© 2026 Neel Patel. All rights reserved.` rendered in `14–16px` (`--font-footer`) normal horizontal text.

## 4. Verification Results

- **Production Build**: `npm run build` passed (`dist/index.html`, CSS `16.03 kB`, JS `247.34 kB` in `644ms`).
- **Headless Chrome Screenshot Inspection (`http://127.0.0.1:4173/`)**:
  - **`768x1024` (Tablet)**: Centered hero, inline navigation, and `/ about me` heading scaled cleanly with no clipping or overflow.
  - **`1440x900` (Desktop)**: Full-width centered hero, crisp `hi, Neel here.` display typography, balanced paragraph width, and full-width section divider below.
  - **`1920x1080` (Large Desktop)**: Content container expands cleanly up to `1600px` with `96px` side padding, large readable typography, and balanced whitespace.
  - **`320px` / `375px` (Mobile)**: macOS Chrome headless `--window-size` enforces a ~500px minimum layout window width when run without DevTools device emulation, so mobile viewport screenshots clipped at 375px/320px. Interactive scroll-driven horizontal project movement and mobile touch-swipe testing should be verified directly in Chrome DevTools (`npm run dev`).
