# Phase 08 Completion Report — Real Film Integration, Video Gallery & Storyboard Zoom Fix

**Project:** `ANYTIME. STILL HERE. — Support doesn't clock out.`  
**Directory:** `project root`  
**Local URL:** `http://localhost:5173/`  
**Date:** 2026-12-29  

---

## 1. Source Video Inspection & Public Asset Integration

The requested `vid/` folder name was not present; the actual source folder found in the workspace is **`vid file/`** (originals untouched). Both MP4 masters were inspected directly with `ffprobe` and `ffmpeg` (volumedetect), copied byte-for-byte with zero recompression, and SHA-256 verified:

| Role | Original Source | Final Public Asset Path | Resolution / Ratio | Duration / FPS | Codec / Audio | File Size | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Landscape Master | `vid file/landscape.mp4` | `/assets/projects/anytime-still-here/anytime-still-here-landscape.mp4` | **`1920 × 1080` (`16:9`)** | `30.000s` / `30 fps` | H.264 Main (`yuv420p`, bt709) + AAC-LC stereo (`44.1 kHz`, mean `-21.3 dB`, max `-2.3 dB`) | `34,877,575` B | `FFBF97B6...E08E7` (identical) |
| Portrait Master | `vid file/potrait.mp4` | `/assets/projects/anytime-still-here/anytime-still-here-portrait.mp4` | **`1080 × 1920` (`9:16`)** | `30.000s` / `30 fps` | H.264 Main (`yuv420p`, bt709) + AAC-LC stereo (`44.1 kHz`, mean `-22.1 dB`, max `-1.2 dB`) | `36,535,873` B | `65A244BB...B2484` (identical) |

*Note:* Lightweight native poster frames were extracted directly from each real MP4 (`t = 1.5s`) via `ffmpeg` (never using storyboard stills as video substitutes):
- `/assets/projects/anytime-still-here/poster-landscape.jpg` (`108,026` B)
- `/assets/projects/anytime-still-here/poster-portrait.jpg` (`79,923` B)

*(Note: Both source MP4 masters include a subtle creator watermark badge in the lower-right corner baked into the source files; untouched as originals were copied verbatim.)*

---

## 2. Video Integration & Midnight-Ryu Exhibition Layout

Replaced the silent storyboard player inside `#the-film` with the real dual-format MP4 exhibition, adapting a reference portfolio presentation layout:

- **New data contract (`src/data/filmConfig.js`):** Added `CAMPAIGN_VIDEOS` (metadata, resolutions, durations, paths, real posters, accessibility labels, supporting story copy). Removed outdated `"silent cut"` / `"audio ready"` messaging from `FILM_STAGE_CONTENT`.
- **New component (`src/components/player/CampaignVideoCard.jsx`):** Renders real HTML5 `<video controls playsInline preload="metadata">` with native play/pause, scrubbing, volume, and fullscreen controls, explicit `width`/`height`, `object-fit: contain` (zero cropping), subtle emerald corner reticles, graceful load-error fallback, and independent playback (starting one pauses the sibling so stereo audio tracks never overlap).
- **Updated section (`src/sections/FilmStageSection.jsx` + `src/styles/videoGallery.css`):**
  - **Desktop (`> 960px`):** `16:9` landscape video (`flex: 1.62`) + editorial campaign story block (`ANYTIME. STILL HERE.`, `Support doesn't clock out.`, *"Three lives. Three different moments. One constant: support that never clocks out."*) on the left; `9:16` portrait video (`flex: 1`, `max-width: 26.5rem`) on the right preserving its complete vertical aspect ratio.
  - **Tablet / Mobile (`<= 960px`):** Stacks cleanly — landscape video first, campaign story block, portrait video beneath centered with unclipped controls and zero horizontal overflow.
- **Hero CTA behavior (`src/App.jsx`):** `WATCH THE FILM` scrolls smoothly to `#the-film`, highlights the landscape frame, and focuses the `<video>` element **without** autoplaying sound.
- **Preserved work:** Existing Hero (Three.js + CSS fallback), GSAP reveals, navigation, Brief, Insight, Concept, Creative Direction, Storyboard, Production, Reflection, `playbackEngine.js`, and `tests/playback-engine.test.mjs` all remain intact.

---

## 3. Storyboard Cropping & Zoom Fix

**Root cause confirmed in `src/styles/experience.css`:**
`.scene-modal__figure` capped container height at `max-height: 58svh` with `aspect-ratio: 16/9` and `overflow: hidden`, while `.scene-modal__image` used **`object-fit: cover`**. On wide/laptop viewports where the frame's natural height exceeded `58svh`, `object-fit: cover` sliced off the top and bottom of characters and compositions.

**Fixes applied (`src/components/storyboard/SceneDetailModal.jsx` + `src/styles/experience.css`):**
1. Switched `.scene-modal__image` to **`object-fit: contain; object-position: center center;`** with `width: auto; height: auto; max-width: 100%; max-height: min(64svh, 660px);` inside a centered flex `.scene-modal__figure` — the entire original `1672 × 941` frame is always visible with zero cropping.
2. Added a clean **Zoom / Fit Frame** button (`ZoomIn`/`ZoomOut`) and click-to-toggle zoom. When zoomed (`.scene-modal__figure.is-zoomed`), the container switches to `overflow: auto; align-items: flex-start; justify-content: flex-start;` so the top edge of every image stays fully reachable and never gets clipped outside the viewport.
3. Improved thumbnail framing on `.story-card__image` (`object-position: center 22%;`) so upper heads stay protected during subtle hover zoom.
4. Preserved `Escape` (exits zoom first, then closes modal), `ArrowLeft`, `ArrowRight`, `Home`, `End`, focus restoration, thumbnail strip, and all 8 untouched WebP files.

---

## 4. Case-Study Content Updates

- Updated `src/data/caseStudyData.js`, `src/data/filmConfig.js`, `src/sections/StoryboardSection.jsx`, and `src/sections/ProductionSection.jsx` to remove outdated statements claiming the project is only a silent storyboard cut.
- Marked Production Workflow Steps 05 & 06 accurately as **`COMPLETED`** reflecting both finished 30-second MP4 masters (`1920 × 1080` and `1080 × 1920`, embedded stereo AAC audio).
- Added **`FFmpeg & ffprobe`** to Confirmed Toolchain (actually used for metadata inspection, audio verification, and poster extraction).
- Updated Proposed Toolchain strictly to realistic future steps (official brand/legal sign-off, regional variants, adaptive distribution encoding).
- Kept the 8-frame storyboard presented honestly as behind-the-scenes creative development. No fabricated approvals, metrics, or audience results were added.

---

## 5. Verification & Test Results

- **Byte-for-byte copy & SHA-256 verification:** Passed (both MP4s match source hashes identically).
- **Audio stream check (`ffmpeg volumedetect`):** Passed — confirmed real stereo AAC audio in both files (landscape mean `-21.3 dB`, portrait mean `-22.1 dB`).
- **Asset integrity check (Node):** Passed (`ALL_ASSETS_OK=true` — both MP4s, both posters, all 8 WebP frames present and non-empty).
- **`node tests/playback-engine.test.mjs`:** **10/10 passed** (exit `0`).
- **`npm run lint` (`eslint .`):** **Passed** (exit `0`, `0` errors, `0` warnings).
- **`npm run build` (`vite build`):** **Passed** (exit `0`, `1.39s`):
  - `dist/index.html` — `1.00 kB` (`gzip: 0.53 kB`)
  - `dist/assets/index-CcCGgaR1.css` — `48.61 kB` (`gzip: 8.42 kB`)
  - `dist/assets/index-ByYE6fiI.js` — `392.06 kB` (`gzip: 131.50 kB`)
  - `dist/assets/heroAtmosphere-CQiQg7J8.js` — `558.43 kB` (`gzip: 138.77 kB`, lazy-loaded Three.js chunk)
- **Live browser QA:** Not executed automatically in this environment (Chrome `DevToolsActivePort` unavailable); manual verification recommended at `http://localhost:5173/`.

---

## 6. Development Server Status

- Restarting / verified on **`http://localhost:5173/`** (status recorded in final reply).

---

## 7. Remaining Limitations

- Automated visual browser testing remains unavailable in this environment (`chrome.exe` / `DevToolsActivePort` absent).
- Both MP4 files are full-quality ~33–35 MB masters (served locally via Vite with `preload="metadata"` so neither fully downloads before play); adaptive web compression/HLS would be ideal before high-traffic public deployment.
- Source MP4 files include a small circular badge in the lower-right corner baked into the original renders in `vid file/`; left unmodified per instructions.


