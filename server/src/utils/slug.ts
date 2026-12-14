import crypto from 'node:crypto';

export function generateArticleSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 72)
    .replace(/^-|-$/g, '');

  const suffix = crypto.randomBytes(4).toString('hex');
  return base ? `${base}-${suffix}` : `story-${suffix}`;
}

