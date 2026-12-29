# ANYTIME. STILL HERE.

**ANYTIME. STILL HERE.** is a 30-second campaign concept for a Fortune 500 company’s always-on WhatsApp customer-support assistant. The story follows an office professional in the afternoon, a traveller at an airport late at night, and a café owner before sunrise; a restrained emerald response cue connects their moments and makes round-the-clock support feel human and dependable. This repository presents the concept, its character and visual references, eight timed storyboard frames, and landscape and portrait campaign video masters in an interactive React website.

## Assignment objective

The ID8NXT Creative Producer take-home asks for a 30-second film concept, a 6–10-frame storyboard, and a webpage presenting the idea, storyboard, and timed playback. The project delivers an eight-frame storyboard and an interactive presentation site with both 30-second campaign formats. Generated video, a vertical social cut, and a production plan are optional extensions; the two supplied video masters are included as final campaign assets, and the site documents completed versus proposed production work.

## Creative rationale

**Insight:** Customers do not experience problems according to office hours.

The day-to-night-to-dawn progression turns “24/7” into a lived experience instead of a graphic claim. Three familiar situations broaden the promise beyond a single customer: a workday problem, an after-hours travel question, and an early-morning business routine. Natural skin tones, warm ivory, charcoal, and a quiet emerald signal keep the human response in focus. The landscape and portrait films are separate native-format masters, so each can preserve its intended framing.

## Deliverables

- **Interactive presentation:** React/Vite single-page website with concept and production case study, storyboard gallery, scene detail viewer, and video exhibition.
- **Landscape campaign master:** [`public/assets/projects/anytime-still-here/anytime-still-here-landscape.mp4`](public/assets/projects/anytime-still-here/anytime-still-here-landscape.mp4) — H.264, 1920 × 1080, 16:9, 30 seconds, 30 fps, stereo AAC.
- **Portrait campaign master:** [`public/assets/projects/anytime-still-here/anytime-still-here-portrait.mp4`](public/assets/projects/anytime-still-here/anytime-still-here-portrait.mp4) — H.264, 1080 × 1920, 9:16, 30 seconds, 30 fps, stereo AAC.
- **Eight storyboard frames:** `public/assets/storyboard/frame-01.webp` through `frame-08.webp`, each 1672 × 941 px, landscape. Storyboard frames remain creative-development assets and are not substitutes for the video masters.
- **Character reference sheets:** Three PNG sheets in `public/assets/characters/`.
- **Project documentation:** Character and style bibles, storyboard asset notes, phase reports, QA checklist, and project plan in [`docs/`](docs/).

### Storyboard overview

| Frame | Time | Scene |
| --- | --- | --- |
| 01 | 00:00–00:03 | The Problem — office professional notices a problem and turns to his phone. |
| 02 | 00:03–00:06 | The Message — close-up with clean screen space for UI composition. |
| 03 | 00:06–00:10 | The Answer — abstract emerald response cue and visible relief. |
| 04 | 00:10–00:14 | After Hours — traveller checks her phone in a late-night airport. |
| 05 | 00:14–00:18 | Still Connected — reassured traveller and blank phone screen. |
| 06 | 00:18–00:22 | Before Sunrise — café owner checks his phone as the café opens. |
| 07 | 00:22–00:26 | The Bigger Picture — all three characters across their environments. |
| 08 | 00:26–00:30 | The Brand Reveal — unbranded smartphone product hero. |

## Implementation and tools

### Confirmed tools used

| Tool | Use |
| --- | --- |
| React and JavaScript (ES modules) | Component-based presentation and interactions. |
| Vite | Local development and production build. |
| GSAP | Section and scene transition motion. |
| Three.js | Lazy-loaded ambient 3D hero environment with a CSS fallback. |
| Vanilla CSS | Responsive layouts, design tokens, and reduced-motion styling. |
| Lucide React | Interface icons. |
| Built-in image generation | Character reference sheets and storyboard source images. |
| Pillow | Conversion of storyboard source images to WebP. |
| FFmpeg and ffprobe | Video metadata/audio inspection and poster-frame extraction. |
| Node.js and ESLint | Playback-engine tests and static linting. |

### Proposed future-production tools or steps

No specific vendor or software is committed for uncompleted production. Client and legal sign-off, localized versions, and adaptive streaming/CDN delivery are proposed next steps. Recording voiceover, creating original music and sound design, compositing final messaging UI, and preparing an official logo lockup also remain future production work.

## Production workflow

1. Interpret the brief and lock the 30-second story and scene timing.
2. Establish character identities and the master visual style.
3. Generate and document eight individual storyboard frames.
4. Integrate the supplied landscape and portrait video masters and verify their metadata.
5. Present the concept, storyboard, production approach, and reflection in the website.
6. Run playback-engine tests, lint, and the production build.

The repository’s production section separates completed tasks from proposed full-production work. It does not claim client approval or campaign results.

## Run locally

Requires Node.js and npm. From the project root:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`). The video controls are native browser controls; playback begins when a viewer chooses to play a video.

## Tests and verification

```sh
node tests/playback-engine.test.mjs
npm run lint
npm run build
```

Verified in this workspace:

- Playback-engine suite: **10/10 passed**, including 30-second timing, all eight scene boundaries, seek clamping, subtitles, and storyboard file presence.
- Storyboard mapping: all eight configured scene paths resolve to the matching `frame-01.webp`–`frame-08.webp` files.
- MP4 metadata: landscape 1920 × 1080 and portrait 1080 × 1920; both are 30 seconds, H.264 video with stereo AAC audio.
- Lint: **passed**.
- Production build: **passed**. Vite reports an advisory that the lazy-loaded Three.js chunk is larger than 500 kB before gzip (138.77 kB gzipped in this build).
- Browser-based visual QA: **not performed**; the phase reports record that remote Chrome debugging was unavailable in the production environment.

## Limitations and next improvement

The campaign masters contain a small badge baked into the supplied source renders. The source videos are preserved unchanged. The generated storyboard frames are 1672 × 941 rather than full 1920 × 1080, and generated character details can vary slightly between images. The MP4s are full-size masters; an adaptive or compressed web delivery tier would improve load times, especially on mobile. A cross-device browser QA pass is also still needed before a production launch.

**Possible future improvement:** create adaptive streaming or smaller web delivery encodes from the approved masters, then verify playback and layout across desktop, tablet, and mobile browsers.

## More project detail

- [Character bibles](docs/character-bibles.md)
- [Visual style bible](docs/visual-style-bible.md)
- [Storyboard assets and continuity audit](docs/storyboard-assets.md)
- [Final submission report](docs/final-submission-report.md)
- [Phase 08 report](docs/phase-08-report.md)
- [QA checklist](docs/qa-checklist.md)
