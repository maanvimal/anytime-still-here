import { useEffect, useRef } from 'react';
import { ArrowDown, Play } from 'lucide-react';
import HeroAmbientLayer from '../components/hero/HeroAmbientLayer.jsx';
import { FILM_CONFIG, HERO_CONTENT } from '../data/filmConfig.js';
import { initHeroMotion, scrollToSection } from '../animations/pageMotion.js';

function HeroSection({ onWatchFilm }) {
  const heroRef = useRef(null);

  useEffect(() => {
    return initHeroMotion(heroRef.current);
  }, []);

  const handleWatchClick = () => {
    if (onWatchFilm) {
      onWatchFilm();
    } else {
      scrollToSection('the-film');
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <HeroAmbientLayer />

      <div className="hero-content">
        <div className="hero-eyebrow" data-hero-reveal>
          <span className="hero-eyebrow__pulse" aria-hidden="true" />
          <span className="hero-eyebrow__text">{HERO_CONTENT.eyebrow}</span>
        </div>

        <h1 id="hero-title" className="hero-title">
          {FILM_CONFIG.titleLines.map((line) => (
            <span key={line} className="hero-title__mask">
              <span className="hero-title__line" data-hero-line>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-supporting" data-hero-reveal>
          {HERO_CONTENT.supportingLine}
        </p>

        <div className="hero-actions" data-hero-reveal>
          <button
            type="button"
            className="hero-cta-primary"
            onClick={handleWatchClick}
          >
            <span className="hero-cta-primary__icon" aria-hidden="true">
              <Play size={14} strokeWidth={1.8} fill="currentColor" />
            </span>
            <span>{HERO_CONTENT.primaryCta}</span>
          </button>

          <button
            type="button"
            className="hero-cta-secondary"
            onClick={() => scrollToSection('the-storyboard')}
          >
            {HERO_CONTENT.secondaryCta}
          </button>
        </div>
      </div>

      <div className="hero-footer" data-hero-reveal>
        <span className="hero-footer__meta">{HERO_CONTENT.metaLeft}</span>
        <button
          type="button"
          className="hero-scroll-cue"
          onClick={() => scrollToSection('the-film')}
          aria-label="Scroll to the film stage"
        >
          <span>{HERO_CONTENT.metaRight}</span>
          <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
