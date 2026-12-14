import { MembershipTier } from '@prisma/client';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    user: {
      update: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  user: { update: ReturnType<typeof vi.fn> };
};

describe('Membership API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_demo',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requires authentication on POST /api/membership/upgrade', async () => {
    const res = await request(app).post('/api/membership/upgrade').send({
      tier: MembershipTier.MEMBER,
    });
    expect(res.status).toBe(401);
  });

  it('upgrades user membership tier and applies 30% Welcome Offer pricing', async () => {
    mockedPrisma.user.update.mockResolvedValue({
      id: 'user_demo',
      email: 'demo@medium.local',
      username: 'demoreader',
      name: 'Alex Mercer',
      membershipTier: MembershipTier.FRIEND_OF_MEDIUM,
      isVerified: false,
      updatedAt: new Date().toISOString(),
    });

    const res = await request(app)
      .post('/api/membership/upgrade')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`])
      .send({
        tier: MembershipTier.FRIEND_OF_MEDIUM,
        billingCycle: 'annual',
      });

    expect(res.status).toBe(200);
    expect(res.body.user.membershipTier).toBe(MembershipTier.FRIEND_OF_MEDIUM);
    expect(res.body.subscription.discountApplied).toBe('30% Welcome Offer');
    expect(res.body.subscription.amountCents).toBe(10500);
  });
});

