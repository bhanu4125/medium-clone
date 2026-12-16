import { describe, expect, it } from 'vitest';
import { listNotificationsQuerySchema } from './notifications.schema.js';

describe('notifications schemas', () => {
  it('parses limit and unreadOnly defaults', () => {
    expect(listNotificationsQuerySchema.parse({})).toEqual({
      limit: 25,
      unreadOnly: false,
    });
  });
});
