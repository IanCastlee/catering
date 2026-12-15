import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarCheck, Lock, ArrowRight } from 'lucide-react';
import { availability } from '../../data/dummyData.js';
import { loadDemoState } from '../../utils/demoStore.js';
import Button from '../atoms/Button.jsx';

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
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

/**
 * Interactive month-by-month availability calendar.
 * Reads occupied/booked dates from dummyData.availability by default (or via props for admin/API wiring).
 */
export default function AvailabilityCalendar({
  schedule = availability,
  bookedDates,
  initialMonth,
}) {
  const defaultBooked = bookedDates ?? schedule?.bookedDates ?? [];
  const start = parseInitialMonth(initialMonth ?? schedule?.initialMonth);

  const [year, setYear] = useState(start.year);
  const [monthIndex, setMonthIndex] = useState(start.monthIndex);
  const [selectedDate, setSelectedDate] = useState(null);
  const [todayIso, setTodayIso] = useState('');
  const [resolvedBooked, setResolvedBooked] = useState(defaultBooked);

  useEffect(() => {
    const now = new Date();
    setTodayIso(toIsoDate(now.getFullYear(), now.getMonth(), now.getDate()));
    if (!bookedDates) {
      setResolvedBooked(loadDemoState('bookedDates', defaultBooked));
    }
  }, [bookedDates]);

  const bookedMap = useMemo(() => {
    const map = new Map();
    for (const entry of resolvedBooked) {
      if (entry?.date) map.set(entry.date, entry);
    }
    return map;
  }, [resolvedBooked]);

  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }

  const goToPrevMonth = () => {
    if (monthIndex === 0) {
      setYear((y) => y - 1);
      setMonthIndex(11);
    } else {
      setMonthIndex((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (monthIndex === 11) {
      setYear((y) => y + 1);
      setMonthIndex(0);
    } else {
      setMonthIndex((m) => m + 1);
    }
  };

  const selectedEntry = selectedDate ? bookedMap.get(selectedDate) : null;

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-sand bg-cream p-5 shadow-editorial sm:p-8">
      {/* Month Header */}
      <div className="flex items-center justify-between gap-4 border-b border-sand pb-5">
        <button
          type="button"
          onClick={goToPrevMonth}
          aria-label="Previous month"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-linen/70 text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="text-center">
          <h2 className="font-serif text-2xl font-medium text-espresso sm:text-3xl">
            {MONTH_NAMES[monthIndex]} {year}
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Tap any date to check status
          </p>
        </div>

        <button
          type="button"
          onClick={goToNextMonth}
          aria-label="Next month"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-linen/70 text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-mocha sm:gap-6">
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-md border border-sand bg-cream" />
          Available
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-md border border-terracotta/40 bg-terracotta/20" />
          Occupied / Booked
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded-md bg-espresso" />
          Selected
        </span>
      </div>

      {/* Weekday Labels */}
      <div className="mt-6 grid grid-cols-7 gap-1.5 text-center sm:gap-2.5">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted"
          >
            {day}
          </div>
        ))}

        {/* Day Cells */}
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} aria-hidden="true" className="h-12 sm:h-14" />;
          }

          const iso = toIsoDate(year, monthIndex, day);
          const booked = bookedMap.get(iso);
          const isOccupied = Boolean(booked);
          const isPast = Boolean(todayIso && iso < todayIso);
          const isSelected = selectedDate === iso;
          const isToday = todayIso === iso;

          return (
            <button
              key={iso}
              type="button"
              onClick={() => setSelectedDate(iso)}
              aria-pressed={isSelected}
              aria-label={`${formatReadableDate(iso)} — ${isOccupied ? 'Occupied' : isPast ? 'Past date' : 'Available'}`}
              className={`relative flex h-12 flex-col items-center justify-center rounded-xl border text-sm font-medium transition-all sm:h-14 ${
                isSelected
                  ? 'border-espresso bg-espresso text-cream shadow-sm'
                  : isOccupied
                    ? 'border-terracotta/35 bg-terracotta/15 text-terracotta-dark hover:bg-terracotta/20'
                    : isPast
                      ? 'border-sand/50 bg-linen/40 text-muted/60'
                      : 'border-sand bg-cream text-espresso hover:border-sage hover:bg-sage-soft/60'
              }`}
            >
              <span className={isOccupied && !isSelected ? 'line-through decoration-terracotta/60' : ''}>
                {day}
              </span>

              {isOccupied ? (
                <span
                  aria-hidden="true"
                  className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                    isSelected ? 'bg-champagne' : 'bg-terracotta'
                  }`}
                />
              ) : isToday ? (
                <span
                  aria-hidden="true"
                  className={`mt-0.5 h-1.5 w-1.5 rounded-full ${
                    isSelected ? 'bg-champagne' : 'bg-sage'
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Selected Date Status Bar */}
      <div className="mt-6 rounded-2xl border border-sand bg-linen/60 p-4 sm:p-5">
        {selectedDate ? (
          selectedEntry ? (
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <p className="font-serif text-xl font-medium text-espresso">
                    {formatReadableDate(selectedDate)} — Occupied
                  </p>
                  <p className="text-xs text-mocha">
                    {selectedEntry.label || 'This date is already booked on our calendar.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-terracotta/30 bg-terracotta/10 px-3 py-1 text-xs font-medium text-terracotta-dark">
                Unavailable
              </span>
            </div>
          ) : todayIso && selectedDate < todayIso ? (
            <div className="text-sm text-muted">
              <strong className="font-medium text-espresso">
                {formatReadableDate(selectedDate)}
              </strong>{' '}
              has already passed. Please choose an upcoming date.
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                <div>
                  <p className="font-serif text-xl font-medium text-espresso">
                    {formatReadableDate(selectedDate)} — Available
                  </p>
                  <p className="text-xs text-mocha">
                    Open for bookings. Confirm early to reserve this date.
                  </p>
                </div>
              </div>
              <Button to={`/contact?date=${selectedDate}`} variant="primary" size="sm">
                Inquire for Date
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          )
        ) : (
          <p className="text-center text-xs text-mocha sm:text-sm">
            Dates marked in terracotta are already <strong className="text-espresso">occupied</strong>.
            Select any open date to check or request a booking.
          </p>
        )}
      </div>

      {schedule?.placeholderNote ? (
        <p className="mt-4 text-center text-[11px] text-muted">{schedule.placeholderNote}</p>
      ) : null}
    </div>
  );
}
