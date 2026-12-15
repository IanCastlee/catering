import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { contactInfo, navLinks, siteInfo } from '../../data/dummyData.js';
import { getTelHref } from '../../utils/index.js';
import Button from '../atoms/Button.jsx';

export default function Navbar({
  site = siteInfo,
  links = navLinks,
  contact = contactInfo,
}) {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';
  const transparentMode = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryPhone = contact.phones?.[0];

  return (
    <header
      className={`${
        isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 transition-all duration-500 ${
        transparentMode
          ? 'border-b border-cream/10 bg-gradient-to-b from-espresso/75 via-espresso/40 to-transparent text-cream'
          : 'border-b border-sand/90 bg-cream/95 text-espresso shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="editorial-container flex items-center justify-between py-3.5 sm:py-4">
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label={`${site.name} Home`}
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-105 ${
              transparentMode
                ? 'border border-champagne/50 bg-espresso/60 text-champagne backdrop-blur-sm'
                : 'bg-espresso text-champagne'
            }`}
          >
            <span className="font-serif text-lg font-semibold leading-none">
              {site.shortName?.charAt(0) || 'E'}
            </span>
          </span>
          <div className="flex flex-col">
            <span
              className={`font-serif text-2xl font-semibold leading-none tracking-tight transition-colors ${
                transparentMode ? 'text-cream' : 'text-espresso'
              }`}
            >
              {site.name}
            </span>
            <span
              className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                transparentMode ? 'text-cream/75' : 'text-muted'
              }`}
            >
              Catering &amp; Table Styling
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  transparentMode
                    ? isActive
                      ? 'text-champagne underline decoration-champagne/60 underline-offset-8'
                      : 'text-cream/85 hover:text-cream'
                    : isActive
                      ? 'text-terracotta underline decoration-terracotta/50 underline-offset-8'
                      : 'text-mocha hover:text-espresso'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {primaryPhone ? (
            <a
              href={getTelHref(primaryPhone.intl || primaryPhone.number)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                transparentMode
                  ? 'text-cream/90 hover:bg-cream/10 hover:text-cream'
                  : 'text-mocha hover:bg-linen hover:text-espresso'
              }`}
            >
              <Phone
                className={`h-3.5 w-3.5 ${transparentMode ? 'text-champagne' : 'text-terracotta'}`}
                aria-hidden="true"
              />
              <span>{primaryPhone.number}</span>
            </a>
          ) : null}
          <Button to="/contact" variant={transparentMode ? 'light' : 'primary'} size="sm">
            Request a Quote
          </Button>
        </div>

        {/* Clean native-app mobile top bar action (replaces hamburger dropdown) */}
        {primaryPhone ? (
          <a
            href={getTelHref(primaryPhone.intl || primaryPhone.number)}
            aria-label={`Call ${primaryPhone.number}`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors lg:hidden ${
              transparentMode
                ? 'border-cream/30 bg-espresso/50 text-cream backdrop-blur-sm hover:bg-espresso/75'
                : 'border-sand bg-linen text-espresso hover:bg-sand/70'
            }`}
          >
            <Phone
              className={`h-3.5 w-3.5 ${transparentMode ? 'text-champagne' : 'text-terracotta'}`}
              aria-hidden="true"
            />
            <span>Call</span>
          </a>
        ) : null}
      </div>
    </header>
  );
}
