/**
 * Pure, deterministic timing utilities for the 30-second film playback engine.
 *
 * All functions derive strictly from the passed `scenes` and `duration`
 * (originating from src/data/filmConfig.js) with zero hardcoded timing values.
 */

export function clampTime(time, duration) {
  const num = Number(time);
  if (!Number.isFinite(num)) return 0;
  return Math.min(Math.max(num, 0), Math.max(duration, 0));
}

/**
 * Resolves the active scene index for a given playback time.
 * Uses half-open intervals [startTime, endTime) so boundaries switch cleanly,
 * while time >= duration locks to the final scene.
 */
export function getSceneIndexAtTime(time, scenes) {
  if (!Array.isArray(scenes) || scenes.length === 0) return -1;
  const duration = scenes[scenes.length - 1].endTime;
  const t = clampTime(time, duration);

  for (let i = 0; i < scenes.length; i += 1) {
    const scene = scenes[i];
    if (t >= scene.startTime && t < scene.endTime) {
      return i;
    }
  }
  return scenes.length - 1;
}

export function getSceneAtTime(time, scenes) {
  const index = getSceneIndexAtTime(time, scenes);
  return index >= 0 ? scenes[index] : null;
}

export function getSceneProgress(time, scene) {
  if (!scene) return 0;
  const span = scene.endTime - scene.startTime;
  if (span <= 0) return 0;
  return clampTime((time - scene.startTime) / span, 1);
}

export function getRemainingTime(time, duration) {
  return Math.max(0, duration - clampTime(time, duration));
}

/**
 * Advances playback time by elapsed delta seconds and reports clean completion
 * at the exact total duration. Guards against negative/huge delta spikes
 * (e.g., browser tab suspension).
 */
export function advancePlaybackTime(currentTime, deltaSeconds, duration, maxDelta = 0.25) {
  const safeDelta = Number.isFinite(deltaSeconds)
    ? Math.min(Math.max(deltaSeconds, 0), maxDelta)
    : 0;
  const nextTime = clampTime(currentTime + safeDelta, duration);
  return {
    nextTime,
    completed: nextTime >= duration,
  };
}

export function getPreviousSceneStart(time, scenes, restartThreshold = 0.75) {
  if (!Array.isArray(scenes) || scenes.length === 0) return 0;
  const idx = getSceneIndexAtTime(time, scenes);
  const current = scenes[idx];
  if (!current) return 0;
  if (time - current.startTime > restartThreshold || idx === 0) {
    return current.startTime;
  }
  return scenes[idx - 1].startTime;
}

export function getNextSceneStart(time, scenes) {
  if (!Array.isArray(scenes) || scenes.length === 0) return 0;
  const idx = getSceneIndexAtTime(time, scenes);
  const nextIdx = Math.min(idx + 1, scenes.length - 1);
  return scenes[nextIdx].startTime;
}

/**
 * Validates that a scene timeline covers [0, expectedDuration] continuously
 * with zero gaps, zero overlaps, and positive durations.
 */
export function validateTimeline(scenes, expectedDuration) {
  const errors = [];
  if (!Array.isArray(scenes) || scenes.length === 0) {
    return { valid: false, totalDuration: 0, errors: ['Scene list is empty'] };
  }

  let cursor = 0;
  for (let i = 0; i < scenes.length; i += 1) {
    const s = scenes[i];
    if (s.startTime !== cursor) {
      errors.push(
        `Scene ${s.number ?? i + 1} starts at ${s.startTime}s, expected ${cursor}s`
      );
    }
    if (s.endTime <= s.startTime) {
      errors.push(
        `Scene ${s.number ?? i + 1} has non-positive duration (${s.startTime}–${s.endTime})`
      );
    }
    const declaredDuration = s.durationSeconds;
    if (
      typeof declaredDuration === 'number' &&
      declaredDuration !== s.endTime - s.startTime
    ) {
      errors.push(
        `Scene ${s.number ?? i + 1} durationSeconds=${declaredDuration} mismatches end-start=${s.endTime - s.startTime}`
      );
    }
    cursor = s.endTime;
  }

  if (cursor !== expectedDuration) {
    errors.push(`Total duration is ${cursor}s, expected ${expectedDuration}s`);
  }

  return {
    valid: errors.length === 0,
    totalDuration: cursor,
    errors,
  };
}
