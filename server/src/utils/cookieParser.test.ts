import { describe, expect, it } from 'vitest';
import { getCookieValue } from './cookieParser.js';

describe('getCookieValue', () => {
  it('returns non-empty string cookie or null', () => {
    expect(getCookieValue({ medium_session: 'jwt-123' }, 'medium_session')).toBe('jwt-123');
    expect(getCookieValue({ medium_session: '' }, 'medium_session')).toBeNull();
    expect(getCookieValue(undefined, 'medium_session')).toBeNull();
  });
});
