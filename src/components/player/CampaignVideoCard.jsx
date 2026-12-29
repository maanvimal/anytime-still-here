import { useState } from 'react';
import { Film } from 'lucide-react';

/**
 * Campaign video frame modeled on the Midnight-Ryu exhibition presentation
 * from the Phoenix portfolio, adapted to the emerald/charcoal/ivory system.
 *
 * Uses native HTML5 controls for reliable playback, scrubbing, volume, and
 * fullscreen behavior across desktop and mobile without forced cropping.
 */
function CampaignVideoCard({ video, variant = 'landscape', videoRef, onPlay }) {
  const [hasError, setHasError] = useState(false);

  return (
    <article
      className={`campaign-video campaign-video--${variant}`}
      data-video-format={video.format}
    >
      <div className="campaign-video__frame">
        <span className="campaign-video__reticle campaign-video__reticle--tl" aria-hidden="true" />
        <span className="campaign-video__reticle campaign-video__reticle--tr" aria-hidden="true" />
        <span className="campaign-video__reticle campaign-video__reticle--bl" aria-hidden="true" />
        <span className="campaign-video__reticle campaign-video__reticle--br" aria-hidden="true" />

        {!hasError ? (
          <video
            ref={videoRef}
            className="campaign-video__el"
            src={video.src}
            poster={video.poster}
            width={video.width}
            height={video.height}
            controls
            playsInline
            preload="metadata"
            aria-label={video.ariaLabel}
            onPlay={() => onPlay?.(video.id)}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="campaign-video__fallback" role="alert">
            <Film size={24} strokeWidth={1.5} aria-hidden="true" />
            <p className="campaign-video__fallback-title">{video.title}</p>
            <p className="campaign-video__fallback-note">
              Unable to load <code>{video.src}</code>
            </p>
          </div>
        )}
      </div>

      <div className="campaign-video__meta">
        <div className="campaign-video__meta-top">
          <span className="campaign-video__badge">{video.badge}</span>
          <span className="campaign-video__spec">
            {video.resolution} · {video.durationLabel} · {video.fps}
          </span>
        </div>
        <h3 className="campaign-video__title">{video.title}</h3>
        <p className="campaign-video__desc">{video.description}</p>
      </div>
    </article>
  );
}

export default CampaignVideoCard;
