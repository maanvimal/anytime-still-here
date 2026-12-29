import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FILM_CONFIG, NAVIGATION_ITEMS } from '../../data/filmConfig.js';
import { scrollToSection } from '../../animations/pageMotion.js';

function HeaderNav({ activeSection }) {
  const menuBtnRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile navigation drawer on Escape and restore focus to trigger
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setIsMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}
      role="banner"
    >
      <div className="site-header__inner">
        <a
          href="#top"
          className="site-brand"
          onClick={(e) => handleNavClick(e, 'top')}
          aria-label={`${FILM_CONFIG.title} — back to top`}
        >
          <span className="site-brand__dot" aria-hidden="true" />
          <span className="site-brand__text">{FILM_CONFIG.title}</span>
        </a>

        <nav className="site-nav" aria-label="Primary presentation navigation">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`site-nav__link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          ref={menuBtnRef}
          type="button"
          className="site-menu-btn"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
        </button>
      </div>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-nav ${isMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile presentation navigation"
        aria-hidden={!isMenuOpen}
      >
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`mobile-nav__link ${isActive ? 'is-active' : ''}`}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

export default HeaderNav;
