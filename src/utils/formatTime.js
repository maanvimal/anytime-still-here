/**
 * Time formatting helpers shared across the film player and storyboard.
 */

export function formatTimecode(seconds) {
  const clamped = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatTimecodePrecise(seconds) {
  const clamped = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  const tenths = Math.floor((clamped % 1) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export function formatSceneRange(startTime, endTime) {
  return `${formatTimecode(startTime)} — ${formatTimecode(endTime)}`;
}
