import { describe, expect, it } from 'vitest';
import { buildCorsOptions } from './corsConfig.js';

describe('buildCorsOptions', () => {
  it('enables credentials and configures allowed origin', () => {
    const opts = buildCorsOptions('http://localhost:3000');
    expect(opts.origin).toBe('http://localhost:3000');
    expect(opts.credentials).toBe(true);
  });
});
