import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const HOME_SECTIONS = ['home', 'services', 'products', 'about', 'contact'];

export default function SiteNav({
  activeSection = '',
  isMobileMenuOpen = false,
  onToggleMenu,
  onSectionClick,
}) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isCareers = location.pathname === '/careers';

  const sectionHref = (id) => (isHome ? `#${id}` : `/#${id}`);

  const handleSectionNav = (e, id) => {
    if (isHome && onSectionClick) {
      onSectionClick(e, id);
    } else {
      onToggleMenu?.();
    }
  };

  return (
    <header className="nav" id="nav">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => onToggleMenu?.(false)}>
          <div className="bg-white rounded-full px-6 py-2.5 flex items-center justify-center shadow-sm">
            <img src="/logo.png" alt="MOLLIS AI" className="h-8 md:h-10 w-auto object-contain" />
          </div>
        </Link>

        <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`} id="navLinks">
          {HOME_SECTIONS.map((id) => (
            <a
              key={id}
              href={sectionHref(id)}
              onClick={(e) => handleSectionNav(e, id)}
              className={isHome && activeSection === id ? 'active' : ''}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
          <Link
            to="/careers"
            className={isCareers ? 'active' : ''}
            onClick={() => onToggleMenu?.(false)}
          >
            Careers
          </Link>
        </nav>

        <a
          href={sectionHref('contact')}
          onClick={(e) => handleSectionNav(e, 'contact')}
          className="btn-ghost nav-cta"
        >
          Let's Talk <span className="arrow">→</span>
        </a>

        <button
          onClick={() => onToggleMenu?.()}
          className="menu-toggle"
          id="menuToggle"
          aria-label="Toggle menu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
