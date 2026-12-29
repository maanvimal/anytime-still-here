# Project Plan — ANYTIME. STILL HERE.

> **Status note:** This document records the original implementation plan. Its phase roadmap and items labeled “Planned” are historical and have been superseded by the completion reports, especially [`phase-08-report.md`](phase-08-report.md) and [`final-submission-report.md`](final-submission-report.md). The current implementation includes the 30-second playback experience, eight storyboard scenes, and landscape and portrait MP4 masters. See the root README for the current verified project summary.

## 1. Project Overview

- **Title:** ANYTIME. STILL HERE.
- **Format:** Interactive 30-second advertising film presentation
- **Context:** ID8NXT take-home creative assignment
- **Subject:** Fortune 500 always-on WhatsApp customer-support assistant
- **Creative Direction:** Cinematic × futuristic hybrid communicating quiet, dependable 24/7 availability.

---

## 2. Technical Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| UI Framework | React | Modular component architecture |
| Build Tool | Vite | Fast dev server and optimized production bundles |
| Language | JavaScript (ES Modules) | Clear, accessible, low-overhead codebase |
| Motion | GSAP | Sequenced scene transitions and timeline choreography |
| 3D / Atmosphere | Three.js | Subtle spatial/ambient visual environment |
| Styling | Vanilla CSS + Custom Properties | Token-driven editorial styling without bloat |
| Icons | Lucide React | Crisp, minimal interface icons |
| Linting | ESLint | Static analysis and React hooks hygiene |

---

## 3. Repository Architecture

```text
anytime-still-here/
├── public/
│   ├── assets/
│   │   ├── storyboard/      # Final artwork for the 8 storyboard scenes
│   │   ├── backgrounds/     # Ambient textures and backdrop plates
│   │   ├── textures/        # WebGL / Three.js surface textures
│   │   └── audio/           # Optional ambient score and SFX stems
│   └── fonts/               # Self-hosted display, sans, and mono webfonts
├── src/
│   ├── components/
│   │   ├── navigation/      # Persistent editorial header & chapter nav
│   │   ├── hero/            # Opening presentation framing components
│   │   ├── storyboard/      # Scene frame, caption, and board views
│   │   ├── player/          # Transport controls, scrubber, timecode HUD
│   │   └── presentation/    # Editorial callouts, notes, and dividers
│   ├── sections/            # High-level page/presentation sections
│   ├── scenes/              # Individual scene view modules (Scenes 01–08)
│   ├── animations/          # Pure GSAP timelines & transition helpers
│   ├── three/               # Isolated Three.js scene, shaders, render loop
│   ├── data/                # Structured content & timing contracts
│   ├── hooks/               # Reusable React hooks (playback, media, viewport)
│   ├── styles/              # Design tokens and global base CSS
│   └── utils/               # Time formatting, clamping, scene lookup helpers
├── docs/
│   ├── project-plan.md
│   ├── design-system.md
│   └── qa-checklist.md
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## 4. Core Architectural Contracts

### 4.1 Film Timing & Eight-Scene Structure
- Total runtime is locked to **exactly 30.000 seconds** (`FILM_CONFIG.durationSeconds = 30`).
- Film consists of **8 sequential storyboard scenes** (`FILM_CONFIG.sceneCount = 8`), each defined in `src/data/` with explicit `startTime` and `endTime` boundaries covering `[0, 30]` with zero gaps or unintended overlaps.
- All presentation copy, scene metadata, voiceover lines, and asset paths stay strictly in `src/data/`, decoupled from React UI components.

### 4.2 Shared Time-Based Playback Engine (Planned)
- A single authoritative clock (e.g., `usePlaybackEngine` in `src/hooks/`) tracks `currentTime` (`0` to `30`), `isPlaying`, `activeSceneIndex`, and `progress` (`0` to `1`).
- Supports four deterministic controls:
  - **Play** — resumes from `currentTime` using `requestAnimationFrame` delta timing (and optional audio sync).
  - **Pause** — freezes `currentTime` precisely without drift.
  - **Restart** — resets `currentTime` to `0` and restarts cleanly.
  - **Seek** — clamps target time to `[0, 30]` and synchronizes active scene, visual transitions, and HUD timecode immediately.
- Playback state drives visual components, GSAP transition progress, and Three.js uniforms from the same clock to prevent desynchronization.

### 4.3 Animation & WebGL Separation
- All GSAP timelines and easing definitions live inside `src/animations/` as reusable modules accepting DOM refs/selectors and returning cleanup functions (`gsap.context()`).
- All Three.js initialization, camera/resize management, shader logic, and disposal live inside `src/three/`, mounted via a thin React canvas wrapper.
- Full `prefers-reduced-motion` compliance and WebGL graceful degradation are mandatory.

### 4.4 Responsive Strategy
- Mobile-first fluid tokens (`clamp()`) covering desktop (`>= 1280px`), tablet (`768px–1279px`), and mobile (`< 768px`).
- Film stage locks to `16:9` aspect ratio with safe letterbox/viewport containment across orientations.

---

## 5. Phased Development Roadmap

| Phase | Name | Scope | Status |
| --- | --- | --- | --- |
| **01** | **Foundation & Architecture** | Vite + React setup, dependencies, directory scaffold, design tokens, base styles, core film contract, docs, build & lint verification. | Complete (pending approval) |
| **02** | **Content & Film Data Model** | Finalize 8-scene storyboard script, exact 30s timecodes, voiceover/copy, visual cues, and asset manifest in `src/data/`. | Planned |
| **03** | **Shared Playback Engine** | Build `usePlaybackEngine` hook, time/scene utilities, deterministic play/pause/restart/seek, keyboard shortcuts, and unit-level timing checks. | Planned |
| **04** | **Editorial Layout & Presentation** | Build navigation, hero framing, responsive storyboard overview, and presentation sections using design tokens. | Planned |
| **05** | **Film Player & Scene Modules** | Implement the 8 scene components, player stage, minimal transport bar, scrubber, and timecode readout bound to the shared clock. | Planned |
| **06** | **GSAP & Three.js Layer** | Author cinematic scene transitions in `src/animations/`, subtle ambient WebGL environment in `src/three/`, and reduced-motion fallbacks. | Planned |
| **07** | **Media, Audio & QA Polish** | Integrate final storyboard assets, optional audio cues, self-hosted fonts, full QA checklist pass, performance & responsive tuning. | Planned |
