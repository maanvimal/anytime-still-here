/**
 * Canonical single source of truth for ANYTIME. STILL HERE.
 *
 * Locked 30.000-second runtime across eight storyboard scenes matching the
 * approved character bibles, visual style bible, generated WebP plates,
 * and Phase 05 synchronized subtitle script:
 *   Scene 01: 0–3s  (3s) — Office Professional
 *   Scene 02: 3–6s  (3s) — Office Professional (macro hands/phone)
 *   Scene 03: 6–10s (4s) — Office Professional (emerald answer glow)
 *   Scene 04: 10–14s (4s) — Airport Traveller (late night terminal)
 *   Scene 05: 14–18s (4s) — Airport Traveller (reassured close-up)
 *   Scene 06: 18–22s (4s) — Café Owner (before sunrise)
 *   Scene 07: 22–26s (4s) — All Three Characters (unified motif)
 *   Scene 08: 26–30s (4s) — Product Hero (dark emerald studio)
 */

export const FILM_CONFIG = Object.freeze({
  title: 'ANYTIME. STILL HERE.',
  titleLines: Object.freeze(['ANYTIME.', 'STILL HERE.']),
  tagline: "Support doesn't clock out.",
  durationSeconds: 30,
  sceneCount: 8,
  aspectRatio: '16:9',
  channel: 'WhatsApp Business Support',
  clientContext: 'Fortune 500 Always-On Care Film',
  playbackControls: Object.freeze(['play', 'pause', 'restart', 'seek']),
});

/**
 * Verified finished campaign video masters (copied byte-for-byte from `vid file/`
 * into `public/assets/projects/anytime-still-here/` — SHA-256 verified).
 * Posters were extracted directly from each corresponding MP4 via FFmpeg.
 */
export const CAMPAIGN_VIDEOS = Object.freeze({
  landscape: Object.freeze({
    id: 'landscape-master',
    format: '16:9',
    badge: '16:9 · LANDSCAPE MASTER',
    title: 'Widescreen Campaign Film',
    resolution: '1920 × 1080',
    durationLabel: '00:30',
    fps: '30 fps',
    codec: 'H.264 / AAC Stereo',
    width: 1920,
    height: 1080,
    src: '/assets/projects/anytime-still-here/anytime-still-here-landscape.mp4',
    poster: '/assets/projects/anytime-still-here/poster-landscape.jpg',
    ariaLabel:
      'ANYTIME. STILL HERE. — 16:9 landscape campaign film (1920 by 1080, 30 seconds)',
    description:
      'Horizontal widescreen cut composed for desktop screening, client presentations, and wide displays.',
  }),
  portrait: Object.freeze({
    id: 'portrait-master',
    format: '9:16',
    badge: '9:16 · PORTRAIT MASTER',
    title: 'Vertical Campaign Film',
    resolution: '1080 × 1920',
    durationLabel: '00:30',
    fps: '30 fps',
    codec: 'H.264 / AAC Stereo',
    width: 1080,
    height: 1920,
    src: '/assets/projects/anytime-still-here/anytime-still-here-portrait.mp4',
    poster: '/assets/projects/anytime-still-here/poster-portrait.jpg',
    ariaLabel:
      'ANYTIME. STILL HERE. — 9:16 portrait campaign film (1080 by 1920, 30 seconds)',
    description:
      'Dedicated vertical framing of the same campaign designed natively for mobile and story placements.',
  }),
  story: Object.freeze({
    eyebrow: 'DUAL-FORMAT CAMPAIGN · 00:30 · 16:9 & 9:16',
    title: 'ANYTIME. STILL HERE.',
    tagline: "Support doesn't clock out.",
    supportingCopy:
      'Three lives. Three different moments. One constant: support that never clocks out.',
    detail:
      'Both finished campaign masters are presented side by side in their native aspect ratios—no forced cropping, independent playback, full scrubbing, volume, and fullscreen controls. The eight-frame storyboard below remains available as behind-the-scenes creative development.',
    closingLine:
      'Same 30-second story. Delivered natively for widescreen and mobile viewing.',
  }),
});

/**
 * Legacy optional audio stem hook retained for standalone timing utility tests.
 * Finished MP4 campaign videos carry embedded stereo AAC audio natively.
 */
export const AUDIO_TRACKS = Object.freeze({
  voiceover: null,
  music: null,
});

export const NAVIGATION_ITEMS = Object.freeze([
  { id: 'the-film', label: 'THE FILM', href: '#the-film' },
  { id: 'the-brief', label: 'BRIEF', href: '#the-brief' },
  { id: 'the-concept', label: 'CONCEPT', href: '#the-concept' },
  { id: 'the-storyboard', label: 'STORYBOARD', href: '#the-storyboard' },
  { id: 'production', label: 'PRODUCTION', href: '#production' },
  { id: 'reflection', label: 'REFLECTION', href: '#reflection' },
]);

export const HERO_CONTENT = Object.freeze({
  eyebrow: '30-SECOND FILM PRESENTATION · 24/7 WHATSAPP ASSISTANT',
  supportingLine: 'Your customers never clock out. Neither should support.',
  primaryCta: 'WATCH THE FILM',
  secondaryCta: 'VIEW STORYBOARD',
  metaLeft: 'RUNTIME 00:30 · 08 SCENES · 16:9',
  metaRight: 'DAY → NIGHT → DAWN',
});

export const FILM_STAGE_CONTENT = Object.freeze({
  index: '01',
  tag: 'THE FILM',
  heading: 'Thirty seconds. Two native formats.',
  lead: 'Watch the finished 30-second campaign in both widescreen (16:9) and vertical portrait (9:16) delivery masters. Each video plays independently with full native scrubbing, volume, and fullscreen controls.',
});

export const CONCEPT_CONTENT = Object.freeze({
  index: '04',
  tag: 'THE CONCEPT',
  heading: 'ANYTIME. STILL HERE.',
  tagline: "Support doesn't clock out.",
  conceptParagraph:
    'Most technology ads shout about speed and automation. ANYTIME. STILL HERE. takes the opposite stance: calm reassurance. Over thirty unhurried seconds, we move from an afternoon office, through a late-night airport terminal, into a café opening before sunrise—following three ordinary people who need an answer right now. On the device in their hand, a restrained emerald response arrives without hold music, friction, or delay: turning enterprise scale into something unmistakably human.',
  rationaleEyebrow: 'CREATIVE RATIONALE · DAY → NIGHT → DAWN',
  rationaleIntro:
    'Every lighting shift follows the emotional promise of always-on care—real environments, natural skin tones, and one quiet emerald thread uniting the full 24-hour cycle.',
  arcStages: Object.freeze([
    {
      id: 'day',
      phase: 'ACT I · DAY · OFFICE',
      window: '00:00 — 00:10',
      title: 'The Question & The Answer',
      detail:
        'Warm afternoon window light frames the office professional. One message breaks through the pause; an abstract emerald glow turns tension into calm relief.',
      tone: 'day',
    },
    {
      id: 'night',
      phase: 'ACT II · NIGHT · AIRPORT',
      window: '00:10 — 00:18',
      title: 'After Hours, Still Connected',
      detail:
        'Cool late-night terminal light surrounds the traveller. With everyone else offline, the same steady support answers immediately—leaving her composed and reassured.',
      tone: 'night',
    },
    {
      id: 'dawn',
      phase: 'ACT III · DAWN · CAFÉ & BRAND',
      window: '00:18 — 00:30',
      title: 'First Light to Always On',
      detail:
        'Golden sunrise opens the café. All three lives converge along one subtle emerald light trail before resolving onto the unbranded phone in deep studio darkness.',
      tone: 'dawn',
    },
  ]),
});

/**
 * Eight approved storyboard frames covering [0, 30] seconds continuously
 * (3s, 3s, 4s, 4s, 4s, 4s, 4s, 4s) with zero gaps or overlaps.
 *
 * Subtitle types:
 * - 'voiceover' — narrator voiceover line
 * - 'dialogue'  — on-screen customer message/dialogue
 * - 'timecode'  — on-screen time stamp label
 */
export const STORYBOARD_SCENES = Object.freeze([
  {
    id: 'scene-01',
    number: '01',
    startTime: 0,
    endTime: 3,
    durationSeconds: 3,
    timeLabel: '00:00 — 00:03',
    act: 'DAY',
    environment: 'Office · Afternoon',
    character: 'Character 01 — Office Professional',
    tone: 'day',
    title: 'The Problem',
    storyPurpose: 'Establishes relatable friction inside ordinary daytime hours.',
    framing: 'Medium-Wide · 35–50mm · Warm Window Key',
    motion: Object.freeze({ fromScale: 1.0, toScale: 1.055, x: -0.6, y: 0 }),
    description:
      'In warm afternoon office light, the professional pauses mid-task and reaches for his phone as an unexpected issue interrupts the workday.',
    voiceover: "Questions don't wait for the perfect moment.",
    subtitle: Object.freeze({
      text: "Questions don't wait for the perfect moment.",
      type: 'voiceover',
    }),
    assetPath: '/assets/storyboard/frame-01.webp',
    alt: 'Office professional in a charcoal overshirt and ivory shirt reaching for his smartphone beside a laptop in warm afternoon light.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-02',
    number: '02',
    startTime: 3,
    endTime: 6,
    durationSeconds: 3,
    timeLabel: '00:03 — 00:06',
    act: 'DAY',
    environment: 'Office · Macro Detail',
    character: 'Character 01 — Hands & Watch',
    tone: 'dusk',
    title: 'The Message',
    storyPurpose: 'Shows the simplicity of starting support with one message.',
    framing: 'Macro Close-Up · 70–100mm · Shallow Focus',
    motion: Object.freeze({ fromScale: 1.02, toScale: 1.075, x: 0.4, y: -0.5 }),
    description:
      'An intimate close-up of natural hands holding the dark graphite phone. The blank screen reserves quiet negative space for a single direct message.',
    voiceover: 'Can you help me with my order?',
    subtitle: Object.freeze({
      text: 'Can you help me with my order?',
      type: 'dialogue',
    }),
    assetPath: '/assets/storyboard/frame-02.webp',
    alt: 'Macro close-up of the office professional’s hands with a black watch holding an unbranded dark graphite smartphone with a clean blank screen.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-03',
    number: '03',
    startTime: 6,
    endTime: 10,
    durationSeconds: 4,
    timeLabel: '00:06 — 00:10',
    act: 'DAY',
    environment: 'Office · Response Beat',
    character: 'Character 01 — Office Professional',
    tone: 'emerald',
    title: 'The Answer',
    storyPurpose: 'Delivers the first emotional payoff—calm, immediate relief.',
    framing: 'Foreground Device · Rack Focus to Relief',
    motion: Object.freeze({ fromScale: 1.06, toScale: 1.01, x: -0.5, y: 0.2 }),
    description:
      'A restrained emerald response glow illuminates the dark glass in foreground while the office professional relaxes in soft focus behind it.',
    voiceover: 'So neither should support.',
    subtitle: Object.freeze({
      text: 'So neither should support.',
      type: 'voiceover',
    }),
    assetPath: '/assets/storyboard/frame-03.webp',
    alt: 'Close-up of a dark smartphone displaying a soft emerald horizon glow with the office professional smiling in relief in soft focus behind it.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-04',
    number: '04',
    startTime: 10,
    endTime: 14,
    durationSeconds: 4,
    timeLabel: '00:10 — 00:14',
    act: 'NIGHT',
    environment: 'Airport · Late Night',
    character: 'Character 02 — Airport Traveller',
    tone: 'night',
    title: 'After Hours',
    storyPurpose: 'Shifts time dramatically past business hours to prove 24/7 need.',
    framing: 'Medium Observation · Cool Terminal Fill',
    motion: Object.freeze({ fromScale: 1.0, toScale: 1.06, x: 0.7, y: 0 }),
    description:
      'Late at night beside wet glass and parked aircraft, the traveller checks her phone under cool blue terminal light edged with muted emerald reflections.',
    voiceover: '11:48 PM',
    subtitle: Object.freeze({
      text: '11:48 PM',
      type: 'timecode',
    }),
    assetPath: '/assets/storyboard/frame-04.webp',
    alt: 'Airport traveller in a sand-beige blazer and ivory knit checking her smartphone in a late-night terminal with cool blue lighting and emerald reflections.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-05',
    number: '05',
    startTime: 14,
    endTime: 18,
    durationSeconds: 4,
    timeLabel: '00:14 — 00:18',
    act: 'NIGHT',
    environment: 'Airport · Close-Up',
    character: 'Character 02 — Airport Traveller',
    tone: 'night',
    title: 'Still Connected',
    storyPurpose: 'Reinforces consistent warmth and reassurance even at midnight.',
    framing: 'Close-Up Portrait · 50mm · Natural Skin',
    motion: Object.freeze({ fromScale: 1.055, toScale: 1.01, x: -0.4, y: 0.2 }),
    description:
      'Holding the unbranded dark phone beside her shoulder, the traveller meets the camera with quiet confidence—resolved without waiting.',
    voiceover: 'Day or night, help is just a message away.',
    subtitle: Object.freeze({
      text: 'Day or night, help is just a message away.',
      type: 'voiceover',
    }),
    assetPath: '/assets/storyboard/frame-05.webp',
    alt: 'Close-up portrait of the smiling airport traveller holding a blank dark graphite smartphone in front of soft bokeh night terminal lights.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-06',
    number: '06',
    startTime: 18,
    endTime: 22,
    durationSeconds: 4,
    timeLabel: '00:18 — 00:22',
    act: 'DAWN',
    environment: 'Café · Before Sunrise',
    character: 'Character 03 — Café Owner',
    tone: 'dawn',
    title: 'Before Sunrise',
    storyPurpose: 'Closes the 24-hour cycle with hope and pre-dawn momentum.',
    framing: 'Medium Portrait · Golden Backlight',
    motion: Object.freeze({ fromScale: 1.0, toScale: 1.055, x: -0.6, y: -0.3 }),
    description:
      'As first golden sunlight pours across timber and folded chairs, the café owner checks his phone in olive apron and ivory henley—already smiling.',
    voiceover: '05:32 AM',
    subtitle: Object.freeze({
      text: '05:32 AM',
      type: 'timecode',
    }),
    assetPath: '/assets/storyboard/frame-06.webp',
    alt: 'Café owner wearing an olive canvas apron over a warm ivory henley smiling at his smartphone as golden dawn light enters through the café windows.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-07',
    number: '07',
    startTime: 22,
    endTime: 26,
    durationSeconds: 4,
    timeLabel: '00:22 — 00:26',
    act: 'DAWN',
    environment: 'Office · Airport · Café',
    character: 'All Three Characters',
    tone: 'emerald',
    title: 'The Bigger Picture',
    storyPurpose: 'Unites all three stories visually under one uninterrupted system.',
    framing: 'Wide Composite · Continuous Emerald Motif',
    motion: Object.freeze({ fromScale: 1.06, toScale: 1.0, x: 0, y: 0 }),
    description:
      'Afternoon, midnight, and dawn share one continuous frame—all three characters connected effortlessly by a single restrained emerald thread.',
    voiceover: 'One assistant. Every hour. Every conversation.',
    subtitle: Object.freeze({
      text: 'One assistant. Every hour. Every conversation.',
      type: 'voiceover',
    }),
    assetPath: '/assets/storyboard/frame-07.webp',
    alt: 'Seamless wide composition showing the office professional, airport traveller, and café owner simultaneously using their phones connected by a subtle emerald light trail.',
    width: 1672,
    height: 941,
  },
  {
    id: 'scene-08',
    number: '08',
    startTime: 26,
    endTime: 30,
    durationSeconds: 4,
    timeLabel: '00:26 — 00:30',
    act: 'END FRAME',
    environment: 'Studio · Dark Emerald Void',
    character: 'Product Hero Only',
    tone: 'signature',
    title: 'The Brand Reveal',
    storyPurpose: 'Holds clean negative space for the final brand message and sign-off.',
    framing: 'Locked Product Hero · 85mm · Rim Light',
    motion: Object.freeze({ fromScale: 1.05, toScale: 1.0, x: 0, y: 0.2 }),
    description:
      'A single upright dark graphite phone rests inside deep emerald charcoal. Subtle green reflections sweep around the edge as the final title holds.',
    voiceover: 'Your customers never clock out. Neither should support.',
    subtitle: Object.freeze({
      text: 'Your customers never clock out. Neither should support.',
      type: 'voiceover',
    }),
    assetPath: '/assets/storyboard/frame-08.webp',
    alt: 'Unbranded dark graphite smartphone standing upright against a deep emerald-to-charcoal studio backdrop with restrained luminous green light trails.',
    width: 1672,
    height: 941,
  },
]);

export const PRODUCTION_CONTENT = Object.freeze({
  index: '07',
  tag: 'PRODUCTION & TOOLCHAIN',
  heading: 'From storyboard development to dual-format film delivery.',
  lead: 'The two finished 30-second MP4 masters (16:9 landscape and 9:16 portrait) are now integrated alongside the behind-the-scenes character sheets, style bible, and eight-frame storyboard.',
  footerNote: "ANYTIME. STILL HERE. · Support doesn't clock out. · ID8NXT Creative Case Study",
});
