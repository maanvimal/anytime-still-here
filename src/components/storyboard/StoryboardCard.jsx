import { Maximize2 } from 'lucide-react';
import { formatSceneRange } from '../../utils/formatTime.js';

/**
 * Interactive storyboard card presenting the approved 16:9 WebP plate,
 * canonical scene timing, shot description, and voiceover beat.
 */
function StoryboardCard({ scene, isSelected = false, onOpen }) {
  const timeRange =
    scene.timeLabel ?? formatSceneRange(scene.startTime, scene.endTime);

  return (
    <article
      id={`storyboard-${scene.id}`}
      className={`story-card story-card--${scene.tone} ${isSelected ? 'is-selected' : ''}`}
      data-scene-id={scene.id}
      data-story-card
    >
      <button
        type="button"
        className="story-card__trigger"
        onClick={(e) => onOpen?.(scene, e.currentTarget)}
        aria-label={`Inspect Scene ${scene.number}: ${scene.title} (${timeRange})`}
      >
        <div className="story-card__frame">
          <img
            src={scene.assetPath}
            alt={scene.alt}
            width={scene.width}
            height={scene.height}
            loading="lazy"
            decoding="async"
            className="story-card__image"
          />
          <div className="story-card__scrim" aria-hidden="true" />
          <div className="story-card__corners" aria-hidden="true" />

          <div className="story-card__frame-top">
            <span className="story-card__act">{scene.act}</span>
            <span className="story-card__duration">{scene.durationSeconds}S</span>
          </div>

          <div className="story-card__frame-hover" aria-hidden="true">
            <span className="story-card__framing">{scene.framing}</span>
            <span className="story-card__expand">
              <Maximize2 size={13} strokeWidth={1.7} />
              <span>EXPAND</span>
            </span>
          </div>
        </div>

        <div className="story-card__body">
          <div className="story-card__topline">
            <span className="story-card__number">SC {scene.number}</span>
            <span className="story-card__dot" aria-hidden="true" />
            <span className="story-card__time">{timeRange}</span>
            <span className="story-card__dot" aria-hidden="true" />
            <span className="story-card__env">{scene.environment}</span>
          </div>
          <h3 className="story-card__title">{scene.title}</h3>
          <p className="story-card__desc">{scene.storyPurpose ?? scene.description}</p>
          <p className="story-card__vo">&ldquo;{scene.voiceover}&rdquo;</p>
        </div>
      </button>
    </article>
  );
}

export default StoryboardCard;
