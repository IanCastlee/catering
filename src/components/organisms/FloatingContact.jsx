import React, { useEffect, useState } from 'react';
import { MessageCircle, X, PhoneCall, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { contactInfo, siteInfo } from '../../data/dummyData.js';
import { getWhatsAppHref } from '../../utils/index.js';
import ContactLinkList from '../molecules/ContactLinkList.jsx';
import Button from '../atoms/Button.jsx';

export default function FloatingContact({
  contact = contactInfo,
  site = siteInfo,
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappHref = contact.whatsapp
    ? getWhatsAppHref(
        contact.whatsapp,
        `Hello ${site.name}, I would like to inquire about catering.`
      )
    : '';

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-3 lg:flex">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label={`Contact ${site.name}`}
            className="w-[310px] rounded-2xl border border-sand bg-cream p-5 shadow-editorial sm:w-[340px]"
          >
            <div className="flex items-start justify-between gap-2 border-b border-sand pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Quick Inquiry
                </p>
                <h2 className="font-serif text-xl font-medium text-espresso">
                  Reach {site.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact options"
                className="rounded-full p-1 text-muted transition-colors hover:bg-linen hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <ContactLinkList
                phones={contact.phones}
                emails={contact.emails}
                messengerUrl={contact.messengerUrl}
                compact
              />

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-sage hover:underline"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chat via WhatsApp</span>
                </a>
              ) : null}

              <Button
                to="/contact"
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Open Quote Form
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Quick contact options"
        className="inline-flex items-center gap-2.5 rounded-full bg-espresso px-5 py-3.5 text-sm font-medium text-cream shadow-editorial transition-transform duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
      >
        {open ? (
          <X className="h-4 w-4 text-champagne" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4 text-champagne" aria-hidden="true" />
        )}
        <span>{open ? 'Close' : 'Inquire Now'}</span>
      </button>
    </div>
  );
}
