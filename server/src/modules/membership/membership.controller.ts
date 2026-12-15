import type { MembershipTier } from '@prisma/client';
import type { NextFunction, Response } from 'express';
import { UnauthorizedError } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import type { UpgradeMembershipInput } from './membership.schema.js';

const PLAN_PRICING_CENTS: Record<
  Exclude<MembershipTier, 'FREE'>,
  { monthly: number; annual: number }
> = {
  MEMBER: { monthly: 500, annual: 3500 },
  FRIEND_OF_MEDIUM: { monthly: 1500, annual: 10500 },
};

export async function upgradeMembershipHandler(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (!req.user) throw new UnauthorizedError();

    const { tier, billingCycle } = req.body as UpgradeMembershipInput;

    const user = await prisma.user.update({
      where: { id: req.user.sub },
      data: { membershipTier: tier },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        membershipTier: true,
        isVerified: true,
        updatedAt: true,
      },
    });

    res.status(200).json({
      user,
      subscription: {
        tier,
        billingCycle,
        discountApplied: '30% Welcome Offer',
        amountCents: PLAN_PRICING_CENTS[tier][billingCycle],
        status: 'ACTIVE',
      },
    });
  } catch (error) {
    next(error);
  }
}

