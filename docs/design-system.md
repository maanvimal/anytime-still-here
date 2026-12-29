# Design System — ANYTIME. STILL HERE.

## 1. Visual Direction

**Cinematic × Futuristic Hybrid**

The presentation should feel like a private screening room built by a boutique creative studio — composed, atmospheric, and quietly intelligent. Every visual decision reinforces a single promise: **24/7 calm availability without noise.**

### Guiding Principles
1. **Atmospheric restraint** — dark charcoal and deep emerald depth carry the mood; luminous green appears only as a subtle signal of life and presence.
2. **Editorial precision** — generous negative space, crisp hairlines, disciplined typography, and unhurried visual hierarchy.
3. **Cinema over interface** — controls and metadata step back so the 30-second film and its eight frames dominate attention.
4. **Purposeful motion** — calm, physical deceleration curves; zero decorative bounce or random animation.

### Explicit Anti-Patterns (Avoid)
- Generic SaaS dashboards or metric widgets
- Generic portfolio card grids
- Excessive rounded corners (`border-radius` stays sharp: `0–4px`, pills only where functionally warranted)
- Unnecessary UI clutter, badges, or floating panels
- Overused frosted glassmorphism
- Bright neon greens or saturated gradients competing with story imagery

---

## 2. Color Tokens

Defined in `src/styles/variables.css`.

### Core Surfaces (Near-Black Charcoal)
| Token | Hex / Value | Usage |
| --- | --- | --- |
| `--color-bg-void` | `#070a08` | Deepest backdrop, letterbox framing |
| `--color-bg-base` | `#0b0f0d` | Default document background |
| `--color-bg-elevated` | `#111714` | Subtle recessed panels / player chrome |
| `--color-bg-surface` | `#18201c` | Hover states, active storyboard track |
| `--color-bg-overlay` | `rgba(7, 10, 8, 0.84)` | Scrims over film frames when needed |

### Deep Emerald Green
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-emerald-950` | `#041912` | Deep atmospheric gradient anchor |
| `--color-emerald-900` | `#06261b` | Primary brand dark field |
| `--color-emerald-800` | `#0a3a29` | Subtle accent surfaces, scrollbar thumb |
| `--color-emerald-700` | `#0f4f38` | Selection highlight, ambient glow source |
| `--color-emerald-600` | `#16684a` | Active hairline accents |

### Luminous Green Signal Accents
| Token | Value | Usage |
| --- | --- | --- |
| `--color-accent-signal` | `#2fd48c` | Live indicator, scrubber progress, focus ring |
| `--color-accent-luminous` | `#5eeab0` | Micro eyebrow labels, subtle active text |
| `--color-accent-muted` | `rgba(47, 212, 140, 0.42)` | Inactive-to-active transition states |
| `--color-accent-subtle` | `rgba(47, 212, 140, 0.14)` | Soft highlight wash |
| `--color-accent-glow` | `rgba(94, 234, 176, 0.22)` | Restrained ambient halo |

### Warm Ivory Neutrals
| Token | Hex | Usage |
| --- | --- | --- |
| `--color-ivory-100` | `#f4f1ea` | Primary headlines and key UI text |
| `--color-ivory-200` | `#e8e3d7` | Strong secondary text |
| `--color-ivory-300` | `#cfc8b8` | Body copy, scene descriptions |
| `--color-ivory-400` | `#a69f90` | Supporting metadata, labels |
| `--color-ivory-500` | `#8d877a` | Muted ticks, inactive timestamps (WCAG AA on dark surfaces) |

---

## 3. Cinematic Gradients

- `--gradient-atmosphere` — soft top-centered radial emerald haze rising out of charcoal void.
- `--gradient-obsidian-emerald` — vertical deep transition between narrative sections.
- `--gradient-vignette` — subtle edge falloff for theatrical film framing.
- `--gradient-hairline` — fading horizontal editorial divider.
- `--gradient-signal-line` — razor-thin luminous green timeline accent.

---

## 4. Typography

Self-hosted webfonts will be added to `public/fonts/` in a later phase; clean editorial fallbacks are configured in Phase 01.

| Role | Token | Family Stack | Character |
| --- | --- | --- | --- |
| Display / Film Title | `--font-display` | `Cormorant Garamond`, `Iowan Old Style`, `Palatino Linotype`, `Georgia`, serif | Refined, cinematic, authoritative |
| Body / UI | `--font-sans` | `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif | Clean, legible, neutral |
| Timecode / Scene Index | `--font-mono` | `JetBrains Mono`, `SFMono-Regular`, `Consolas`, monospace | Exact, technical, tabular |

### Type Scale
- `--text-xs`: `0.75rem` — eyebrows, timecodes, metadata
- `--text-sm`: `0.875rem` — compact controls, captions
- `--text-base`: `1rem` — standard editorial copy
- `--text-md`: `1.125rem` — lead statements
- `--text-lg`: `clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)` — section titles
- `--text-xl`: `clamp(1.5rem, 1.25rem + 1vw, 2.25rem)` — scene titles
- `--text-2xl`: `clamp(2.125rem, 1.6rem + 2vw, 3.5rem)` — presentation headings
- `--text-display`: `clamp(2.75rem, 2rem + 3.5vw, 5.5rem)` — primary hero title

---

## 5. Spacing, Layout & Borders

- **Spacing scale:** `--space-1` (`4px`) through `--space-10` (`128px`).
- **Max content width:** `--container-max` (`1440px`), reading width `--container-reading` (`760px`).
- **Fluid outer gutter:** `clamp(1.25rem, 4vw, 4rem)`.
- **Navigation height:** `4.5rem` (`72px`).
- **Borders:** Prefer `1px` hairlines (`--color-border-hairline` / `--color-border-subtle`) over drop shadows.
- **Radii:** Sharp (`0px`–`4px`) to preserve editorial film aesthetics.

---

## 6. Layering (Z-Index Scale)

| Token | Value | Purpose |
| --- | --- | --- |
| `--z-base` | `0` | Document backdrop |
| `--z-webgl` | `1` | Future Three.js ambient canvas |
| `--z-content` | `10` | Presentation content & storyboard |
| `--z-overlay` | `20` | Scene overlays, captions, vignettes |
| `--z-navigation` | `40` | Fixed/sticky header navigation |
| `--z-player` | `50` | Film transport HUD |
| `--z-modal` | `80` | Dialogs / fullscreen screening mode |

---

## 7. Motion & Accessibility Standards (Future Phases)

- **Primary easing:** `--ease-cinematic` (`cubic-bezier(0.22, 1, 0.36, 1)`) for reveals and transitions.
- **Utility easing:** `--ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`) for micro-feedback.
- **Durations:** Fast `200ms`, Base `420ms`, Slow `800ms`.
- **Contrast:** Primary ivory `#f4f1ea` on `#0b0f0d` exceeds WCAG AAA; verify muted text `#a69f90` remains `>= 4.5:1` on dark surfaces.
- **Focus:** Explicit `1px` luminous green outline (`:focus-visible`) with `3px` offset.
- **Reduced motion:** Global `@media (prefers-reduced-motion: reduce)` rule already configured in `src/styles/global.css`.

---

## 8. Responsive Breakpoints

| Target | Range | Design Intent |
| --- | --- | --- |
| Mobile | `< 768px` | Single-column editorial flow, stacked scene metadata, compact player bar |
| Tablet | `768px – 1279px` | Balanced spacing, adaptive storyboard strip, comfortable touch controls |
| Desktop | `>= 1280px` | Full screening-room proportions, wide cinematic stage, refined side margins |
