import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pure GSAP motion choreography kept separate from React component logic.
 *
 * - Scoped via gsap.context() with clean teardown on unmount
 * - Uses ScrollTrigger for restrained scrub parallax & section/image reveals
 * - Strict prefers-reduced-motion compliance
 */

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Animates the opening hero entrance sequence once on mount, plus subtle
 * CSS-fallback ring motion if Three.js is unavailable.
 */
export function initHeroMotion(rootElement) {
  if (!rootElement) return () => {};

  const items = rootElement.querySelectorAll('[data-hero-reveal]');
  const lines = rootElement.querySelectorAll('[data-hero-line]');
  const rings = rootElement.querySelectorAll('[data-ambient-ring]');
  const ambientParallax = rootElement.querySelector('[data-hero-parallax]');

  if (prefersReducedMotion()) {
    items.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    lines.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (lines.length > 0) {
      tl.fromTo(
        lines,
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.12 },
        0.1
      );
    }

    if (items.length > 0) {
      tl.fromTo(
        items,
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.78, stagger: 0.09 },
        0.24
      );
    }

    if (rings.length > 0) {
      rings.forEach((ring, idx) => {
        gsap.to(ring, {
          rotation: idx % 2 === 0 ? 360 : -360,
          duration: 95 + idx * 35,
          ease: 'none',
          repeat: -1,
          transformOrigin: '50% 50%',
        });
      });
    }

    // Subtle scroll-linked depth drift on the hero atmosphere
    if (ambientParallax) {
      gsap.to(ambientParallax, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: rootElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }, rootElement);

  return () => {
    ctx.revert();
  };
}

/**
 * Sets up scroll-triggered section entrances, staggered storyboard image
 * reveals, and subtle screening-stage parallax.
 */
export function initSectionReveals(rootElement) {
  if (!rootElement) return () => {};

  const sections = rootElement.querySelectorAll('[data-reveal-section]');
  const storyCards = rootElement.querySelectorAll('[data-story-card]');
  const parallaxMedia = rootElement.querySelectorAll('[data-parallax-media]');

  if (prefersReducedMotion()) {
    sections.forEach((section) => section.classList.add('is-visible'));
    storyCards.forEach((card) => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
    return () => {};
  }

  const observer =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px',
          }
        )
      : null;

  sections.forEach((section) => {
    if (observer) {
      observer.observe(section);
    } else {
      section.classList.add('is-visible');
    }
  });

  const ctx = gsap.context(() => {
    if (storyCards.length > 0) {
      gsap.fromTo(
        storyCards,
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.72,
          stagger: { amount: 0.28, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: storyCards[0].parentElement,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }

    parallaxMedia.forEach((mediaEl) => {
      gsap.fromTo(
        mediaEl,
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1.08,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: mediaEl.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  }, rootElement);

  return () => {
    if (observer) observer.disconnect();
    ctx.revert();
  };
}

/**
 * Restrained cross-transition when switching between expanded scenes in the modal.
 */
export function animateModalSceneChange(element) {
  if (!element || prefersReducedMotion()) return;
  gsap.fromTo(
    element,
    { opacity: 0.2, y: 10 },
    { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform' }
  );
}

/**
 * Tracks which major section currently occupies the reading band of the viewport.
 */
export function observeActiveSection(sectionIds, onActiveChange) {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return () => {};
  }

  const elements = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (elements.length === 0) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]?.target?.id) {
        onActiveChange(visible[0].target.id);
      }
    },
    {
      threshold: [0.2, 0.45, 0.7],
      rootMargin: '-18% 0px -38% 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
  };
}

/**
 * Smoothly scrolls to a target section ID respecting reduced-motion preferences.
 */
export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return false;

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  return true;
}
