import { useRef } from 'react';
import SectionHeader from '../components/presentation/SectionHeader.jsx';
import CampaignVideoCard from '../components/player/CampaignVideoCard.jsx';
import { CAMPAIGN_VIDEOS, FILM_STAGE_CONTENT } from '../data/filmConfig.js';

/**
 * Dual-format campaign exhibition inspired by the Midnight-Ryu layout:
 * - Desktop: 16:9 landscape film + campaign story on the left, 9:16 portrait film on the right.
 * - Mobile: landscape film first, campaign copy, then portrait film preserving native aspect ratios.
 */
function FilmStageSection({ stagePulse = false, landscapeVideoRef }) {
  const internalLandscapeRef = useRef(null);
  const portraitRef = useRef(null);
  const resolvedLandscapeRef = landscapeVideoRef ?? internalLandscapeRef;

  const handleVideoPlay = (playedId) => {
    // Keep both videos independent while avoiding two overlapping stereo audio tracks
    if (playedId === CAMPAIGN_VIDEOS.landscape.id) {
      portraitRef.current?.pause?.();
    } else if (playedId === CAMPAIGN_VIDEOS.portrait.id) {
      resolvedLandscapeRef.current?.pause?.();
    }
  };

  const { landscape, portrait, story } = CAMPAIGN_VIDEOS;

  return (
    <section
      id="the-film"
      className="editorial-section film-section"
      data-reveal-section
      aria-labelledby="film-stage-heading"
    >
      <SectionHeader
        index={FILM_STAGE_CONTENT.index}
        tag={FILM_STAGE_CONTENT.tag}
      />

      <div className="film-section__intro">
        <h2 id="film-stage-heading" className="editorial-heading">
          {FILM_STAGE_CONTENT.heading}
        </h2>
        <p className="editorial-lead">{FILM_STAGE_CONTENT.lead}</p>
      </div>

      <div
        className={`campaign-exhibition ${stagePulse ? 'is-highlighted' : ''}`}
      >
        {/* Left Column: 16:9 Landscape Master + Editorial Campaign Story */}
        <div className="campaign-exhibition__col campaign-exhibition__col--landscape">
          <CampaignVideoCard
            video={landscape}
            variant="landscape"
            videoRef={resolvedLandscapeRef}
            onPlay={handleVideoPlay}
          />

          <article
            className="campaign-story"
            aria-label="ANYTIME. STILL HERE. campaign statement"
          >
            <span className="campaign-story__eyebrow">{story.eyebrow}</span>
            <h3 className="campaign-story__title">{story.title}</h3>
            <p className="campaign-story__tagline">{story.tagline}</p>
            <p className="campaign-story__lead">{story.supportingCopy}</p>
            <p className="campaign-story__detail">{story.detail}</p>
            <div className="campaign-story__footer">
              <p className="campaign-story__closing">{story.closingLine}</p>
            </div>
          </article>
        </div>

        {/* Right Column: 9:16 Portrait Master */}
        <div className="campaign-exhibition__col campaign-exhibition__col--portrait">
          <CampaignVideoCard
            video={portrait}
            variant="portrait"
            videoRef={portraitRef}
            onPlay={handleVideoPlay}
          />
        </div>
      </div>
    </section>
  );
}

export default FilmStageSection;
