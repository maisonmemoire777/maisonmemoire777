const LONG_DATE = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const SHORT_DATE = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

function toDate(value) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "2 October 2026" — used on the letter sheet and the envelope front. */
export function formatLongDate(value) {
  const date = toDate(value);
  if (date) return LONG_DATE.format(date);
  if (typeof value === 'string' && value.trim()) return value.trim();
  return '';
}

/** "02 Oct 2026" — used for search matching and compact envelopes. */
export function formatShortDate(value) {
  const date = toDate(value);
  return date ? SHORT_DATE.format(date) : '';
}

/** Value accepted by <input type="date">. */
export function toDateInputValue(value) {
  const date = toDate(value) || toDate(new Date());
  if (!date) return '';
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function letterTimestamp(letter) {
  const date = toDate(letter?.letterDate) || toDate(letter?.date) || toDate(letter?.createdAt);
  return date ? date.getTime() : 0;
}
