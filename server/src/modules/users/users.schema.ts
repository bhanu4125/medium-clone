import { z } from 'zod';

export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Display name must be at least 2 characters')
      .max(60, 'Display name cannot exceed 60 characters')
      .optional(),
    bio: z
      .string()
      .trim()
      .max(280, 'Bio cannot exceed 280 characters')
      .nullable()
      .optional(),
    avatarUrl: z
      .string()
      .trim()
      .url('Avatar URL must be a valid URL')
      .nullable()
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one profile field must be provided',
  });

export const followParamsSchema = z.object({
  id: z.string().trim().min(1, 'Target user ID is required'),
});

export const usernameParamsSchema = z.object({
  username: z.string().trim().min(1, 'Username is required').toLowerCase(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type FollowParamsInput = z.infer<typeof followParamsSchema>;
export type UsernameParamsInput = z.infer<typeof usernameParamsSchema>;

