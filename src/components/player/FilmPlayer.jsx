import { useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import SceneOverlay from './SceneOverlay.jsx';
import SubtitleTrack from './SubtitleTrack.jsx';
import PlayerTimeline from './PlayerTimeline.jsx';
import PlayerControls from './PlayerControls.jsx';
import { useFilmPlayback } from '../../hooks/useFilmPlayback.js';
import { AUDIO_TRACKS, FILM_CONFIG, FILM_STAGE_CONTENT } from '../../data/filmConfig.js';
import { prefersReducedMotion } from '../../animations/pageMotion.js';

/**
 * Synchronized 30-second cinematic film player.
 *
 * Preloads all eight approved storyboard WebP plates, drives smooth crossfades
 * and restrained Ken Burns camera motion from the single authoritative
 * elapsed-time clock, displays typed subtitles, and offers full keyboard &
 * timeline navigation.
 */
function FilmPlayer({
  scenes,
  duration = FILM_CONFIG.durationSeconds,
  isHighlighted = false,
  playRequestToken = 0,
  isModalOpen = false,
  onInspectScene,
  onViewStoryboard,
}) {
  const playerRootRef = useRef(null);
  const lastHandledTokenRef = useRef(playRequestToken);
  const reducedMotion = prefersReducedMotion();

  const playback = useFilmPlayback({
    scenes,
    duration,
    audioTracks: AUDIO_TRACKS,
  });

  const {
    activeScene,
    activeSceneIndex,
    currentTime,
    hasAudio,
    isCompleted,
    isIdle,
    isMuted,
    isPlaying,
    jumpToScene,
    nextScene,
    pause,
    play,
    previousScene,
    remainingTime,
    replay,
    restart,
    sceneProgress,
    seek,
    status,
    toggleMute,
    togglePlay,
  } = playback;

  // Trigger replay/start cleanly when Hero "WATCH THE FILM" increments token
  useEffect(() => {
    if (playRequestToken > lastHandledTokenRef.current) {
      lastHandledTokenRef.current = playRequestToken;
      play();
    }
  }, [playRequestToken, play]);

  // Pause automatically if user opens the expanded scene inspection modal
  useEffect(() => {
    if (isModalOpen && isPlaying) {
      pause();
    }
  }, [isModalOpen, isPlaying, pause]);

  // Scoped keyboard shortcuts (never interferes with text inputs or open modals)
  useEffect(() => {
    const onKeyDown = (event) => {
      if (isModalOpen) return;
      const target = event.target;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }

      // Only capture shortcuts when player is focused/visible on screen
      const root = playerRootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const inView = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      const isFocusedInside = root.contains(document.activeElement);
      if (!inView && !isFocusedInside) return;

      if (event.code === 'Space' && !target?.closest('button, a')) {
        event.preventDefault();
        togglePlay();
      } else if (event.key === 'ArrowLeft' && !target?.closest('[role="slider"]')) {
        event.preventDefault();
        previousScene();
      } else if (event.key === 'ArrowRight' && !target?.closest('[role="slider"]')) {
        event.preventDefault();
        nextScene();
      } else if (event.key === 'Home' && !target?.closest('[role="slider"]')) {
        event.preventDefault();
        restart({ autoPlay: false });
      } else if ((event.key === 'm' || event.key === 'M') && hasAudio) {
        event.preventDefault();
        toggleMute();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    hasAudio,
    isModalOpen,
    nextScene,
    previousScene,
    restart,
    toggleMute,
    togglePlay,
  ]);

  const handleInspectCurrent = (event) => {
    if (!activeScene) return;
    pause();
    onInspectScene?.(activeScene, event.currentTarget);
  };

  const handleViewportClick = (event) => {
    if (event.target.closest('button')) return;
    togglePlay();
  };

  return (
    <div
      ref={playerRootRef}
      className={`film-player ${isHighlighted ? 'is-highlighted' : ''} status-${status}`}
      role="region"
      aria-label="ANYTIME. STILL HERE. — 30-second interactive film player"
    >
      {/* Locked 16:9 Cinema Frame */}
      <div className="film-player__viewport" onClick={handleViewportClick}>
        {/* All 8 approved frames stacked for flicker-free crossfades */}
        <div className="film-player__frames" aria-hidden="true">
          {scenes.map((scene, index) => {
            const isActive = index === activeSceneIndex;
            const m = scene.motion ?? { fromScale: 1, toScale: 1.05, x: 0, y: 0 };
            const t = isActive ? sceneProgress : 0;
            const scale = reducedMotion
              ? 1
              : m.fromScale + (m.toScale - m.fromScale) * t;
            const tx = reducedMotion ? 0 : m.x * t;
            const ty = reducedMotion ? 0 : m.y * t;

            return (
              <img
                key={scene.id}
                src={scene.assetPath}
                alt=""
                width={scene.width}
                height={scene.height}
                decoding="async"
                loading="eager"
                className={`film-player__frame ${isActive ? 'is-active' : ''}`}
                style={{
                  transform: `scale(${scale.toFixed(4)}) translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0)`,
                }}
              />
            );
          })}
        </div>

        {/* Accessible screen-reader frame description */}
        {activeScene && <span className="sr-only">{activeScene.alt}</span>}

        <SceneOverlay
          scene={activeScene}
          status={status}
          isPlaying={isPlaying}
        />

        {/* Opening State */}
        {isIdle && (
          <div className="film-player__opening">
            <p className="film-player__opening-label">
              {FILM_STAGE_CONTENT.openingLabel}
            </p>
            <p className="film-player__opening-title">{FILM_CONFIG.title}</p>
            <button
              type="button"
              className="film-player__big-play"
              onClick={play}
              aria-label="Play the 30-second film"
            >
              <Play size={18} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
              <span>{FILM_STAGE_CONTENT.openingCta}</span>
            </button>
          </div>
        )}

        {/* Synchronized Subtitle Track (hidden during opening slate and completed card) */}
        <SubtitleTrack
          scene={activeScene}
          isVisible={!isIdle && !isCompleted}
        />

        {/* Completed State */}
        {isCompleted && (
          <div className="film-player__completed" role="status" aria-live="polite">
            <p className="film-player__completed-eyebrow">
              {FILM_STAGE_CONTENT.completedEyebrow}
            </p>
            <p className="film-player__completed-title">{FILM_CONFIG.title}</p>
            <p className="film-player__completed-line">
              {FILM_STAGE_CONTENT.completedLine}
            </p>
            <div className="film-player__completed-actions">
              <button
                type="button"
                className="film-player__big-play"
                onClick={replay}
              >
                <RotateCcw size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>{FILM_STAGE_CONTENT.replayCta}</span>
              </button>
              <button
                type="button"
                className="film-player__secondary-btn"
                onClick={onViewStoryboard}
              >
                VIEW STORYBOARD
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Deck (Controls + 8-Segment Timeline) */}
      <div className="film-player__deck">
        <PlayerTimeline
          scenes={scenes}
          duration={duration}
          currentTime={currentTime}
          remainingTime={remainingTime}
          activeSceneIndex={activeSceneIndex}
          onSeek={seek}
          onJumpToScene={jumpToScene}
        />
        <PlayerControls
          isPlaying={isPlaying}
          isCompleted={isCompleted}
          currentTime={currentTime}
          duration={duration}
          hasAudio={hasAudio}
          isMuted={isMuted}
          onTogglePlay={togglePlay}
          onRestart={() => restart({ autoPlay: false })}
          onPrevScene={previousScene}
          onNextScene={nextScene}
          onToggleMute={toggleMute}
          onInspectFrame={handleInspectCurrent}
        />
        <p className="film-player__shortcuts" aria-hidden="true">
          {FILM_STAGE_CONTENT.shortcutsHint}
        </p>
      </div>
    </div>
  );
}

export default FilmPlayer;
