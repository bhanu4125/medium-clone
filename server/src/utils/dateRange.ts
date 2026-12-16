export function getUtcDayStart(daysAgo = 0): Date {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d;
}

export function toIsoDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}
