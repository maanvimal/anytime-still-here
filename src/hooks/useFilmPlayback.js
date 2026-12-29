import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  advancePlaybackTime,
  clampTime,
  getNextSceneStart,
  getPreviousSceneStart,
  getRemainingTime,
  getSceneIndexAtTime,
  getSceneProgress,
} from '../utils/playbackEngine.js';

/**
 * Authoritative elapsed-time playback engine for the 30-second film.
 *
 * - Single requestAnimationFrame loop driven by performance.now() delta
 * - Zero per-scene setTimeout chains and zero frame-count drift
 * - Handles pause/resume preserving exact timestamp
 * - Pauses safely on tab hide so scenes never skip unexpectedly
 * - Supports optional real audio tracks without exposing fake controls
 */
export function useFilmPlayback({ scenes, duration, audioTracks = null }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'playing' | 'paused' | 'completed'
  const [isMuted, setIsMuted] = useState(false);

  const currentTimeRef = useRef(0);
  const statusRef = useRef('idle');
  const rafRef = useRef(null);
  const lastFrameRef = useRef(0);
  const audioElsRef = useRef([]);

  const hasAudio = useMemo(() => {
    if (!audioTracks) return false;
    return Boolean(audioTracks.voiceover || audioTracks.music);
  }, [audioTracks]);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const syncAudioElements = useCallback((action, targetTime) => {
    audioElsRef.current.forEach((audio) => {
      if (!audio) return;
      if (action === 'seek' && typeof targetTime === 'number') {
        try {
          if (Number.isFinite(audio.duration)) {
            audio.currentTime = Math.min(targetTime, audio.duration);
          } else {
            audio.currentTime = targetTime;
          }
        } catch {
          // Ignore seek before metadata loaded
        }
      } else if (action === 'play') {
        audio.play?.().catch(() => {});
      } else if (action === 'pause') {
        audio.pause?.();
      }
    });
  }, []);

  // Optional real audio mounting (zero requests made when audioTracks are null)
  useEffect(() => {
    if (!hasAudio || typeof Audio === 'undefined') {
      audioElsRef.current = [];
      return undefined;
    }

    const sources = [audioTracks.voiceover, audioTracks.music].filter(Boolean);
    const elements = sources.map((src) => {
      const el = new Audio(src);
      el.preload = 'auto';
      el.muted = false;
      return el;
    });
    audioElsRef.current = elements;

    return () => {
      elements.forEach((el) => {
        el.pause();
        el.src = '';
      });
      audioElsRef.current = [];
    };
  }, [hasAudio, audioTracks]);

  // Keep mute flag synchronized with any active real audio tracks
  useEffect(() => {
    audioElsRef.current.forEach((el) => {
      if (el) el.muted = isMuted;
    });
  }, [isMuted]);

  const pause = useCallback(() => {
    stopLoop();
    syncAudioElements('pause');
    if (statusRef.current === 'playing') {
      statusRef.current = 'paused';
      setStatus('paused');
    }
  }, [stopLoop, syncAudioElements]);

  const runLoop = useCallback(() => {
    stopLoop();
    lastFrameRef.current = performance.now();

    const tick = (now) => {
      if (statusRef.current !== 'playing') {
        rafRef.current = null;
        return;
      }

      const deltaSeconds = (now - lastFrameRef.current) * 0.001;
      lastFrameRef.current = now;

      const { nextTime, completed } = advancePlaybackTime(
        currentTimeRef.current,
        deltaSeconds,
        duration
      );

      currentTimeRef.current = nextTime;
      setCurrentTime(nextTime);

      if (completed) {
        rafRef.current = null;
        syncAudioElements('pause');
        statusRef.current = 'completed';
        setStatus('completed');
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [duration, stopLoop, syncAudioElements]);

  const play = useCallback(() => {
    if (statusRef.current === 'completed' || currentTimeRef.current >= duration) {
      currentTimeRef.current = 0;
      setCurrentTime(0);
      syncAudioElements('seek', 0);
    }
    statusRef.current = 'playing';
    setStatus('playing');
    syncAudioElements('play');
    runLoop();
  }, [duration, runLoop, syncAudioElements]);

  const togglePlay = useCallback(() => {
    if (statusRef.current === 'playing') {
      pause();
    } else {
      play();
    }
  }, [pause, play]);

  const seek = useCallback(
    (seconds) => {
      const clamped = clampTime(seconds, duration);
      currentTimeRef.current = clamped;
      setCurrentTime(clamped);
      syncAudioElements('seek', clamped);

      if (clamped >= duration && statusRef.current === 'playing') {
        stopLoop();
        syncAudioElements('pause');
        statusRef.current = 'completed';
        setStatus('completed');
      } else if (clamped < duration && statusRef.current === 'completed') {
        statusRef.current = 'paused';
        setStatus('paused');
      } else if (clamped < duration && statusRef.current === 'idle' && clamped > 0) {
        statusRef.current = 'paused';
        setStatus('paused');
      }
    },
    [duration, stopLoop, syncAudioElements]
  );

  const restart = useCallback(
    ({ autoPlay = false } = {}) => {
      stopLoop();
      currentTimeRef.current = 0;
      setCurrentTime(0);
      syncAudioElements('seek', 0);

      if (autoPlay) {
        statusRef.current = 'playing';
        setStatus('playing');
        syncAudioElements('play');
        runLoop();
      } else {
        syncAudioElements('pause');
        statusRef.current = 'paused';
        setStatus('paused');
      }
    },
    [runLoop, stopLoop, syncAudioElements]
  );

  const replay = useCallback(() => {
    restart({ autoPlay: true });
  }, [restart]);

  const jumpToScene = useCallback(
    (indexOrId) => {
      const target =
        typeof indexOrId === 'number'
          ? scenes[indexOrId]
          : scenes.find((s) => s.id === indexOrId);
      if (!target) return;
      seek(target.startTime);
    },
    [scenes, seek]
  );

  const previousScene = useCallback(() => {
    seek(getPreviousSceneStart(currentTimeRef.current, scenes));
  }, [scenes, seek]);

  const nextScene = useCallback(() => {
    seek(getNextSceneStart(currentTimeRef.current, scenes));
  }, [scenes, seek]);

  const toggleMute = useCallback(() => {
    if (!hasAudio) return;
    setIsMuted((prev) => !prev);
  }, [hasAudio]);

  // Pause cleanly when browser tab becomes hidden so scenes never skip
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && statusRef.current === 'playing') {
        pause();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [pause]);

  // Full cleanup on unmount
  useEffect(() => {
    return () => {
      stopLoop();
    };
  }, [stopLoop]);

  const activeSceneIndex = getSceneIndexAtTime(currentTime, scenes);
  const activeScene = activeSceneIndex >= 0 ? scenes[activeSceneIndex] : null;
  const sceneProgress = getSceneProgress(currentTime, activeScene);
  const progress = duration > 0 ? clampTime(currentTime / duration, 1) : 0;
  const remainingTime = getRemainingTime(currentTime, duration);

  return {
    currentTime,
    duration,
    progress,
    remainingTime,
    status,
    isIdle: status === 'idle',
    isPlaying: status === 'playing',
    isPaused: status === 'paused',
    isCompleted: status === 'completed',
    activeScene,
    activeSceneIndex,
    sceneProgress,
    hasAudio,
    isMuted,
    play,
    pause,
    togglePlay,
    restart,
    replay,
    seek,
    jumpToScene,
    previousScene,
    nextScene,
    toggleMute,
  };
}
