# Phase 05 Completion Report — Synchronized Cinematic Film Player

**Project:** `ANYTIME. STILL HERE.` (`project root`)  
**Phase:** 05 — Synchronized Cinematic Film Player  
**Date:** 2026-12-29  

---

## 1. Playback Architecture

The player uses a single authoritative elapsed-time clock decoupled cleanly from React UI and GSAP transitions:

- **Timing utilities (`src/utils/playbackEngine.js`):** pure, deterministic functions (`clampTime`, `getSceneIndexAtTime`, `getSceneAtTime`, `getSceneProgress`, `getRemainingTime`, `advancePlaybackTime`, `getPreviousSceneStart`, `getNextSceneStart`, `validateTimeline`).
- **Playback hook (`src/hooks/useFilmPlayback.js`):** manages a single `requestAnimationFrame` loop driven by `performance.now()` delta (no per-scene `setTimeout` chains, no frame-count drift). Pauses automatically on `visibilitychange` when a tab hides, clamps single-frame delta spikes (`maxDelta = 0.25s`), preserves exact timestamps across pause/resume, stops cleanly at `30.000s`, and exposes `play`, `pause`, `togglePlay`, `restart`, `replay`, `seek`, `jumpToScene`, `previousScene`, `nextScene`, and `toggleMute`.
- **Single source of truth (`src/data/filmConfig.js`):** all durations, boundaries, storyboard image paths, Ken Burns motion hints, and exact subtitles derive from `FILM_CONFIG` and `STORYBOARD_SCENES`.

---

## 2. Components Created & Modified

**Created:**
- `src/utils/playbackEngine.js`
- `src/hooks/useFilmPlayback.js`
- `src/components/player/FilmPlayer.jsx`
- `src/components/player/PlayerControls.jsx`
- `src/components/player/PlayerTimeline.jsx`
- `src/components/player/SceneOverlay.jsx`
- `src/components/player/SubtitleTrack.jsx`
- `src/styles/player.css`
- `tests/playback-engine.test.mjs`
- `docs/phase-05-report.md`

**Modified:**
- `src/data/filmConfig.js` (exact mandated subtitle lines & types, per-scene subtle motion definitions, `AUDIO_TRACKS` registry, updated Phase 05 copy)
- `src/utils/formatTime.js` (added `formatTimecodePrecise` for `MM:SS.d` timeline readout)
- `src/sections/FilmStageSection.jsx` (mounts `FilmPlayer` inside `#the-film`)
- `src/App.jsx` (connects Hero `WATCH THE FILM` CTA to scroll to `#the-film` and start actual playback via `playRequestToken`; pauses player cleanly when `SceneDetailModal` opens)
- `src/main.jsx` (imports `src/styles/player.css`)
- `docs/qa-checklist.md`

---

## 3. Timing & Transitions Implementation

- Locked to **exactly `30.000` seconds** across the eight canonical frames (`3 / 3 / 4 / 4 / 4 / 4 / 4 / 4 s`):
  - `01`: `00:00 — 00:03`
  - `02`: `00:03 — 00:06`
  - `03`: `00:06 — 00:10`
  - `04`: `00:10 — 00:14`
  - `05`: `00:14 — 00:18`
  - `06`: `00:18 — 00:22`
  - `07`: `00:22 — 00:26`
  - `08`: `00:26 — 00:30`
- All eight WebP plates (`frame-01.webp`–`frame-08.webp`) are mounted in the 16:9 viewport stack for flicker-free `0.65s` opacity crossfades.
- Gentle continuous Ken Burns camera motion (`scale` + tiny `%` translate3d) is driven by normalized `sceneProgress` (`0` to `1`) derived from the same authoritative clock — transitions never drift or alter runtime.
- Reduced-motion (`prefers-reduced-motion: reduce`) locks images to static `scale(1)` with clean short fades and skips GSAP subtitle motion.
- Explicit **Opening State** (`PLAY FILM`) and **Completed State** (`END OF FILM · 00:30` with `REPLAY FILM` and `VIEW STORYBOARD`).

---

## 4. Subtitle Implementation

File: `src/components/player/SubtitleTrack.jsx` (synced directly from `scene.subtitle`, `aria-live="polite"`).

| Scene | Time | Type | Exact Text | Visual Treatment |
| --- | --- | --- | --- | --- |
| 01 | `00:00–00:03` | Voiceover | `"Questions don't wait for the perfect moment."` | Italic `Cormorant Garamond`, warm ivory |
| 02 | `00:03–00:06` | Dialogue | `"Can you help me with my order?"` | `MESSAGE` tag + left emerald hairline rule, `Inter` |
| 03 | `00:06–00:10` | Voiceover | `"So neither should support."` | Italic `Cormorant Garamond`, warm ivory |
| 04 | `00:10–00:14` | Timecode | `"11:48 PM"` | Centered monospace title slate with emerald rules |
| 05 | `00:14–00:18` | Voiceover | `"Day or night, help is just a message away."` | Italic `Cormorant Garamond`, warm ivory |
| 06 | `00:18–00:22` | Timecode | `"05:32 AM"` | Centered monospace title slate with emerald rules |
| 07 | `00:22–00:26` | Voiceover | `"One assistant. Every hour. Every conversation."` | Italic `Cormorant Garamond`, warm ivory |
| 08 | `00:26–00:30` | Voiceover | `"Your customers never clock out. Neither should support."` | Italic `Cormorant Garamond`, warm ivory |

GSAP cross-fade/rise animation runs purely on subtitle enter without altering the clock.

---

## 5. Audio Readiness

- Checked `public/assets/audio/`: contains only `.gitkeep` (no audio stems exist).
- `AUDIO_TRACKS` in `src/data/filmConfig.js` stays `{ voiceover: null, music: null }`.
- Zero fake audio controls or broken audio requests are emitted; `PlayerControls` shows a discreet `SILENT CUT · AUDIO READY` indicator and disables the `M` mute shortcut until real audio URLs are supplied.
- When real audio files are added to `AUDIO_TRACKS`, `useFilmPlayback` automatically creates `<audio>` elements synchronized to play/pause/seek/mute/restart.

---

## 6. Keyboard Controls

Scoped to the player viewport/focus while never intercepting form inputs or open modals:
- `Space` — Play / Pause / Replay
- `ArrowLeft` — Previous scene (restarts current scene if `> 0.75s` in, otherwise jumps to previous start)
- `ArrowRight` — Next scene start
- `Home` — Restart cleanly at `00:00`
- `M` — Mute / Unmute *(active strictly when real audio tracks exist)*
- Timeline slider (`role="slider"`) additionally supports `ArrowLeft`/`ArrowRight` (±1s), `Home` (`00:00`), and `End` (`00:30`).

---

## 7. Automated Test Results

Command: `node tests/playback-engine.test.mjs` — **10/10 Passed** (exit code `0`):
- Canonical duration is exactly `30` seconds across `8` scenes.
- Timeline is continuous with zero gaps or overlaps (`3/3/4/4/4/4/4/4`).
- Active scene resolves accurately at every boundary (`0`, `2.999`, `3`, `5.999`, `6`, `9.999`, `10`, `13.999`, `14`, `17.999`, `18`, `21.999`, `22`, `25.999`, `26`, `29.999`, `30`).
- Out-of-bounds and `NaN` seek values clamp cleanly to `[0, 30]`.
- Pause/resume progression, tab-suspension delta clamping (`maxDelta = 0.25s`), and exact completion at `30s` behave deterministically.
- Normalized `sceneProgress` computes accurately within scenes.
- Previous/next scene jump logic respects restart threshold.
- All eight subtitle lines and types match specification verbatim.
- All eight `frame-01.webp`–`frame-08.webp` assets exist on disk.
- `AUDIO_TRACKS` entries are strictly `null` while no audio stems exist.

---

## 8. Build & Lint Results

- **`npm run lint` (`eslint .`):** **Passed** — exit code `0`, `0` errors, `0` warnings.
- **`npm run build` (`vite build`):** **Passed** — exit code `0`, built in `1.48s`:
  - `dist/index.html` — `1.01 kB` (`gzip: 0.54 kB`)
  - `dist/assets/index-C6NrXLMk.css` — `41.81 kB` (`gzip: 7.81 kB`)
  - `dist/assets/index-DbRYZrJh.js` — `383.24 kB` (`gzip: 128.23 kB`)
  - `dist/assets/heroAtmosphere-CQiQg7J8.js` — `558.43 kB` (`gzip: 138.77 kB`, lazy-loaded Three.js chunk)
- **Dev server:** Running at `http://localhost:5173/`.

---

## 9. Browser QA Results

- **Status: Not completed (blocked by environment).**
- Attempted automated inspection against `http://localhost:5173/` via the browser subagent, which failed with:
  > `Could not find DevToolsActivePort for chrome at DevToolsActivePort (ENOENT)`
- Once Chrome is running with remote debugging enabled (`chrome://inspect/#remote-debugging`), run live visual QA for playback transitions, scrubbing/dragging, completion & replay states, subtitle legibility, mobile viewport layout, and console diagnostics.

---

## 10. Remaining Limitations

- Automated live browser QA could not run in this environment due to unavailable Chrome remote debugging.
- No real voiceover or music audio stems exist yet in `public/assets/audio/`; player runs cleanly as a silent director's cut ready for stems.
- Generated storyboard plates are `1672 × 941` (~16:9) as documented in `docs/storyboard-assets.md`.
- Lazy-loaded `heroAtmosphere` Three.js chunk exceeds Vite's 500 kB advisory warning (`138.77 kB` gzipped).


