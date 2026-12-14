import { MembershipTier } from '@prisma/client';
import { z } from 'zod';

export const upgradeMembershipSchema = z.object({
  tier: z.enum([MembershipTier.MEMBER, MembershipTier.FRIEND_OF_MEDIUM]),
  billingCycle: z.enum(['monthly', 'annual']).default('annual'),
});

export type UpgradeMembershipInput = z.infer<typeof upgradeMembershipSchema>;

