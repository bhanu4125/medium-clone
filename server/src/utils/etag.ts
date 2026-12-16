import crypto from 'node:crypto';

export function computeWeakEtag(payload: string): string {
  const hash = crypto.createHash('sha256').update(payload).digest('hex').slice(0, 16);
  return `W/"${hash}"`;
}
