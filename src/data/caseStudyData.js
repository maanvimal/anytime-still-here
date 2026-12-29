/**
 * Structured client-presentation & case-study content for ANYTIME. STILL HERE.
 *
 * Strictly grounded in the assignment brief, docs/character-bibles.md,
 * docs/visual-style-bible.md, docs/storyboard-assets.md, and package.json.
 * Zero invented client names, research stats, campaign results, or unconfirmed tools.
 */

export const BRIEF_CONTENT = Object.freeze({
  index: '02',
  tag: 'THE BRIEF',
  heading: 'Enterprise reliability, delivered in one quiet conversation.',
  lead: 'A Fortune 500 company is launching an always-on WhatsApp customer-support assistant. The 30-second film needs to make 24/7 availability feel effortless, immediate, and unmistakably human.',
  items: Object.freeze([
    {
      label: 'CLIENT CHALLENGE',
      value:
        'A Fortune 500 organization launching a WhatsApp customer-support assistant available day and night needs a launch film that earns immediate trust without leaning on cold automation tropes.',
    },
    {
      label: 'COMMUNICATION OBJECTIVE',
      value:
        'Communicate clearly in 30 seconds that customers can reach real help whenever a question arises—without hold queues, office-hour cutoffs, or friction.',
    },
    {
      label: 'INTENDED AUDIENCE',
      value:
        'Everyday customers across varied schedules and time zones—working professionals, late-night travellers, and early-morning business owners—who rely on messaging they already use.',
    },
    {
      label: 'CORE MESSAGE',
      value:
        'Always-on WhatsApp support is present whenever life happens: fast, direct, and reassuring at any hour.',
    },
    {
      label: 'DESIRED TAKEAWAY',
      value:
        '“No matter when I need help, support is already right here in my pocket.”',
    },
  ]),
});

export const INSIGHT_CONTENT = Object.freeze({
  index: '03',
  tag: 'THE CREATIVE INSIGHT',
  statement: "Customers don't experience problems according to office hours.",
  body: 'A missed update interrupts a focused afternoon. A travel question hits near midnight. An early supply issue surfaces before the sun rises. Rather than showing a global call center or an abstract clock, the film grounds 24/7 availability in three ordinary people at three distinct moments of the day.',
  moments: Object.freeze([
    {
      id: 'moment-office',
      sceneId: 'scene-01',
      time: 'AFTERNOON',
      role: 'Office Professional',
      environment: 'Office Desk',
      note: 'Needs a fast answer mid-task without breaking focus or waiting on a callback.',
      image: '/assets/storyboard/frame-01.webp',
      alt: 'Office professional reaching for his smartphone beside a laptop in afternoon light.',
    },
    {
      id: 'moment-airport',
      sceneId: 'scene-04',
      time: '11:48 PM',
      role: 'Airport Traveller',
      environment: 'Late-Night Terminal',
      note: 'Faces uncertainty long after conventional service desks and call lines have closed.',
      image: '/assets/storyboard/frame-04.webp',
      alt: 'Airport traveller checking her smartphone in a late-night terminal.',
    },
    {
      id: 'moment-cafe',
      sceneId: 'scene-06',
      time: '05:32 AM',
      role: 'Café Owner',
      environment: 'Before Sunrise',
      note: 'Prepares to open for the day with calm clarity before the rest of the city wakes.',
      image: '/assets/storyboard/frame-06.webp',
      alt: 'Café owner smiling at his smartphone as sunrise light enters his café.',
    },
  ]),
});

export const DIRECTION_CONTENT = Object.freeze({
  index: '05',
  tag: 'CREATIVE DIRECTION',
  heading: 'Cinematic × futuristic hybrid.',
  lead: 'Observed commercial photography anchored by natural skin tones and tactile materials—elevated by a single, restrained emerald signal representing calm intelligence.',
  pillars: Object.freeze([
    {
      title: 'Photorealistic Human Storytelling',
      detail:
        'Three locked character bibles preserve consistent hair, complexion, wardrobe, and accessories across every beat—prioritizing believable emotion over stylized perfection.',
    },
    {
      title: 'Restrained Emerald Technology',
      detail:
        'No holograms, neon clutter, or invented chat interfaces. Deep emerald light acts as a subtle practical cue and screen glow—clean, quiet, and materially plausible.',
    },
    {
      title: '16:9 Commercial Framing',
      detail:
        '35–50mm observational framing for human context, 70–100mm macro/product optics for device details, and intentional negative space reserved for messaging overlays.',
    },
  ]),
  swatches: Object.freeze([
    {
      name: 'Deep Emerald',
      hex: '#0B4A3D — #176B54',
      role: 'Primary technology accent & practical glow',
      style: 'linear-gradient(135deg, #0b4a3d 0%, #176b54 100%)',
    },
    {
      name: 'Near-Black Charcoal',
      hex: '#151918 — #242826',
      role: 'Shadow foundation, wardrobe & product void',
      style: 'linear-gradient(135deg, #101413 0%, #242826 100%)',
    },
    {
      name: 'Warm Ivory',
      hex: '#F2EBDD',
      role: 'Shirts, knitwear, dawn highlights & primary copy',
      style: '#f2ebdd',
    },
    {
      name: 'Luminous Signal',
      hex: '#2FD48C',
      role: 'Restrained UI progress & active presence cue',
      style: '#2fd48c',
    },
  ]),
  plates: Object.freeze([
    {
      id: 'plate-day',
      sceneId: 'scene-01',
      label: 'OFFICE · AFTERNOON KEY',
      detail: 'Warm window light, crisp charcoal overshirt, subtle emerald glass reflections.',
      image: '/assets/storyboard/frame-01.webp',
      alt: 'Office lighting study from Scene 01.',
    },
    {
      id: 'plate-night',
      sceneId: 'scene-04',
      label: 'AIRPORT · LATE NIGHT',
      detail: 'Cool blue terminal ambient balanced with natural skin and muted green accents.',
      image: '/assets/storyboard/frame-04.webp',
      alt: 'Airport night lighting study from Scene 04.',
    },
    {
      id: 'plate-product',
      sceneId: 'scene-08',
      label: 'PRODUCT · DARK STUDIO',
      detail: 'Dark graphite device, controlled emerald rim reflections, clean negative space.',
      image: '/assets/storyboard/frame-08.webp',
      alt: 'Dark emerald studio product frame from Scene 08.',
    },
  ]),
});

export const WORKFLOW_STEPS = Object.freeze([
  {
    step: '01',
    title: 'Brief Interpretation & Concept Development',
    status: 'completed',
    detail:
      'Defined the core insight, tagline (“Support doesn’t clock out.”), and the 30-second day-to-night-to-dawn structure.',
  },
  {
    step: '02',
    title: 'Character Development & Visual Continuity',
    status: 'completed',
    detail:
      'Authored three character bibles and generated casting reference sheets for the Office Professional, Airport Traveller, and Café Owner.',
  },
  {
    step: '03',
    title: 'Storyboard & Shot Composition',
    status: 'completed',
    detail:
      'Locked the canonical eight-scene timeline (3 / 3 / 4 / 4 / 4 / 4 / 4 / 4 s = 30.0s), master style bible, framing rules, and subtitle script.',
  },
  {
    step: '04',
    title: 'Still Image Production & Optimization',
    status: 'completed',
    detail:
      'Generated eight photorealistic 16:9 storyboard frames using character sheets as references, converted to WebP (1672 × 941, quality 94).',
  },
  {
    step: '05',
    title: 'Interactive Case Study & Dual-Format Presentation',
    status: 'completed',
    detail:
      'Built the React + Vite case study, Three.js hero environment, GSAP choreography, and side-by-side 16:9 / 9:16 campaign exhibition with native video controls.',
  },
  {
    step: '06',
    title: 'Finished Campaign Video Integration',
    status: 'completed',
    detail:
      'Integrated the final 30-second 1920 × 1080 landscape and 1080 × 1920 portrait MP4 masters (H.264, 30 fps, embedded AAC stereo audio) with real extracted posters.',
  },
  {
    step: '07',
    title: 'Client Sign-Off & Deployment Variants',
    status: 'proposed',
    detail:
      'Proposed next pass: official client brand sign-off, localized/regional variants, and live cross-device review across final distribution channels.',
  },
]);

export const TOOLCHAIN_CONFIRMED = Object.freeze([
  {
    name: 'React + Vite',
    role: 'Modular SPA architecture, code splitting, and production bundling.',
  },
  {
    name: 'JavaScript (ES Modules)',
    role: 'Canonical 30-second timing contract, playback clock, and deterministic unit tests.',
  },
  {
    name: 'Three.js',
    role: 'Lazy-loaded abstract WebGL hero atmosphere with pointer parallax and CSS fallback.',
  },
  {
    name: 'GSAP + ScrollTrigger',
    role: 'Hero line reveals, subtle scroll parallax, modal cross-transitions, and subtitle entrance motion.',
  },
  {
    name: 'Vanilla CSS + Tokens',
    role: 'Design-token system, sharp editorial geometry, and responsive layouts with reduced-motion support.',
  },
  {
    name: 'Lucide React',
    role: 'Minimal, accessible stroke iconography across navigation and player transport controls.',
  },
  {
    name: 'Built-in Image Generation',
    role: 'Produced the three character reference sheets and eight photorealistic storyboard source plates.',
  },
  {
    name: 'Pillow',
    role: 'Converted generated source frames to optimized WebP assets (quality 94, 1672 × 941).',
  },
  {
    name: 'FFmpeg & ffprobe',
    role: 'Verified final MP4 dimensions, durations, codecs, audio levels, and extracted native poster frames.',
  },
  {
    name: 'ESLint & Node.js',
    role: 'Static linting hygiene and automated timing/asset verification tests.',
  },
]);

export const TOOLCHAIN_PROPOSED = Object.freeze([
  {
    name: 'Official Brand & Legal Sign-Off',
    role: 'Final client review, logo lockup clearance, and platform compliance checks prior to public launch.',
  },
  {
    name: 'Localized & Regional Cuts',
    role: 'Adapt end-frame copy, subtitles, or regional language versions once the campaign rolls out.',
  },
  {
    name: 'Distribution Encoding & CDN Delivery',
    role: 'Generate adaptive streaming variants (e.g., HLS/DASH or compressed web tiers) for high-traffic launch.',
  },
]);

export const REFLECTION_CONTENT = Object.freeze({
  index: '08',
  tag: 'CREATIVE REFLECTION',
  heading: 'Restraint creates trust.',
  intro:
    'Honest notes on the creative and engineering decisions behind this presentation—and where a full commercial production would elevate it next.',
  points: Object.freeze([
    {
      title: 'Why the three-character structure works',
      detail:
        'A single protagonist shows convenience; three distinct people across different professions and hours prove universality. Viewers recognize their own rhythm inside at least one moment.',
    },
    {
      title: 'Why day → night → dawn communicates availability',
      detail:
        'Time is easier to feel through light than through a clock graphic. Moving from warm afternoon glass through cool midnight terminal light into golden sunrise turns “24/7” into a lived arc.',
    },
    {
      title: 'Balancing human emotion with technology',
      detail:
        'Keeping phone screens clean and technology cues limited to a soft emerald glow lets human relief carry the story—framing WhatsApp support as calm presence rather than flashy machinery.',
    },
    {
      title: 'What the dual-format delivery adds',
      detail:
        'Shipping native 1920 × 1080 landscape and 1080 × 1920 portrait masters preserves framing intent across presentations and mobile feeds instead of cropping a single cut down to fit.',
    },
    {
      title: 'Next iteration focus',
      detail:
        'Run a live cross-device browser QA pass across desktop, tablet, and mobile viewports, add adaptive streaming/compressed web tiers for faster mobile loading, and incorporate final client sign-off notes.',
    },
  ]),
});
