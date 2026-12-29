import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatTimecode } from '../../utils/formatTime.js';
import { FILM_STAGE_CONTENT } from '../../data/filmConfig.js';

/**
 * Refined transport bar for the 30-second film screening room.
 * Shows real audio controls strictly when audio assets are configured.
 */
function PlayerControls({
  isPlaying,
  isCompleted,
  currentTime,
  duration,
  hasAudio,
  isMuted,
  onTogglePlay,
  onRestart,
  onPrevScene,
  onNextScene,
  onToggleMute,
  onInspectFrame,
}) {
  return (
    <div className="player-controls">
      <div className="player-controls__left">
        <button
          type="button"
          className="player-btn player-btn--primary"
          onClick={onTogglePlay}
          aria-label={
            isCompleted
              ? 'Replay film'
              : isPlaying
                ? 'Pause film'
                : 'Play film'
          }
        >
          {isCompleted ? (
            <RotateCcw size={15} strokeWidth={1.8} />
          ) : isPlaying ? (
            <Pause size={15} strokeWidth={1.8} fill="currentColor" />
          ) : (
            <Play size={15} strokeWidth={1.8} fill="currentColor" />
          )}
          <span className="player-btn__text">
            {isCompleted ? 'REPLAY' : isPlaying ? 'PAUSE' : 'PLAY'}
          </span>
        </button>

        <button
          type="button"
          className="player-btn player-btn--icon"
          onClick={onPrevScene}
          aria-label="Previous scene"
          title="Previous scene (←)"
        >
          <SkipBack size={15} strokeWidth={1.7} />
        </button>

        <button
          type="button"
          className="player-btn player-btn--icon"
          onClick={onNextScene}
          aria-label="Next scene"
          title="Next scene (→)"
        >
          <SkipForward size={15} strokeWidth={1.7} />
        </button>

        <button
          type="button"
          className="player-btn player-btn--icon"
          onClick={onRestart}
          aria-label="Restart film from 00:00"
          title="Restart (Home)"
        >
          <RotateCcw size={14} strokeWidth={1.7} />
        </button>

        <span className="player-clock" aria-label="Playback time">
          {formatTimecode(currentTime)}
          <span className="player-clock__sep"> / </span>
          {formatTimecode(duration)}
        </span>
      </div>

      <div className="player-controls__right">
        {hasAudio ? (
          <button
            type="button"
            className="player-btn player-btn--icon"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            aria-pressed={isMuted}
          >
            {isMuted ? (
              <VolumeX size={15} strokeWidth={1.7} />
            ) : (
              <Volume2 size={15} strokeWidth={1.7} />
            )}
          </button>
        ) : (
          <span
            className="player-audio-status"
            title="No audio stems configured in public/assets/audio/"
          >
            {FILM_STAGE_CONTENT.silentCutLabel}
          </span>
        )}

        <button
          type="button"
          className="player-btn player-btn--ghost"
          onClick={onInspectFrame}
          aria-label="Inspect current frame in expanded viewer"
        >
          <Maximize2 size={13} strokeWidth={1.7} />
          <span>{FILM_STAGE_CONTENT.inspectCta}</span>
        </button>
      </div>
    </div>
  );
}

export default PlayerControls;
