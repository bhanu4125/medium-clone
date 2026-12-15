import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { healthRouter } from './health.routes.js';

describe('Health details route', () => {
  const app = express();
  app.use('/api/health', healthRouter);

  it('returns uptimeSeconds and rssMb metrics', async () => {
    const res = await request(app).get('/api/health/details');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptimeSeconds).toBe('number');
    expect(typeof res.body.rssMb).toBe('number');
  });
});
