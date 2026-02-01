import { z } from 'zod';

export const ValidateReferralCodeSchema = {
  referrerCode: z.string().describe('The referral code to validate'),
  forCustomerId: z.string().describe('The customer ID who will use the referral code'),
};
