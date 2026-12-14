import { describe, expect, it } from 'vitest';
import { loadEnv } from './env.js';

describe('loadEnv', () => {
  it('applies sensible defaults when optional env vars are omitted', () => {
    const config = loadEnv({});
    expect(config.NODE_ENV).toBe('development');
    expect(config.PORT).toBe(4000);
    expect(config.COOKIE_NAME).toBe('medium_session');
    expect(config.JWT_EXPIRES_IN).toBe('7d');
  });

  it('parses valid explicit environment variables', () => {
    const config = loadEnv({
      NODE_ENV: 'production',
      PORT: '8080',
      DATABASE_URL: 'postgresql://user:pass@db:5432/app',
      CLIENT_URL: 'https://medium.example.com',
      JWT_SECRET: 'super-secure-production-secret-key',
      JWT_EXPIRES_IN: '14d',
      COOKIE_NAME: 'custom_session',
    });

    expect(config.NODE_ENV).toBe('production');
    expect(config.PORT).toBe(8080);
    expect(config.CLIENT_URL).toBe('https://medium.example.com');
    expect(config.COOKIE_NAME).toBe('custom_session');
  });

  it('throws on invalid PORT or short JWT_SECRET', () => {
    expect(() => loadEnv({ PORT: 'not-a-number' })).toThrow(
      'Invalid environment configuration',
    );
    expect(() => loadEnv({ JWT_SECRET: 'short' })).toThrow(
      'Invalid environment configuration',
    );
  });
});

