import { MembershipTier } from '@prisma/client';
import { describe, expect, it } from 'vitest';
import { upgradeMembershipSchema } from './membership.schema.js';

describe('membership schemas', () => {
  it('validates MEMBER and FRIEND_OF_MEDIUM tiers with billingCycle', () => {
    const parsed = upgradeMembershipSchema.parse({
      tier: MembershipTier.FRIEND_OF_MEDIUM,
    });
    expect(parsed).toEqual({
      tier: MembershipTier.FRIEND_OF_MEDIUM,
      billingCycle: 'annual',
    });
  });

  it('rejects FREE tier or invalid billingCycle', () => {
    expect(upgradeMembershipSchema.safeParse({ tier: MembershipTier.FREE }).success).toBe(false);
    expect(
      upgradeMembershipSchema.safeParse({
        tier: MembershipTier.MEMBER,
        billingCycle: 'weekly',
      }).success,
    ).toBe(false);
  });
});

