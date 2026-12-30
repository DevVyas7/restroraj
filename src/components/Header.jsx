import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import './Header.css';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: "Who It's For", to: '/#who-its-for' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/demo' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isDarkHeader =
    isHome ||
    location.pathname === '/features' ||
    location.pathname === '/demo' ||
    location.pathname === '/pricing' ||
    location.pathname === '/download' ||
    location.pathname === '/restaurants' ||
    location.pathname === '/cafes' ||
    location.pathname === '/qsr' ||
    location.pathname === '/tiffin' ||
    location.pathname === '/multi-branch';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    let rafId = null;
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setScrollProgress(next);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId == null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (e, to) => {
    if (to.startsWith('/#') && isHome) {
      e.preventDefault();
      setMenuOpen(false);
      const id = to.slice(2);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const themeClass = 'site-header--light';
  const isTimelinePage =
    location.pathname === '/features' ||
    location.pathname === '/preview-features-story';

  return (
    <header className={`site-header ${themeClass}${isTimelinePage ? ' site-header--borderless' : ''}`}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="RestroRaj home">
          <BrandLogo variant="dark" />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <ul className="site-nav__list">
            {navLinks.map((item) => {
              const isHashLink = item.to.includes('#');
              return (
                <li key={item.label}>
                  {isHashLink ? (
                    <Link
                      to={item.to}
                      className="site-nav__link"
                      onClick={(e) => handleAnchorClick(e, item.to)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Button to="/demo" variant="primary" size="sm">
            Book a Free Demo
          </Button>
        </div>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Scroll-driven hairline progress indicator (hidden on pages with a dedicated timeline bar) */}
      {!isTimelinePage && (
        <div className="site-header__progress-track" aria-hidden="true">
          <div
            className="site-header__progress-bar"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          <div className="container mobile-drawer__inner">
            <ul className="mobile-drawer__list">
              {navLinks.map((item) => {
                const isHashLink = item.to.includes('#');
                return (
                  <li key={item.label}>
                    {isHashLink ? (
                      <Link
                        to={item.to}
                        className="mobile-drawer__link"
                        onClick={(e) => handleAnchorClick(e, item.to)}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mobile-drawer__cta">
              <Button to="/demo" variant="primary" size="lg" fullWidth>
                Book a Free Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
