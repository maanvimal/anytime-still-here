import SectionHeader from '../components/presentation/SectionHeader.jsx';
import { INSIGHT_CONTENT } from '../data/caseStudyData.js';

/**
 * Human-truth insight section linking three real customer moments to their
 * corresponding approved storyboard frames (clickable to open the scene modal).
 */
function InsightSection({ onOpenSceneById }) {
  return (
    <section
      id="the-insight"
      className="editorial-section insight-section"
      data-reveal-section
      aria-labelledby="insight-heading"
    >
      <SectionHeader index={INSIGHT_CONTENT.index} tag={INSIGHT_CONTENT.tag} />

      <div className="insight-statement-block">
        <h2 id="insight-heading" className="insight-statement">
          {INSIGHT_CONTENT.statement}
        </h2>
        <p className="insight-body">{INSIGHT_CONTENT.body}</p>
      </div>

      <div className="insight-trio">
        {INSIGHT_CONTENT.moments.map((moment) => (
          <button
            key={moment.id}
            type="button"
            className="insight-moment"
            onClick={(e) => onOpenSceneById?.(moment.sceneId, e.currentTarget)}
            aria-label={`Inspect ${moment.role} frame (${moment.time})`}
          >
            <div className="insight-moment__media">
              <img
                src={moment.image}
                alt={moment.alt}
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
              />
              <span className="insight-moment__time">{moment.time}</span>
            </div>
            <div className="insight-moment__copy">
              <span className="insight-moment__env">{moment.environment}</span>
              <h3 className="insight-moment__role">{moment.role}</h3>
              <p className="insight-moment__note">{moment.note}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default InsightSection;
