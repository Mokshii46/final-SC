// Local storage utility for persisting application data

const STORAGE_KEYS = {
  MEMBERS: 'club_members',
  EVENTS: 'club_events',
  MESSAGES: 'club_messages',
  EVENT_REGISTRATIONS: 'club_event_registrations',
  ANNOUNCEMENTS: 'club_announcements',
  TEMPLATES: 'club_templates',
  BOOKINGS: 'club_bookings',
  MAINTENANCE: 'club_maintenance',
  TRANSACTIONS: 'club_transactions',
  CLUB_SETTINGS: 'club_settings',
  MEMBERSHIP_TIERS: 'club_membership_tiers',
} as const;

export function saveToStorage<T>(key: string, data: T): void {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
}

export function removeFromStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
}

export function clearAllStorage(): void {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}

export { STORAGE_KEYS };
