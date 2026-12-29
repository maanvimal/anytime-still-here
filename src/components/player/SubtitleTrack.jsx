import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../../animations/pageMotion.js';

/**
 * Synchronized subtitle track distinguishing three editorial presentation types:
 * - voiceover: refined italic serif narrator line
 * - dialogue:  crisp intimate chat-accented customer message
 * - timecode:  spacious uppercase monospace timestamp slate (e.g. 11:48 PM)
 */
function SubtitleTrack({ scene, isVisible }) {
  const trackRef = useRef(null);
  const subtitle = scene?.subtitle;

  useEffect(() => {
    const el = trackRef.current;
    if (!el || !isVisible || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }
    );

    return () => {
      tween.kill();
    };
  }, [scene?.id, isVisible]);

  if (!isVisible || !subtitle?.text) return null;

  return (
    <div
      className={`player-subtitle-wrap player-subtitle-wrap--${subtitle.type}`}
      aria-live="polite"
      aria-atomic="true"
    >
      <div ref={trackRef} className={`player-subtitle player-subtitle--${subtitle.type}`}>
        {subtitle.type === 'timecode' && (
          <span className="player-subtitle__time-label">
            <span className="player-subtitle__rule" aria-hidden="true" />
            <span className="player-subtitle__text">{subtitle.text}</span>
            <span className="player-subtitle__rule" aria-hidden="true" />
          </span>
        )}

        {subtitle.type === 'dialogue' && (
          <div className="player-subtitle__dialogue">
            <span className="player-subtitle__tag">MESSAGE</span>
            <p className="player-subtitle__text">&ldquo;{subtitle.text}&rdquo;</p>
          </div>
        )}

        {subtitle.type === 'voiceover' && (
          <p className="player-subtitle__text">&ldquo;{subtitle.text}&rdquo;</p>
        )}
      </div>
    </div>
  );
}

export default SubtitleTrack;
