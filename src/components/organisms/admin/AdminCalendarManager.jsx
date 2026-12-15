import React, { useMemo, useState } from 'react';
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Lock,
  Plus,
  Trash2,
  Unlock,
} from 'lucide-react';
import { adminData } from '../../../data/dummyData.js';
import Button from '../../atoms/Button.jsx';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function parseInitialMonth(initialMonth = '2026-12') {
  const [y, m] = String(initialMonth).split('-').map(Number);
  return {
    year: Number.isFinite(y) ? y : 2026,
    monthIndex: Number.isFinite(m) && m >= 1 && m <= 12 ? m - 1 : 11,
  };
}

function toIsoDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatReadableDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

/**
 * Phone-friendly calendar manager for toggling occupied/available dates.
 */
export default function AdminCalendarManager({
  bookedDates = [],
  initialMonth = '2026-12',
  quickLabels = adminData.quickBookingLabels,
  onMarkOccupied,
  onReleaseDate,
}) {
  const start = parseInitialMonth(initialMonth);
  const [year, setYear] = useState(start.year);
  const [monthIndex, setMonthIndex] = useState(start.monthIndex);
  const [selectedIso, setSelectedIso] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const bookedMap = useMemo(() => {
    const map = new Map();
    for (const item of bookedDates) {
      if (item?.date) map.set(item.date, item);
    }
    return map;
  }, [bookedDates]);

  const sortedBookings = useMemo(
    () => [...bookedDates].sort((a, b) => a.date.localeCompare(b.date)),
    [bookedDates]
  );

  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstWeekday; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  const handleSelectDay = (iso) => {
    setSelectedIso(iso);
    const existing = bookedMap.get(iso);
    setNoteInput(existing?.label || '');
  };

  const prevMonth = () => {
    if (monthIndex === 0) {
      setYear((y) => y - 1);
      setMonthIndex(11);
    } else {
      setMonthIndex((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (monthIndex === 11) {
      setYear((y) => y + 1);
      setMonthIndex(0);
    } else {
      setMonthIndex((m) => m + 1);
    }
  };

  const selectedEntry = selectedIso ? bookedMap.get(selectedIso) : null;

  const handleSaveOccupied = (e) => {
    e.preventDefault();
    if (!selectedIso) return;
    onMarkOccupied(selectedIso, noteInput.trim() || 'Occupied (Admin Reserve)');
  };

  return (
    <div className="space-y-6">
      {/* Interactive Month Grid */}
      <div className="rounded-3xl border border-sand bg-cream p-4 shadow-card sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-sand pb-4">
          <button
            type="button"
            onClick={prevMonth}
            aria-label="Previous month"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-linen/70 text-espresso active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="text-center">
            <h2 className="font-serif text-2xl font-medium text-espresso">
              {MONTH_NAMES[monthIndex]} {year}
            </h2>
            <p className="text-[11px] text-muted">Tap a date to mark occupied or available</p>
          </div>

          <button
            type="button"
            onClick={nextMonth}
            aria-label="Next month"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-linen/70 text-espresso active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-mocha">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-sand bg-cream" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-terracotta/40 bg-terracotta/20" />
            Occupied
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-espresso" />
            Selected
          </span>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center sm:gap-2">
          {WEEKDAYS.map((d) => (
            <div
              key={d}
              className="py-1 text-[10px] font-semibold uppercase tracking-wider text-muted"
            >
              {d}
            </div>
          ))}

          {cells.map((day, idx) => {
            if (day === null) return <div key={`e-${idx}`} className="h-12" aria-hidden="true" />;
            const iso = toIsoDate(year, monthIndex, day);
            const isOccupied = bookedMap.has(iso);
            const isSelected = selectedIso === iso;

            return (
              <button
                key={iso}
                type="button"
                onClick={() => handleSelectDay(iso)}
                aria-pressed={isSelected}
                aria-label={`${formatReadableDate(iso)} — ${isOccupied ? 'Occupied' : 'Available'}`}
                className={`flex h-12 flex-col items-center justify-center rounded-xl border text-sm font-medium transition-all active:scale-95 ${
                  isSelected
                    ? 'border-espresso bg-espresso text-cream shadow-sm'
                    : isOccupied
                      ? 'border-terracotta/40 bg-terracotta/15 text-terracotta-dark'
                      : 'border-sand bg-cream text-espresso hover:border-sage'
                }`}
              >
                <span>{day}</span>
                {isOccupied ? (
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                      isSelected ? 'bg-champagne' : 'bg-terracotta'
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tap-friendly Date Action Panel */}
      {selectedIso ? (
        <form
          onSubmit={handleSaveOccupied}
          className="rounded-3xl border border-sand bg-linen/70 p-5 shadow-card space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {selectedEntry ? (
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
              ) : (
                <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
              )}
              <div>
                <h3 className="font-serif text-2xl font-medium text-espresso">
                  {formatReadableDate(selectedIso)}
                </h3>
                <p className="text-xs text-mocha">
                  Current status:{' '}
                  <strong className={selectedEntry ? 'text-terracotta-dark' : 'text-sage'}>
                    {selectedEntry ? 'Occupied / Booked' : 'Available'}
                  </strong>
                </p>
              </div>
            </div>

            {selectedEntry ? (
              <button
                type="button"
                onClick={() => {
                  onReleaseDate(selectedIso);
                  setNoteInput('');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-sage-soft px-3.5 py-2 text-xs font-semibold text-sage active:scale-95"
              >
                <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                Set Available
              </button>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="admin-date-note"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso"
            >
              Booking / Event Label
            </label>
            <input
              id="admin-date-note"
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="e.g. Reyes Wedding — Sorsogon City"
              className="w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {quickLabels.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setNoteInput(preset)}
                className="rounded-full border border-sand bg-cream px-3 py-1.5 text-xs text-mocha transition-colors hover:border-terracotta hover:text-espresso"
              >
                + {preset}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto">
              <Plus className="h-4 w-4" aria-hidden="true" />
              {selectedEntry ? 'Update Occupied Note' : 'Mark Date Occupied'}
            </Button>
          </div>
        </form>
      ) : null}

      {/* Upcoming Occupied List (Mobile Card Rows) */}
      <div className="rounded-3xl border border-sand bg-cream p-4 shadow-card sm:p-6">
        <div className="flex items-center justify-between border-b border-sand pb-3">
          <h3 className="font-serif text-2xl font-medium text-espresso">
            Occupied Dates ({sortedBookings.length})
          </h3>
          <Button to="/availability" variant="ghost" size="sm">
            View Public
          </Button>
        </div>

        {sortedBookings.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            No occupied dates scheduled yet. Tap any date above to mark it booked.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-sand/70">
            {sortedBookings.map((entry) => (
              <li
                key={entry.date}
                className="flex items-center justify-between gap-3 py-3"
              >
                <button
                  type="button"
                  onClick={() => handleSelectDay(entry.date)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="text-sm font-semibold text-espresso">
                    {formatReadableDate(entry.date)}
                  </p>
                  <p className="truncate text-xs text-mocha">{entry.label}</p>
                </button>
                <button
                  type="button"
                  onClick={() => onReleaseDate(entry.date)}
                  aria-label={`Release ${entry.date}`}
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-sand bg-linen px-3 text-xs font-medium text-mocha hover:border-terracotta hover:text-terracotta"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Release</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
