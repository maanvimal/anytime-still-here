import SectionHeader from '../components/presentation/SectionHeader.jsx';
import { BRIEF_CONTENT } from '../data/caseStudyData.js';

/**
 * Editorial client brief section presenting the challenge, objective, audience,
 * core message, and desired takeaway with zero fabricated client identity or metrics.
 */
function BriefSection() {
  return (
    <section
      id="the-brief"
      className="editorial-section brief-section"
      data-reveal-section
      aria-labelledby="brief-heading"
    >
      <SectionHeader index={BRIEF_CONTENT.index} tag={BRIEF_CONTENT.tag} />

      <div className="case-intro">
        <h2 id="brief-heading" className="editorial-heading">
          {BRIEF_CONTENT.heading}
        </h2>
        <p className="editorial-lead">{BRIEF_CONTENT.lead}</p>
      </div>

      <dl className="brief-ledger">
        {BRIEF_CONTENT.items.map((item) => (
          <div key={item.label} className="brief-row">
            <dt className="brief-row__label">{item.label}</dt>
            <dd className="brief-row__value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default BriefSection;
