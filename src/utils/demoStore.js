const STORAGE_KEYS = {
  bookedDates: 'eyhan_demo_booked_dates_v1',
  inquiries: 'eyhan_demo_inquiries_v1',
  hiddenPackages: 'eyhan_demo_hidden_packages_v1',
};

export function loadDemoState(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS[key]);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveDemoState(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode write errors
  }
}

export function clearAllDemoState() {
  if (typeof window === 'undefined') return;
  try {
    Object.values(STORAGE_KEYS).forEach((storageKey) => {
      window.localStorage.removeItem(storageKey);
    });
  } catch {
    // Ignore storage errors
  }
}
