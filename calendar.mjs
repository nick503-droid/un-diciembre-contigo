export const YEAR = 2026;
export const TIME_ZONE = 'America/El_Salvador';
export const DAYS = [19, 20, 21, 22, 23, 24, 25];

export function unlockAt(day) {
  if (!DAYS.includes(day)) throw new RangeError('Día fuera del calendario');
  return new Date(`${YEAR}-12-${day}T00:00:00-06:00`).getTime();
}

export function isUnlocked(day, now = Date.now()) {
  return Number(now) >= unlockAt(day);
}

export function nextLockedDay(now = Date.now()) {
  return DAYS.find(day => !isUnlocked(day, now)) ?? null;
}

export function localPreviewAllowed(hostname) {
  return ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
}

export function remainingTime(target, now = Date.now()) {
  const seconds = Math.max(0, Math.ceil((target - Number(now)) / 1000));
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
}
