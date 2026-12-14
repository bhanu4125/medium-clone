import { describe, expect, it } from 'vitest';
import { apiRateLimiter, authRateLimiter } from './rateLimiter.js';

describe('rateLimiter middleware', () => {
  it('exports configured Express middleware functions for API and auth routes', () => {
    expect(typeof apiRateLimiter).toBe('function');
    expect(typeof authRateLimiter).toBe('function');
  });
});

