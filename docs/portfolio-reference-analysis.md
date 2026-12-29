# Reference Analysis — Phoenix Immersive Portfolio

**Source inspected:** A separate local portfolio project (read-only; not included in this submission; no files modified)  
**Key files reviewed:** `src/App.jsx`, `src/components/World.jsx`, `src/components/WorldNavigation.jsx`, `src/components/WorldControls.jsx`, `src/components/WorldTransition.jsx`, `src/components/about/AboutWorldContent.jsx`, `src/components/about/AboutScene.jsx`, `src/data/worldThemes.js`, `src/data/transitionConfigs.js`, `src/data/portraitConfig.js`, `src/hooks/useWorldTransition.js`, `src/App.css`, `src/index.css`, `package.json`.

---

## 1. Architectural Observations

1. **Data-Driven Single-Page Engine**  
   `App.jsx` coordinates the entire experience without page reloads, separating content and visual identity (`src/data/worldThemes.js`, `src/data/portfolioContent.js`, `src/data/transitionConfigs.js`) from UI components. Inline CSS custom properties (`--theme-background`, `--theme-text`, `--theme-accent`, `--theme-surface`) apply each world's mood cleanly across a shared stylesheet.

2. **No-Reload Navigation & State Hygiene**  
   `WorldNavigation.jsx` uses semantic buttons with `aria-pressed` states and disables controls cleanly during active transitions (`useWorldTransition.js`). Navigation remains discreetly anchored at the top of the viewport so content retains focus.

3. **GSAP Choreography & Reduced Motion**  
   - Hero reveals use `gsap.context()` inside `useEffect` with `autoAlpha`, vertical translate (`y`), tight stagger (`0.1s`), and `power3.out` easing, reverted cleanly on unmount (`context.revert()`).
   - Scroll-triggered sections rely on a lightweight `IntersectionObserver` toggling an `.is-visible` class instead of heavy scroll listeners.
   - `window.matchMedia('(prefers-reduced-motion: reduce)').matches` short-circuits complex transitions and reveals immediately for accessibility.

4. **Layered Atmospheric Composition**  
   - Full-viewport hero stages (`min-height: 100svh`, `isolation: isolate`) combine multi-layer `radial-gradient` studio spotlights, directional shadow masks (`::before`), and a subtle micro-texture grid (`::after`, opacity `~0.09`).
   - Section headers follow a crisp three-part editorial signature: **index number (`01`) + uppercase micro-label + fading horizontal rule**.
   - Display typography uses fluid `clamp()` sizing with tight letter-spacing (`-0.04em`), paired with tracked uppercase metadata and tabular numerals.

5. **Interactive 3D Layer Strategy**  
   `AboutScene.jsx` positions the WebGL canvas behind editorial content (`aria-hidden="true"`), matches scene fog to the dark background void, caps pixel ratio at `2`, damps mouse parallax gently with `lerp`, and disables pointer motion on mobile or reduced-motion sessions.

---

## 2. Patterns Adapted for *ANYTIME. STILL HERE.*

| Phoenix Pattern | How We Adapt It |
| --- | --- |
| Single-source theme/content files | All film copy, navigation links, concept narrative, 8 storyboard scenes (exact `00:00–00:30` timing), and production details live in `src/data/filmConfig.js`. |
| Layered radial lighting & micro-grid | Deep emerald + near-black charcoal atmospheric stage with subtle orbital 24-hour continuity rings and fine grain/dot grid. |
| Three-part editorial section header | Reusable `SectionHeader` component pairing monospace scene/section indices, uppercase labels, and tapering emerald-ivory hairlines. |
| `gsap.context()` hero stagger + `IntersectionObserver` reveals | Isolated inside `src/animations/pageMotion.js` with full cleanup and `prefers-reduced-motion` support. |
| Ambient WebGL architectural separation | Prepared via `src/three/heroAtmosphere.js` using vanilla `three` (no extra `@react-three/fiber` dependency) with DPR cap, capability detection, and disposal contract ready for a future phase. |
| Discreet fixed top navigation | Clean single-row navigation bar (`THE FILM`, `THE STORYBOARD`, `THE CONCEPT`, `PRODUCTION`) with smooth anchor scrolling and active-section tracking. |

---

## 3. Patterns Intentionally Left Out

- **Multi-world theme swapping & heavy 6–8s overlay transitions:** This is one cohesive 30-second Fortune 500 film presentation, not a multi-persona portfolio.
- **Heavy frosted glassmorphism pills & glowing drop shadows:** Replaced with crisp hairline borders, sharp editorial geometry (`0–4px` radii), and restrained emerald signal glow.
- **Character portraits, thought bubbles, unlockable Easter eggs, and autoplay audio:** Removed to preserve executive studio restraint and client focus.
- **Extra dependencies (`@react-three/fiber`):** We use vanilla `three` already installed in Phase 01 to stay lean.
