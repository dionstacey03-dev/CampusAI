export function readStoredArray(storage, key) {
  try {
    const value = JSON.parse(storage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function writeStoredArray(storage, key, value) {
  if (!Array.isArray(value)) throw new TypeError("Stored value must be an array");
  storage.setItem(key, JSON.stringify(value));
}

export function getLocalDateString(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function daysUntil(dateString, today = getLocalDateString()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString || "")) return null;
  const target = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target - new Date(`${today}T00:00:00`)) / 86400000);
}
