import { ArrowRight, Play } from 'lucide-react';
import SectionHeader from '../components/presentation/SectionHeader.jsx';
import { CONCEPT_CONTENT } from '../data/filmConfig.js';
import { scrollToSection } from '../animations/pageMotion.js';

function ConceptSection({ onWatchFilm }) {
  return (
    <section
      id="the-concept"
      className="editorial-section concept-section"
      data-reveal-section
      aria-labelledby="concept-heading"
    >
      <SectionHeader
        index={CONCEPT_CONTENT.index}
        tag={CONCEPT_CONTENT.tag}
      />

      <div className="concept-layout">
        <div className="concept-primary">
          <h2 id="concept-heading" className="concept-title-mark">
            {CONCEPT_CONTENT.heading}
          </h2>
          <p className="concept-tagline">{CONCEPT_CONTENT.tagline}</p>
          <p className="concept-statement">
            {CONCEPT_CONTENT.conceptParagraph}
          </p>

          <div className="concept-routes">
            <button
              type="button"
              className="concept-route-link"
              onClick={() => scrollToSection('the-storyboard')}
            >
              <span>EXPLORE THE 8-SCENE STORYBOARD</span>
              <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="concept-route-link concept-route-link--accent"
              onClick={onWatchFilm}
            >
              <Play size={12} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
              <span>WATCH THE FILM</span>
            </button>
          </div>
        </div>

        <aside className="concept-rationale" aria-label="Creative rationale">
          <p className="concept-rationale__eyebrow">
            {CONCEPT_CONTENT.rationaleEyebrow}
          </p>
          <p className="concept-rationale__intro">
            {CONCEPT_CONTENT.rationaleIntro}
          </p>

          <ol className="arc-progression">
            {CONCEPT_CONTENT.arcStages.map((stage) => (
              <li key={stage.id} className={`arc-stage arc-stage--${stage.tone}`}>
                <div className="arc-stage__swatch" aria-hidden="true" />
                <div className="arc-stage__content">
                  <div className="arc-stage__meta">
                    <span className="arc-stage__phase">{stage.phase}</span>
                    <span className="arc-stage__window">{stage.window}</span>
                  </div>
                  <h3 className="arc-stage__title">{stage.title}</h3>
                  <p className="arc-stage__detail">{stage.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}

export default ConceptSection;
