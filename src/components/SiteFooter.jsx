import React from 'react';
import { Link } from 'react-router-dom';

export default function SiteFooter({ onSectionClick }) {
  const links = [
    { label: 'Home', href: '/#home', id: 'home' },
    { label: 'Services', href: '/#services', id: 'services' },
    { label: 'Products', href: '/#products', id: 'products' },
    { label: 'About', href: '/#about', id: 'about' },
    { label: 'Careers', href: '/careers', route: true },
    { label: 'Contact', href: '/#contact', id: 'contact' },
  ];

  return (
    <footer className="footer text-left">
      <div className="section-inner footer-grid">
        <div className="footer-brand">
          <div className="bg-white rounded-full px-6 py-2.5 inline-flex items-center justify-center shadow-sm">
            <img src="/logo.png" alt="MOLLIS AI" className="h-8 md:h-10 w-auto object-contain" />
          </div>
        </div>
        <div className="footer-links">
          {links.map((link) =>
            link.route ? (
              <Link key={link.label} to={link.href}>
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => onSectionClick?.(e, link.id)}
              >
                {link.label}
              </a>
            )
          )}
        </div>
        <span className="footer-copy">
          © {new Date().getFullYear()} MOLLIS AI. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
