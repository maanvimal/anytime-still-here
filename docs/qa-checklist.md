# QA Checklist — ANYTIME. STILL HERE.

Use this checklist as each phase is completed and before final delivery. Only check items that have been actually executed and verified.

---

## Phases 01–07 — Foundation, Experience, Case Study & QA
- [x] Project architecture, design tokens, and required directories verified.
- [x] Lazy-loaded vanilla Three.js hero environment with DPR cap, hidden-tab/offscreen pause, reduced-motion guard, WebGL context-loss fallback, and full disposal.
- [x] Canonical `src/data/filmConfig.js` timing (`3/3/4/4/4/4/4/4 = 30s`) and all 8 approved storyboard WebP plates (`frame-01.webp`–`frame-08.webp`).
- [x] Full agency case study (`02` Brief, `03` Insight, `04` Concept, `05` Creative Direction, `06` Storyboard, `07` Production & Toolchain, `08` Reflection).
- [x] All 10 audited WCAG text/surface contrast pairs pass AA (`>= 4.5:1`).
- [x] Mobile drawer `Escape` close + focus restoration and tablet breakpoint (`max-width: 860px`).
- [x] Static ID, anchor, asset, and ESLint audits pass (`0` issues, `0` errors, `0` warnings).

---

## Phase 08 — Real Film Integration, Video Gallery & Storyboard Zoom Fix
- [x] Source videos verified by `ffprobe` (not filenames): `vid file/landscape.mp4` (`1920×1080`, `16:9`, `30.0s`, AAC stereo) & `vid file/potrait.mp4` (`1080×1920`, `9:16`, `30.0s`, AAC stereo).
- [x] Originals in `vid file/` untouched; copied byte-for-byte to `public/assets/projects/anytime-still-here/` (`SHA-256` identical).
- [x] Real native poster frames extracted from each MP4 (`poster-landscape.jpg`, `poster-portrait.jpg`) with zero storyboard substitution.
- [x] Silent storyboard player replaced with dual-format Midnight-Ryu-inspired exhibition (`CampaignVideoCard.jsx`, `FilmStageSection.jsx`, `videoGallery.css`).
- [x] Independent playback, native scrubbing, volume, fullscreen, `preload="metadata"`, no autoplay with sound, and sibling auto-pause when switching videos.
- [x] Storyboard modal upper-region cropping defect fixed (`object-fit: contain` + viewport-bounded container + safe top-anchored Zoom/Fit toggle in `SceneDetailModal.jsx`).
- [x] Case-study & Production copy updated honestly (removed obsolete "silent cut" claims; added `FFmpeg & ffprobe` to confirmed tools; kept storyboard as creative development).
- [x] `node tests/playback-engine.test.mjs` passes (**10/10**).
- [x] `npm run lint` passes (`0` errors, `0` warnings).
- [x] `npm run build` passes cleanly (`1.39s`).
- [ ] Live manual browser verification at `http://localhost:5173/` across desktop (`1440×900`, `1366×768`), tablet (`768×1024`), and mobile (`390×844`):
  - Play, scrub, adjust volume, and fullscreen both landscape and portrait MP4s.
  - Verify side-by-side desktop balance and stacked mobile order with zero horizontal overflow.
  - Open storyboard modal and verify full uncropped 16:9 frame + Zoom/Fit scrolling + `ArrowLeft`/`ArrowRight`/`Escape`.
  - Confirm DevTools Console shows zero errors and Network shows zero 404s.
