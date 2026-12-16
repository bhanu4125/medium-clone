export function normalizeHandle(raw: string): string {
  return raw.trim().replace(/^@+/, '').toLowerCase();
}

export function collapseWhitespace(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}
