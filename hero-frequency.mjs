export const PLAY_LIMIT = 4;
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
export const PLAY_KEY = 'morevi-hero-plays-v1';

export function recentPlays(raw, now) {
  try {
    const values = JSON.parse(raw || '[]');
    return Array.isArray(values) ? values.filter(value => Number.isFinite(value) && value <= now && value > now - WEEK_MS) : [];
  } catch { return []; }
}

export function canPlay(storage, now = Date.now()) {
  if (!storage) return false;
  try { return recentPlays(storage.getItem(PLAY_KEY), now).length < PLAY_LIMIT; }
  catch { return false; }
}

export function recordPlay(storage, now = Date.now()) {
  if (!storage) return false;
  try {
    const plays = recentPlays(storage.getItem(PLAY_KEY), now);
    if (plays.length >= PLAY_LIMIT) return false;
    storage.setItem(PLAY_KEY, JSON.stringify([...plays, now]));
    return true;
  } catch { return false; }
}
