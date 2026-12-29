# Final Submission Report — ANYTIME. STILL HERE.

**Tagline:** Support doesn't clock out.  
**Project Folder:** `project root`  
**Local URL:** `http://localhost:5173/`  
**Date:** 2026-12-29  

---

## 1. Project Overview

**ANYTIME. STILL HERE.** is an interactive 30-second advertising film presentation and creative case study built for an ID8NXT take-home assignment. It pitches a Fortune 500 company's always-on WhatsApp customer-support assistant using calm, human storytelling across a full **day → night → dawn** lighting arc.

No client name, company logo, campaign performance metric, audience research statistic, or finished video/audio asset has been fabricated. The current film player is an interactive **silent storyboard film experience** with optional audio track hooks prepared for real stems.

---

## 2. Final Experience & Features

- **Immersive Hero (`#top`):** Full-viewport charcoal/emerald opening featuring a lazy-loaded vanilla Three.js sculpture (*THE ALWAYS-ON WORLD*) with Fresnel glow shells, tilted orbital rings, gliding signal nodes, ambient particles, damped desktop pointer parallax, WebGL context-loss / CSS fallback, monumental `Cormorant Garamond` headline (`ANYTIME.` / `STILL HERE.`), supporting line, `WATCH THE FILM` CTA, and `VIEW STORYBOARD` link.
- **Discreet Fixed Navigation:** Six smooth-scrolling anchors (`THE FILM`, `BRIEF`, `CONCEPT`, `STORYBOARD`, `PRODUCTION`, `REFLECTION`) with `IntersectionObserver` active-section tracking, tablet-safe collapse breakpoint (`max-width: 860px`), and `Escape`-closable mobile drawer with focus restoration.
- **`01` — Synchronized 30-Second Film Player (`#the-film`):** Single `requestAnimationFrame` elapsed-time clock (`useFilmPlayback.js`), locked `16:9` viewport with all 8 WebP frames eagerly preloaded for flicker-free crossfades and gentle Ken Burns motion, exact typed subtitles (**voiceover**, **dialogue**, **timecode**), continuous drag/click scrubber + 8 proportional chapter buttons (`3/3/4/4/4/4/4/4 s`), Play/Pause/Resume/Restart/Replay, completion slate at `30.0s`, hidden-tab auto-pause, scoped keyboard shortcuts, and automatic pause when opening the scene modal.
- **`02` — The Brief (`#the-brief`):** Editorial ledger covering client challenge, communication objective, intended audience, core message, and desired takeaway.
- **`03` — The Creative Insight (`#the-insight`):** Monumental statement (*"Customers don't experience problems according to office hours."*) paired with three clickable human moments (Office Afternoon, Airport `11:48 PM`, Café `05:32 AM`).
- **`04` — The Concept (`#the-concept`):** `ANYTIME. STILL HERE.` / `Support doesn't clock out.`, narrative paragraph, Day → Night → Dawn progression, and route links to Storyboard and Player.
- **`05` — Creative Direction (`#creative-direction`):** Design-token palette swatches, craft pillars, and three clickable lighting plates.
- **`06` — The Storyboard (`#the-storyboard`):** All eight approved `1672 × 941` WebP plates in exact canonical order with scene numbers, timestamps, narrative purpose, subtitles, and hover framing notes. Clicking any frame (or Insight moment / Direction plate) opens `SceneDetailModal` with thumbnail switching, GSAP cross-transitions, focus restoration, and full keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **`07` — Production & Toolchain (`#production`):** Seven-step intended workflow distinguishing `COMPLETED` from `PROPOSED` steps, confirmed vs. proposed toolchain, and explicit silent-cut audio disclosure.
- **`08` — Creative Reflection (`#reflection`):** Five-point honest evaluation of creative structure, balancing human emotion with technology, production improvements, and next iteration focus, plus closing `WATCH THE FILM` / `BACK TO TOP` band and studio footer.

---

## 3. Creative Concept & Rationale

- **Insight:** *Customers don't experience problems according to office hours.*
- **Structure:** Three ordinary people across three distinct times of day make 24/7 availability feel universal and human without corporate clichés:
  - **Act I · Day · Office (`00:00–00:10`, Frames 01–03):** Warm afternoon window light; Office Professional sends one message and receives immediate emerald calm.
  - **Act II · Night · Airport (`00:10–00:18`, Frames 04–05):** Cool late-night terminal (`11:48 PM`); Airport Traveller stays composed and reassured after business hours.
  - **Act III · Dawn · Café & Brand (`00:18–00:30`, Frames 06–08):** Golden sunrise (`05:32 AM`); Café Owner starts the day ahead, all three stories unite along one subtle emerald thread, resolving onto the unbranded dark graphite phone.
- **Visual identity:** Deep emerald (`#0B4A3D–#176B54`), near-black charcoal (`#070A08–#242826`), warm ivory (`#F2EBDD–#F4F1EA`), and restrained luminous green signal (`#2FD48C / #66EEB3`).

---

## 4. Technical Implementation

- **Framework & Tooling:** React `^19.3.1`, Vite `^8.4.6`, JavaScript (ES Modules), GSAP `^3.15.1` (`ScrollTrigger` + `gsap.context()`), Three.js `^0.188.0` (dynamic lazy import), Lucide React `^1.96.0`, Vanilla CSS custom properties, ESLint `^10.17.0`.
- **Single source of truth:** `src/data/filmConfig.js` owns all durations, scene boundaries, asset paths, motion parameters, subtitle script, and `AUDIO_TRACKS` (`{ voiceover: null, music: null }`). Case-study prose lives cleanly in `src/data/caseStudyData.js`.
- **Performance:** Dynamic `import()` splits Three.js into an async chunk (`heroAtmosphere-CQiQg7J8.js`, `138.77 kB` gzipped) so hero typography renders before WebGL initializes; DPR capped (`2` desktop / `1.5` mobile); WebGL loop pauses when tab is hidden or hero scrolls offscreen; film player frames preload eagerly for flicker-free scrubbing while gallery/case-study plates lazy-load; `prefers-reduced-motion` disables continuous motion across CSS, GSAP, and Three.js.
- **Phase 07 fixes applied during final QA:**
  1. Raised `--color-ivory-500` from `#787368` (`4.12:1` / `3.88:1`) to `#8d877a` (`5.44:1` / `5.13:1`), bringing **all 10** audited text/surface color pairs to **WCAG AA (`>= 4.5:1`)**.
  2. Added `Escape`-to-close with focus restoration to `HeaderNav.jsx`'s mobile navigation drawer.
  3. Changed mobile nav collapse breakpoint to `max-width: 860px` and raised `.mobile-nav.is-open` `max-height` from `18rem` to `24rem` so all 6 links fit cleanly with zero clipping or crowding at tablet widths (`768px–859px`).
  4. Set `loading="eager"` on the 8 stacked frames inside `FilmPlayer.jsx` to eliminate potential first-seek flicker across Scenes 03–08.
  5. Updated `<meta name="description">` in `index.html` and token doc in `docs/design-system.md` to match the final tagline and contrast token.

---

## 5. Production Workflow & Toolchain

- **Completed (Phases 01–07):** Brief interpretation, 3 character bibles & casting reference sheets, master visual style bible, 8 canonical storyboard plates (`1672 × 941` WebP, quality 94), interactive Three.js + GSAP case study, synchronized silent 30-second storyboard player, deterministic unit tests, static/contrast audit, and clean lint/build.
- **Confirmed tools used:** React, Vite, JavaScript, GSAP, Three.js, Vanilla CSS, Lucide React, Built-in AI Image Generation, Pillow, ESLint, Node.js.
- **Proposed for full production (NOT completed):** Live-action / AI video shot production, recorded narrator voiceover, original score & sound design, WhatsApp UI compositing onto blank screens (Frames 02 & 05), official client logo lockup (Frame 08), audio mastering, and cross-device release QA.

---

## 6. Tests & Verification Results

| Check | Command / Method | Result |
| --- | --- | --- |
| Playback engine unit tests | `node tests/playback-engine.test.mjs` | **10/10 Passed** (exit `0`) — exact `30s`, `3/3/4/4/4/4/4/4`, boundary lookups, seek clamping, delta spike guard, pause/resume/completion, exact subtitles, 8 files on disk, `AUDIO_TRACKS` null |
| Deep static & WCAG contrast audit | `node .../scratch/phase07-audit.mjs` | **Passed** (exit `0`) — **10/10 WCAG AA contrast pairs passed**, 21 unique static IDs (0 duplicates, 0 broken anchors), 15 asset refs (0 missing), 0 buttons without `type`, 0 `<img>` without `alt`, 0 stale timing refs, 0 `TODO`/`FIXME`/`console.log` |
| ESLint | `npm run lint` | **Passed** (exit `0`, 0 errors, 0 warnings) |
| Production build | `npm run build` | **Passed** (exit `0`, `1.23s`) — `dist/index.html` `1.00 kB`, `index-mdVbl0BY.css` `53.46 kB` (`gzip: 9.10 kB`), `index-GfufhEzG.js` `401.96 kB` (`gzip: 134.39 kB`), `heroAtmosphere-CQiQg7J8.js` `558.43 kB` (`gzip: 138.77 kB`) |

---

## 7. Browser QA Results

- **Status: Not executed (blocked by environment).**
- Check confirmed: `chrome.exe` is absent at `chrome.exe` and `DevToolsActivePort` does not exist. (Microsoft Edge is installed at Microsoft Edge, which the built-in Chrome DevTools browser tool does not attach to.)
- **No automated visual browser pass or screenshot capture is claimed.**

### Precise Manual Inspection Checklist (for `http://localhost:5173/`)
Check these four viewports in Edge/Chrome DevTools (`Ctrl+Shift+M`):
1. **Desktop `1440 × 900`:** Hero headline & Three.js emerald world balance (left text clear, right sculpture glowing); all 6 nav items in one clean row; film player `16:9` fits neatly with timeline & controls visible; 2-column storyboard gallery sharp and uncropped; zero horizontal scroll.
2. **Laptop `1366 × 768`:** Hero headline & `WATCH THE FILM` CTA fit above the fold; player viewport + deck fit comfortably inside one screen height; no nav wrapping.
3. **Tablet `768 × 1024`:** Header cleanly shows hamburger toggle (not crammed links); opening drawer shows all 6 links without clipping and `Escape` closes it; Insight / Creative Direction stack cleanly; storyboard renders neatly.
4. **Mobile `390 × 844` (and `360px`):** Zero horizontal overflow; hero display title legible and unclipped; film player controls wrap gracefully without overlapping; subtitles (`Can you help me with my order?`, `11:48 PM`, `05:32 AM`) legible; modal fits within viewport with scrollable thumbnail strip.
5. **Functional Player Pass:** Click `WATCH THE FILM` → starts at `00:00`, auto-advances across all 8 exact boundaries (`0–3 / 3–6 / 6–10 / 10–14 / 14–18 / 18–22 / 22–26 / 26–30`), Pause preserves timestamp, Resume continues, drag scrubbing updates immediately, `ArrowLeft`/`ArrowRight`/`Home`/`Space` work, switching browser tabs pauses cleanly, completes at `00:30` showing `REPLAY FILM`, opening `SceneDetailModal` pauses playback behind it, DevTools Console shows **0 errors** and Network shows **0 404s**.

---

## 8. Known Limitations

1. **Automated browser QA unavailable:** Chrome remote debugging is not installed/configured on this machine; manual visual QA is still required before submitting.
2. **Silent storyboard cut:** No real voiceover, music, or SFX audio files exist in `public/assets/audio/`; audio track integration is prepared in code but inactive until real stems are supplied.
3. **Still plates (1672 × 941):** Source WebP frames are slightly below 1920 × 1080 and are static imagery with subtle camera motion, not final live-action/AI video footage.
4. **Lazy Three.js chunk warning:** Vite emits a standard >500 kB advisory note for `heroAtmosphere-CQiQg7J8.js` (`138.77 kB` gzipped) due to Three.js core size.

---

## 9. Exact Steps to Run Locally

```powershell
cd path/to/anytime-still-here
npm install
npm run dev
```

Open **`http://localhost:5173/`**.

To run verification commands:

```powershell
node tests/playback-engine.test.mjs
npm run lint
npm run build
npm run preview
```

---

## 10. File Inventory

- **Entry & Config:** `package.json`, `package-lock.json`, `vite.config.js`, `eslint.config.js`, `index.html`, `.gitignore`
- **Core App:** `src/main.jsx`, `src/App.jsx`
- **Data:** `src/data/filmConfig.js`, `src/data/caseStudyData.js`
- **Engine & Hooks:** `src/utils/playbackEngine.js`, `src/utils/formatTime.js`, `src/hooks/useFilmPlayback.js`
- **Motion & 3D:** `src/animations/pageMotion.js`, `src/three/heroAtmosphere.js`
- **Components:** `HeaderNav.jsx`, `SectionHeader.jsx`, `HeroAmbientLayer.jsx`, `StoryboardCard.jsx`, `SceneDetailModal.jsx`, `FilmPlayer.jsx`, `PlayerControls.jsx`, `PlayerTimeline.jsx`, `SceneOverlay.jsx`, `SubtitleTrack.jsx`
- **Sections:** `HeroSection.jsx`, `FilmStageSection.jsx`, `BriefSection.jsx`, `InsightSection.jsx`, `ConceptSection.jsx`, `CreativeDirectionSection.jsx`, `StoryboardSection.jsx`, `ProductionSection.jsx`, `ReflectionSection.jsx`
- **Styles:** `variables.css`, `global.css`, `experience.css`, `player.css`, `caseStudy.css`
- **Assets:** `public/assets/characters/character-01..03*.png`, `public/assets/storyboard/frame-01..08.webp`
- **Tests:** `tests/playback-engine.test.mjs`
- **Documentation:** `docs/project-plan.md`, `docs/design-system.md`, `docs/portfolio-reference-analysis.md`, `docs/character-bibles.md`, `docs/visual-style-bible.md`, `docs/storyboard-assets.md`, `docs/phase-04-report.md`, `docs/phase-05-report.md`, `docs/phase-06-report.md`, `docs/qa-checklist.md`, `docs/final-submission-report.md`

---

## 11. Recommended Submission Checklist

- [ ] Run one full visual pass in Edge/Chrome at `1440×900`, `1366×768`, `768×1024`, and `390×844` (see Section 7).
- [ ] Play the full 30-second film once end-to-end and verify `REPLAY FILM`.
- [ ] Check DevTools Console and Network tabs for zero errors/404s.
- [ ] Confirm deployment/zip packaging excludes `node_modules` and includes `public/assets/`.



