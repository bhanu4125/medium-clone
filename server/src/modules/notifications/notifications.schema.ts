import { z } from 'zod';

export const listNotificationsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(25),
  unreadOnly: z.coerce.boolean().default(false),
});

export type ListNotificationsQueryInput = z.infer<typeof listNotificationsQuerySchema>;
