import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  RotateCcw,
  UtensilsCrossed,
} from 'lucide-react';
import {
  adminData,
  availability,
  menu,
  packages,
  siteInfo,
} from '../data/dummyData.js';
import {
  clearAllDemoState,
  loadDemoState,
  saveDemoState,
} from '../utils/demoStore.js';
import SEO from '../components/atoms/SEO.jsx';
import Badge from '../components/atoms/Badge.jsx';
import Button from '../components/atoms/Button.jsx';
import AdminCalendarManager from '../components/organisms/admin/AdminCalendarManager.jsx';
import AdminInquiryInbox from '../components/organisms/admin/AdminInquiryInbox.jsx';
import AdminCatalogPreview from '../components/organisms/admin/AdminCatalogPreview.jsx';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'catalog', label: 'Catalog', icon: UtensilsCrossed },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [bookedDates, setBookedDates] = useState(availability.bookedDates);
  const [inquiries, setInquiries] = useState(adminData.inquiries);
  const [hiddenPackages, setHiddenPackages] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    setBookedDates(loadDemoState('bookedDates', availability.bookedDates));
    setInquiries(loadDemoState('inquiries', adminData.inquiries));
    setHiddenPackages(loadDemoState('hiddenPackages', []));
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleMarkOccupied = (date, label) => {
    setBookedDates((prev) => {
      const exists = prev.some((d) => d.date === date);
      const next = exists
        ? prev.map((d) => (d.date === date ? { ...d, status: 'booked', label } : d))
        : [...prev, { date, status: 'booked', label }];
      saveDemoState('bookedDates', next);
      return next;
    });
    showToast(`Marked ${date} as occupied.`);
  };

  const handleReleaseDate = (date) => {
    setBookedDates((prev) => {
      const next = prev.filter((d) => d.date !== date);
      saveDemoState('bookedDates', next);
      return next;
    });
    showToast(`Released ${date} back to available.`);
  };

  const handleUpdateInquiryStatus = (id, status) => {
    setInquiries((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, status } : item));
      saveDemoState('inquiries', next);
      return next;
    });
    showToast('Updated inquiry status.');
  };

  const handleTogglePackage = (slug) => {
    setHiddenPackages((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      saveDemoState('hiddenPackages', next);
      return next;
    });
  };

  const handleResetDemo = () => {
    clearAllDemoState();
    setBookedDates(availability.bookedDates);
    setInquiries(adminData.inquiries);
    setHiddenPackages([]);
    showToast('Reset to dummyData.js defaults.');
  };

  const newInquiryCount = useMemo(
    () => inquiries.filter((i) => i.status === 'new').length,
    [inquiries]
  );

  const totalDishes = useMemo(
    () => menu.reduce((acc, cat) => acc + cat.items.length, 0),
    []
  );

  const upcomingBooked = useMemo(
    () => [...bookedDates].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5),
    [bookedDates]
  );

  return (
    <>
      <SEO title="Admin Portal" path="/admin" noindex />

      <div className="min-h-screen bg-linen/60 pb-24 text-espresso lg:pb-12">
        {/* Mobile-first Sticky App Top Bar */}
        <header className="sticky top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-espresso font-serif text-lg font-semibold text-champagne">
                {siteInfo.shortName?.charAt(0) || 'E'}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-xl font-semibold leading-none text-espresso">
                    {siteInfo.name} Admin
                  </span>
                  <Badge tone="champagne">Demo UI</Badge>
                </div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                  {adminData.portalTitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDemo}
                title="Reset demo changes"
                aria-label="Reset demo data"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-sand bg-linen px-3 text-xs font-medium text-mocha hover:text-espresso"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>

              <Link
                to="/availability"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-espresso px-3.5 text-xs font-medium text-cream hover:bg-terracotta-dark"
              >
                <span>Site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Desktop Tab Bar */}
          <div className="mx-auto hidden max-w-5xl gap-2 border-t border-sand/60 px-6 py-2.5 lg:flex">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-espresso text-cream'
                      : 'text-mocha hover:bg-linen hover:text-espresso'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                  {tab.id === 'inquiries' && newInquiryCount > 0 ? (
                    <span className="rounded-full bg-terracotta px-1.5 py-0.5 text-[10px] font-semibold text-cream">
                      {newInquiryCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </header>

        <main className="mx-auto max-w-5xl space-y-5 px-4 pt-5 sm:px-6">
          {/* Demo Mode Notice */}
          <div className="rounded-2xl border border-sand bg-cream px-4 py-3 text-xs text-mocha shadow-sm">
            {adminData.demoBanner}
          </div>

          {toast ? (
            <div
              role="status"
              className="rounded-2xl border border-sage/30 bg-sage-soft px-4 py-3 text-xs font-medium text-sage"
            >
              {toast}
            </div>
          ) : null}

          {activeTab === 'overview' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('calendar')}
                  className="rounded-3xl border border-sand bg-cream p-4 text-left shadow-card transition-transform active:scale-95"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Occupied Dates
                  </span>
                  <p className="mt-2 font-serif text-4xl font-medium text-terracotta">
                    {bookedDates.length}
                  </p>
                  <p className="mt-1 text-xs text-mocha">Tap to manage</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="rounded-3xl border border-sand bg-cream p-4 text-left shadow-card transition-transform active:scale-95"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    New Inquiries
                  </span>
                  <p className="mt-2 font-serif text-4xl font-medium text-espresso">
                    {newInquiryCount}
                  </p>
                  <p className="mt-1 text-xs text-mocha">of {inquiries.length} sample quotes</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="rounded-3xl border border-sand bg-cream p-4 text-left shadow-card transition-transform active:scale-95"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Packages
                  </span>
                  <p className="mt-2 font-serif text-4xl font-medium text-sage">
                    {packages.length - hiddenPackages.length}
                  </p>
                  <p className="mt-1 text-xs text-mocha">active packages</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="rounded-3xl border border-sand bg-cream p-4 text-left shadow-card transition-transform active:scale-95"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Menu Dishes
                  </span>
                  <p className="mt-2 font-serif text-4xl font-medium text-espresso">
                    {totalDishes}
                  </p>
                  <p className="mt-1 text-xs text-mocha">across {menu.length} categories</p>
                </button>
              </div>

              <div className="rounded-3xl border border-sand bg-cream p-5 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-medium text-espresso">
                    Upcoming Occupied Dates
                  </h2>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setActiveTab('calendar')}
                  >
                    Edit Calendar
                  </Button>
                </div>
                <ul className="divide-y divide-sand/70">
                  {upcomingBooked.map((item) => (
                    <li key={item.date} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="font-semibold text-espresso">{item.date}</span>
                      <span className="truncate pl-3 text-xs text-mocha">{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {activeTab === 'calendar' ? (
            <AdminCalendarManager
              bookedDates={bookedDates}
              initialMonth={availability.initialMonth}
              onMarkOccupied={handleMarkOccupied}
              onReleaseDate={handleReleaseDate}
            />
          ) : null}

          {activeTab === 'inquiries' ? (
            <AdminInquiryInbox
              inquiries={inquiries}
              bookedDates={bookedDates}
              onUpdateStatus={handleUpdateInquiryStatus}
              onLockDate={handleMarkOccupied}
            />
          ) : null}

          {activeTab === 'catalog' ? (
            <AdminCatalogPreview
              hiddenPackageSlugs={hiddenPackages}
              onTogglePackage={handleTogglePackage}
            />
          ) : null}
        </main>

        {/* Mobile App Bottom Tab Navigation */}
        <nav
          aria-label="Admin mobile navigation"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-sand bg-cream/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-12px_rgba(44,34,30,0.14)] backdrop-blur-lg lg:hidden"
        >
          <div className="mx-auto grid h-16 max-w-lg grid-cols-4 items-center px-2">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
                    isActive ? 'text-terracotta' : 'text-mocha'
                  }`}
                >
                  <span
                    className={`relative flex h-7 w-11 items-center justify-center rounded-full ${
                      isActive ? 'bg-terracotta/15' : ''
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 1.75} />
                    {tab.id === 'inquiries' && newInquiryCount > 0 ? (
                      <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-terracotta px-1 text-[9px] font-bold text-cream">
                        {newInquiryCount}
                      </span>
                    ) : null}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
