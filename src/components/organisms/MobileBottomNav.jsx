import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  Home,
  LayoutGrid,
  Package,
  UtensilsCrossed,
  X,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { contactInfo, navLinks, siteInfo } from '../../data/dummyData.js';
import { getWhatsAppHref } from '../../utils/index.js';
import ContactLinkList from '../molecules/ContactLinkList.jsx';
import Button from '../atoms/Button.jsx';

/**
 * Native-app-style mobile bottom tab bar (visible below lg).
 * Left-to-right tabs: Home | Menu | Availability (icon only) | Packages | More (bottom sheet).
 */
export default function MobileBottomNav({
  links = navLinks,
  contact = contactInfo,
  site = siteInfo,
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const primaryPaths = new Set(['/', '/menu', '/packages', '/availability']);
  const moreLinks = links.filter((item) => !primaryPaths.has(item.path));
  const isMoreRouteActive = moreLinks.some(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  );

  const whatsappHref = contact.whatsapp
    ? getWhatsAppHref(
        contact.whatsapp,
        `Hello ${site.name}, I would like to check availability and inquire about catering.`
      )
    : '';

  return (
    <>
      <AnimatePresence>
        {moreOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMoreOpen(false)}
            className="fixed inset-0 z-50 bg-espresso/55 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {moreOpen ? (
          <motion.div
            id="mobile-more-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={`More options for ${site.name}`}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed inset-x-0 bottom-[4.5rem] z-50 mx-3 mb-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-sand bg-cream p-5 shadow-2xl lg:hidden"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-sand" aria-hidden="true" />

            <div className="flex items-center justify-between border-b border-sand pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  {site.name}
                </p>
                <h2 className="font-serif text-2xl font-medium text-espresso">
                  Explore &amp; Connect
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Close more menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-linen text-espresso transition-colors hover:bg-sand/70"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-4 grid grid-cols-2 gap-2.5" aria-label="Additional pages">
              {moreLinks.map((link) => {
                const active =
                  pathname === link.path || pathname.startsWith(`${link.path}/`);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMoreOpen(false)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? 'border-terracotta/40 bg-terracotta/10 text-terracotta-dark'
                        : 'border-sand bg-linen/60 text-espresso hover:border-terracotta/30'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 rounded-2xl border border-sand bg-linen/50 p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Direct Inquiry Channels
              </p>
              <ContactLinkList
                phones={contact.phones}
                emails={contact.emails}
                messengerUrl={contact.messengerUrl}
                compact
              />

              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  to="/contact"
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => setMoreOpen(false)}
                >
                  Request a Quote
                </Button>
                {whatsappHref ? (
                  <Button
                    href={whatsappHref}
                    external
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </Button>
                ) : null}
              </div>

              <div className="mt-3 border-t border-sand pt-3 text-center">
                <Link
                  to="/admin"
                  onClick={() => setMoreOpen(false)}
                  className="text-xs font-medium text-muted underline underline-offset-4 hover:text-terracotta"
                >
                  Open Admin Portal (Demo)
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-sand/90 bg-cream/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-12px_rgba(44,34,30,0.14)] backdrop-blur-lg lg:hidden"
      >
        <div className="mx-auto grid h-[4.5rem] max-w-lg grid-cols-5 items-center px-2">
          {/* 1. Home */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-terracotta' : 'text-mocha hover:text-espresso'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-terracotta/15' : ''
                  }`}
                >
                  <Home className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 1.75} />
                </span>
                <span>Home</span>
              </>
            )}
          </NavLink>

          {/* 2. Menu */}
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-terracotta' : 'text-mocha hover:text-espresso'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-terracotta/15' : ''
                  }`}
                >
                  <UtensilsCrossed
                    className="h-[18px] w-[18px]"
                    strokeWidth={isActive ? 2.2 : 1.75}
                  />
                </span>
                <span>Menu</span>
              </>
            )}
          </NavLink>

          {/* 3. Availability (Icon Only) */}
          <div className="flex items-center justify-center">
            <NavLink
              to="/availability"
              aria-label="Check Availability Calendar"
              title="Availability Calendar"
              className={({ isActive }) =>
                `-mt-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-cream shadow-editorial transition-transform duration-200 active:scale-95 ${
                  isActive
                    ? 'bg-espresso text-champagne'
                    : 'bg-terracotta text-cream hover:bg-terracotta-dark'
                }`
              }
            >
              <CalendarCheck className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            </NavLink>
          </div>

          {/* 4. Packages */}
          <NavLink
            to="/packages"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-terracotta' : 'text-mocha hover:text-espresso'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    isActive ? 'bg-terracotta/15' : ''
                  }`}
                >
                  <Package className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 1.75} />
                </span>
                <span>Packages</span>
              </>
            )}
          </NavLink>

          {/* 5. More */}
          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-controls="mobile-more-sheet"
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
              moreOpen || isMoreRouteActive
                ? 'text-terracotta'
                : 'text-mocha hover:text-espresso'
            }`}
          >
            <span
              className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                moreOpen || isMoreRouteActive ? 'bg-terracotta/15' : ''
              }`}
            >
              {moreOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={2.2} />
              ) : (
                <LayoutGrid
                  className="h-[18px] w-[18px]"
                  strokeWidth={isMoreRouteActive ? 2.2 : 1.75}
                />
              )}
            </span>
            <span>More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
