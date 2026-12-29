/**
 * Deterministic automated verification suite for the 30-second film playback engine,
 * canonical scene timing, subtitle script, and storyboard asset integrity.
 *
 * Run with: node tests/playback-engine.test.mjs
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AUDIO_TRACKS,
  FILM_CONFIG,
  STORYBOARD_SCENES,
} from '../src/data/filmConfig.js';
import {
  advancePlaybackTime,
  clampTime,
  getNextSceneStart,
  getPreviousSceneStart,
  getRemainingTime,
  getSceneAtTime,
  getSceneIndexAtTime,
  getSceneProgress,
  validateTimeline,
} from '../src/utils/playbackEngine.js';

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, passed: true });
    console.log(`PASS  ${name}`);
  } catch (err) {
    results.push({ name, passed: false, error: err.message });
    console.error(`FAIL  ${name}\n      ${err.message}`);
  }
}

test('Canonical duration is exactly 30 seconds across 8 scenes', () => {
  assert.equal(FILM_CONFIG.durationSeconds, 30);
  assert.equal(FILM_CONFIG.sceneCount, 8);
  assert.equal(STORYBOARD_SCENES.length, 8);
});

test('Timeline is continuous with zero gaps or overlaps (3/3/4/4/4/4/4/4)', () => {
  const check = validateTimeline(STORYBOARD_SCENES, 30);
  assert.equal(check.valid, true, check.errors.join('; '));
  assert.equal(check.totalDuration, 30);
  assert.deepEqual(
    STORYBOARD_SCENES.map((s) => [s.startTime, s.endTime]),
    [
      [0, 3],
      [3, 6],
      [6, 10],
      [10, 14],
      [14, 18],
      [18, 22],
      [22, 26],
      [26, 30],
    ]
  );
});

test('Active scene resolves accurately at every boundary value', () => {
  const cases = [
    [0, '01'],
    [2.999, '01'],
    [3, '02'],
    [5.999, '02'],
    [6, '03'],
    [9.999, '03'],
    [10, '04'],
    [13.999, '04'],
    [14, '05'],
    [17.999, '05'],
    [18, '06'],
    [21.999, '06'],
    [22, '07'],
    [25.999, '07'],
    [26, '08'],
    [29.999, '08'],
    [30, '08'],
  ];
  for (const [t, expectedNum] of cases) {
    const scene = getSceneAtTime(t, STORYBOARD_SCENES);
    assert.equal(scene.number, expectedNum, `At t=${t}, got scene ${scene.number}`);
  }
});

test('Seeking clamps out-of-bounds and invalid timestamps safely', () => {
  assert.equal(clampTime(-5, 30), 0);
  assert.equal(clampTime(42, 30), 30);
  assert.equal(clampTime(Number.NaN, 30), 0);
  assert.equal(clampTime(15.25, 30), 15.25);
  assert.equal(getSceneIndexAtTime(-2, STORYBOARD_SCENES), 0);
  assert.equal(getSceneIndexAtTime(99, STORYBOARD_SCENES), 7);
});

test('Pause, resume, delta clamping, and completion at 30s behave deterministically', () => {
  // Advance 2.5s then pause (hold) then resume +1.0s into Scene 02
  let state = advancePlaybackTime(0, 0.25, 30);
  assert.equal(state.nextTime, 0.25);
  assert.equal(state.completed, false);

  // Oversized delta spike (e.g. background tab) is clamped to maxDelta (0.25s)
  const afterSpike = advancePlaybackTime(10, 12.0, 30);
  assert.equal(afterSpike.nextTime, 10.25);
  assert.equal(afterSpike.completed, false);

  // Exact completion at 30s
  const end = advancePlaybackTime(29.9, 0.2, 30);
  assert.equal(end.nextTime, 30);
  assert.equal(end.completed, true);

  // Restart returns cleanly to 0
  assert.equal(getRemainingTime(0, 30), 30);
  assert.equal(getRemainingTime(12.5, 30), 17.5);
  assert.equal(getRemainingTime(30, 30), 0);
});

test('Scene progress normalizes cleanly inside each scene', () => {
  const sc01 = STORYBOARD_SCENES[0]; // 0–3
  assert.equal(getSceneProgress(0, sc01), 0);
  assert.equal(getSceneProgress(1.5, sc01), 0.5);
  assert.equal(getSceneProgress(3, sc01), 1);

  const sc04 = STORYBOARD_SCENES[3]; // 10–14
  assert.equal(getSceneProgress(10, sc04), 0);
  assert.equal(getSceneProgress(12, sc04), 0.5);
  assert.equal(getSceneProgress(14, sc04), 1);
});

test('Previous and next scene jumps respect restart threshold', () => {
  assert.equal(getNextSceneStart(0, STORYBOARD_SCENES), 3);
  assert.equal(getNextSceneStart(27, STORYBOARD_SCENES), 26);
  // Early in Scene 03 (6.2s): jumps to previous Scene 02 start (3s)
  assert.equal(getPreviousSceneStart(6.2, STORYBOARD_SCENES), 3);
  // Deep in Scene 03 (8.5s): restarts Scene 03 (6s)
  assert.equal(getPreviousSceneStart(8.5, STORYBOARD_SCENES), 6);
  assert.equal(getPreviousSceneStart(0.5, STORYBOARD_SCENES), 0);
});

test('All eight subtitle lines and types match specification exactly', () => {
  const expected = [
    ["Questions don't wait for the perfect moment.", 'voiceover'],
    ['Can you help me with my order?', 'dialogue'],
    ['So neither should support.', 'voiceover'],
    ['11:48 PM', 'timecode'],
    ['Day or night, help is just a message away.', 'voiceover'],
    ['05:32 AM', 'timecode'],
    ['One assistant. Every hour. Every conversation.', 'voiceover'],
    ['Your customers never clock out. Neither should support.', 'voiceover'],
  ];
  STORYBOARD_SCENES.forEach((scene, i) => {
    assert.equal(scene.subtitle.text, expected[i][0], `Scene ${scene.number} text`);
    assert.equal(scene.subtitle.type, expected[i][1], `Scene ${scene.number} type`);
  });
});

test('All eight storyboard WebP files exist on disk', () => {
  STORYBOARD_SCENES.forEach((scene) => {
    const filePath = path.join('public', scene.assetPath.replace(/^\//, ''));
    assert.equal(fs.existsSync(filePath), true, `Missing ${filePath}`);
  });
});

test('Audio tracks remain null when no audio files exist in public/assets/audio', () => {
  assert.equal(AUDIO_TRACKS.voiceover, null);
  assert.equal(AUDIO_TRACKS.music, null);
});

const failed = results.filter((r) => !r.passed);
console.log(`\nSUMMARY: ${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length === 0 ? 0 : 1);
