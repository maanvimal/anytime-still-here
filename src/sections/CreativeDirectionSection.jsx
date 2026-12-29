import SectionHeader from '../components/presentation/SectionHeader.jsx';
import { DIRECTION_CONTENT } from '../data/caseStudyData.js';

/**
 * Visual direction showcase featuring the design-token palette, craft pillars,
 * and three key lighting-progression plates drawn straight from approved WebP frames.
 */
function CreativeDirectionSection({ onOpenSceneById }) {
  return (
    <section
      id="creative-direction"
      className="editorial-section direction-section"
      data-reveal-section
      aria-labelledby="direction-heading"
    >
      <SectionHeader
        index={DIRECTION_CONTENT.index}
        tag={DIRECTION_CONTENT.tag}
      />

      <div className="case-intro">
        <h2 id="direction-heading" className="editorial-heading">
          {DIRECTION_CONTENT.heading}
        </h2>
        <p className="editorial-lead">{DIRECTION_CONTENT.lead}</p>
      </div>

      <div className="direction-swatches" role="list" aria-label="Film colour system">
        {DIRECTION_CONTENT.swatches.map((swatch) => (
          <div key={swatch.name} className="direction-swatch" role="listitem">
            <div
              className="direction-swatch__chip"
              style={{ background: swatch.style }}
              aria-hidden="true"
            />
            <div className="direction-swatch__meta">
              <span className="direction-swatch__name">{swatch.name}</span>
              <span className="direction-swatch__hex">{swatch.hex}</span>
              <p className="direction-swatch__role">{swatch.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="direction-pillars">
        {DIRECTION_CONTENT.pillars.map((pillar) => (
          <article key={pillar.title} className="direction-pillar">
            <h3 className="direction-pillar__title">{pillar.title}</h3>
            <p className="direction-pillar__detail">{pillar.detail}</p>
          </article>
        ))}
      </div>

      <div className="direction-plates">
        {DIRECTION_CONTENT.plates.map((plate) => (
          <button
            key={plate.id}
            type="button"
            className="direction-plate"
            onClick={(e) => onOpenSceneById?.(plate.sceneId, e.currentTarget)}
            aria-label={`Inspect ${plate.label}`}
          >
            <div className="direction-plate__media">
              <img
                src={plate.image}
                alt={plate.alt}
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="direction-plate__label">{plate.label}</span>
            <p className="direction-plate__detail">{plate.detail}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CreativeDirectionSection;
