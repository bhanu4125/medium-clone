import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { signAccessToken } from '../../utils/jwt.js';

vi.mock('../../lib/prisma.js', () => ({
  prisma: {
    notification: {
      findMany: vi.fn(),
      updateMany: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  notification: {
    findMany: ReturnType<typeof vi.fn>;
    updateMany: ReturnType<typeof vi.fn>;
  };
};

describe('Notifications API routes', () => {
  const app = createApp();
  const token = signAccessToken({
    sub: 'user_1',
    email: 'demo@medium.local',
    username: 'demoreader',
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/notifications returns user notifications', async () => {
    mockedPrisma.notification.findMany.mockResolvedValue([
      { id: 'n1', message: 'Welcome to Medium!', isRead: false },
    ]);

    const res = await request(app)
      .get('/api/notifications')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body.notifications).toHaveLength(1);
  });

  it('PATCH /api/notifications/read-all marks unread notifications as read', async () => {
    mockedPrisma.notification.updateMany.mockResolvedValue({ count: 3 });

    const res = await request(app)
      .patch('/api/notifications/read-all')
      .set('Cookie', [`${env.COOKIE_NAME}=${token}`]);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ markedRead: 3 });
  });
});
