import { useCallback, useRef } from 'react';
import { formatTimecodePrecise } from '../../utils/formatTime.js';

/**
 * Interactive 8-segment film timeline derived strictly from canonical scene durations.
 * Supports:
 * - Click/drag scrubbing across the full 0–30s bar
 * - Clicking any segment to jump directly to its start timestamp
 * - Full keyboard slider seeking (ArrowLeft/ArrowRight/Home/End)
 */
function PlayerTimeline({
  scenes,
  duration,
  currentTime,
  remainingTime,
  activeSceneIndex,
  onSeek,
  onJumpToScene,
}) {
  const trackRef = useRef(null);
  const draggingRef = useRef(false);

  const seekFromClientX = useCallback(
    (clientX) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
      onSeek(ratio * duration);
    },
    [duration, onSeek]
  );

  const handlePointerDown = (event) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    seekFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    seekFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleSliderKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onSeek(currentTime + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onSeek(currentTime - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      onSeek(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      onSeek(duration);
    }
  };

  const overallPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="player-timeline">
      {/* Continuous scrub rail */}
      <div
        ref={trackRef}
        className="player-scrub"
        role="slider"
        tabIndex={0}
        aria-label="Film playback timeline"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={Number(currentTime.toFixed(1))}
        aria-valuetext={`${formatTimecodePrecise(currentTime)} of ${formatTimecodePrecise(duration)}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleSliderKeyDown}
      >
        <div className="player-scrub__segments" aria-hidden="true">
          {scenes.map((scene) => {
            const widthPct = (scene.durationSeconds / duration) * 100;
            const segFill =
              currentTime >= scene.endTime
                ? 100
                : currentTime <= scene.startTime
                  ? 0
                  : ((currentTime - scene.startTime) / scene.durationSeconds) * 100;
            return (
              <div
                key={scene.id}
                className="player-scrub__segment"
                style={{ flexBasis: `${widthPct}%` }}
              >
                <div
                  className="player-scrub__fill"
                  style={{ width: `${segFill}%` }}
                />
              </div>
            );
          })}
        </div>
        <div
          className="player-scrub__head"
          style={{ left: `${overallPercent}%` }}
          aria-hidden="true"
        />
      </div>

      {/* Eight clickable proportional scene markers */}
      <div className="player-segments" role="tablist" aria-label="Jump to film scene">
        {scenes.map((scene, index) => {
          const widthPct = (scene.durationSeconds / duration) * 100;
          const isActive = index === activeSceneIndex;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`player-segment ${isActive ? 'is-active' : ''}`}
              style={{ flexBasis: `${widthPct}%` }}
              onClick={() => onJumpToScene(index)}
              aria-label={`Jump to Scene ${scene.number}: ${scene.title} (${scene.timeLabel})`}
            >
              <span className="player-segment__num">{scene.number}</span>
              <span className="player-segment__title">{scene.title}</span>
            </button>
          );
        })}
      </div>

      {/* Elapsed & Remaining Readout */}
      <div className="player-time-meta">
        <span>{formatTimecodePrecise(currentTime)}</span>
        <span className="player-time-meta__remaining">
          -{formatTimecodePrecise(remainingTime)} REMAINING
        </span>
      </div>
    </div>
  );
}

export default PlayerTimeline;
