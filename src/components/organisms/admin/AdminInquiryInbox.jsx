import React, { useState } from 'react';
import { CalendarPlus, Check, Mail, MapPin, Phone, Users } from 'lucide-react';
import { adminData } from '../../../data/dummyData.js';
import { getMailtoHref, getTelHref } from '../../../utils/index.js';
import Badge from '../../atoms/Badge.jsx';

/**
 * Mobile-friendly quote inquiry inbox (demo UI backed by dummyData).
 */
export default function AdminInquiryInbox({
  inquiries = [],
  statuses = adminData.inquiryStatuses,
  bookedDates = [],
  onUpdateStatus,
  onLockDate,
}) {
  const [filter, setFilter] = useState('all');

  const bookedSet = new Set(bookedDates.map((d) => d.date));

  const visibleInquiries =
    filter === 'all'
      ? inquiries
      : inquiries.filter((item) => item.status === filter);

  const getStatusMeta = (value) =>
    statuses.find((s) => s.value === value) || { label: value, tone: 'neutral' };

  return (
    <div className="space-y-5">
      {/* Horizontal Scrollable Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
            filter === 'all'
              ? 'bg-espresso text-cream'
              : 'border border-sand bg-cream text-mocha'
          }`}
        >
          All ({inquiries.length})
        </button>
        {statuses.map((st) => {
          const count = inquiries.filter((i) => i.status === st.value).length;
          return (
            <button
              key={st.value}
              type="button"
              onClick={() => setFilter(st.value)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                filter === st.value
                  ? 'bg-espresso text-cream'
                  : 'border border-sand bg-cream text-mocha'
              }`}
            >
              {st.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Inquiry Cards */}
      <div className="space-y-4">
        {visibleInquiries.length === 0 ? (
          <div className="rounded-3xl border border-sand bg-cream p-8 text-center text-sm text-muted">
            No inquiries in this filter.
          </div>
        ) : (
          visibleInquiries.map((inq) => {
            const meta = getStatusMeta(inq.status);
            const isDateLocked = inq.targetDate && bookedSet.has(inq.targetDate);

            return (
              <article
                key={inq.id}
                className="space-y-4 rounded-3xl border border-sand bg-cream p-5 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-muted">{inq.receivedLabel}</p>
                    <h3 className="font-serif text-2xl font-medium text-espresso">
                      {inq.clientName}
                    </h3>
                    <p className="text-xs font-medium text-terracotta">{inq.eventTitle}</p>
                  </div>
                  <Badge tone={meta.tone}>{meta.label}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-linen/70 p-3.5 text-xs text-mocha">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-muted">
                      Target Date
                    </span>
                    <span className="font-semibold text-espresso">
                      {inq.targetDate || 'TBD'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-muted">
                      Guests
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-espresso">
                      <Users className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                      {inq.guestCount}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[10px] uppercase tracking-wider text-muted">
                      Package &amp; Venue
                    </span>
                    <span className="font-medium text-espresso">{inq.packageName}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-mocha">
                      <MapPin className="h-3 w-3 shrink-0 text-terracotta" aria-hidden="true" />
                      {inq.venue}
                    </span>
                  </div>
                </div>

                {inq.notes ? (
                  <p className="text-sm leading-relaxed text-mocha">“{inq.notes}”</p>
                ) : null}

                {/* Mobile Quick Action Row */}
                <div className="flex flex-wrap gap-2 border-t border-sand pt-4">
                  <a
                    href={getTelHref(inq.intl || inq.phone)}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-sand bg-linen/70 px-3 text-xs font-medium text-espresso"
                  >
                    <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href={getMailtoHref(inq.email, `Quote Proposal — ${inq.eventTitle}`)}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-sand bg-linen/70 px-3 text-xs font-medium text-espresso"
                  >
                    <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    Email
                  </a>

                  {inq.targetDate ? (
                    <button
                      type="button"
                      disabled={isDateLocked}
                      onClick={() =>
                        onLockDate(
                          inq.targetDate,
                          `${inq.eventTitle} — ${inq.clientName}`
                        )
                      }
                      className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-medium transition-colors ${
                        isDateLocked
                          ? 'border border-sage/30 bg-sage-soft text-sage'
                          : 'bg-espresso text-cream hover:bg-terracotta-dark'
                      }`}
                    >
                      {isDateLocked ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Date Occupied
                        </>
                      ) : (
                        <>
                          <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                          Lock Date
                        </>
                      )}
                    </button>
                  ) : null}
                </div>

                {/* Status Selector */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    Status:
                  </span>
                  {statuses.map((st) => (
                    <button
                      key={st.value}
                      type="button"
                      onClick={() => onUpdateStatus(inq.id, st.value)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        inq.status === st.value
                          ? 'bg-terracotta text-cream'
                          : 'bg-linen text-mocha hover:text-espresso'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
