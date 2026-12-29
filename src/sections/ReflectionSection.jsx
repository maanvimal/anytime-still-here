import { ArrowUp, Play } from 'lucide-react';
import SectionHeader from '../components/presentation/SectionHeader.jsx';
import { REFLECTION_CONTENT } from '../data/caseStudyData.js';
import { FILM_CONFIG, PRODUCTION_CONTENT } from '../data/filmConfig.js';
import { scrollToSection } from '../animations/pageMotion.js';

/**
 * Honest agency creative reflection and dignified case-study closing footer.
 */
function ReflectionSection({ onWatchFilm }) {
  return (
    <section
      id="reflection"
      className="editorial-section reflection-section"
      data-reveal-section
      aria-labelledby="reflection-heading"
    >
      <SectionHeader
        index={REFLECTION_CONTENT.index}
        tag={REFLECTION_CONTENT.tag}
      />

      <div className="case-intro">
        <h2 id="reflection-heading" className="editorial-heading">
          {REFLECTION_CONTENT.heading}
        </h2>
        <p className="editorial-lead">{REFLECTION_CONTENT.intro}</p>
      </div>

      <dl className="reflection-list">
        {REFLECTION_CONTENT.points.map((point, idx) => (
          <div key={point.title} className="reflection-item">
            <span className="reflection-item__num">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <dt className="reflection-item__title">{point.title}</dt>
            <dd className="reflection-item__detail">{point.detail}</dd>
          </div>
        ))}
      </dl>

      <div className="closing-band">
        <div className="closing-band__copy">
          <p className="closing-band__eyebrow">EXPERIENCE THE 30-SECOND CUT</p>
          <p className="closing-band__title">{FILM_CONFIG.title}</p>
          <p className="closing-band__tagline">{FILM_CONFIG.tagline}</p>
        </div>

        <div className="closing-band__actions">
          <button
            type="button"
            className="hero-cta-primary"
            onClick={onWatchFilm}
          >
            <span className="hero-cta-primary__icon" aria-hidden="true">
              <Play size={14} strokeWidth={1.8} fill="currentColor" />
            </span>
            <span>WATCH THE FILM</span>
          </button>
          <button
            type="button"
            className="closing-band__top"
            onClick={() => scrollToSection('top')}
          >
            <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
            <span>BACK TO TOP</span>
          </button>
        </div>
      </div>

      <footer className="site-footer">
        <div className="site-footer__brand">
          <span className="site-brand__dot" aria-hidden="true" />
          <span className="site-footer__title">{FILM_CONFIG.title}</span>
        </div>
        <p className="site-footer__note">{PRODUCTION_CONTENT.footerNote}</p>
      </footer>
    </section>
  );
}

export default ReflectionSection;
