import { z } from 'zod';
import { channelMergingFields, MerchantSchema, LineItemSchema } from './common.js';

export const CreatePredefinedCouponSchema = {
  ...channelMergingFields,
  ruleId: z.number().describe('Redemption rule ID from the Gameball dashboard'),
  value: z.number().optional().describe('Coupon value override'),
};

export const ValidateSingleCouponSchema = {
  coupon: z.string().describe('The coupon code to validate'),
  ...channelMergingFields,
  lock: z.boolean().optional().describe('Whether to lock the coupon for exclusive use'),
  lockReference: z.string().optional().describe('Existing lock reference to update'),
  lockDuration: z.number().optional().describe('Minutes to lock the coupon'),
  merchantId: z.string().optional().describe('Merchant ID for validation'),
  merchantsIds: z.array(z.string()).optional().describe('Multiple merchant IDs for validation'),
  collectionId: z.string().optional().describe('Collection ID for validation'),
  collectionsIds: z.array(z.string()).optional().describe('Multiple collection IDs for validation'),
  totalPurchaseAmount: z.number().optional().describe('Total purchase value for min order validation'),
};

export const ValidateCouponsSchema = {
  ...channelMergingFields,
  coupons: z.array(z.string()).optional().describe('List of coupon codes to validate'),
  lock: z.boolean().optional().describe('Whether to lock the coupons for exclusive use'),
  lockReference: z.string().optional().describe('Existing lock reference to update'),
  lockDuration: z.number().optional().describe('Minutes to lock the coupons'),
  merchantId: z.string().optional().describe('Merchant ID for validation'),
  merchantsIds: z.array(z.string()).optional().describe('Multiple merchant IDs for validation'),
  collectionId: z.string().optional().describe('Collection ID for validation'),
  collectionsIds: z.array(z.string()).optional().describe('Multiple collection IDs for validation'),
  totalPurchaseAmount: z.number().optional().describe('Total purchase value for min order validation'),
};

export const GetCouponLockSchema = {
  lockReference: z.string().describe('The lock reference to look up'),
};

export const BurnCouponSchema = {
  ...channelMergingFields,
  coupons: z.array(z.string()).optional().describe('Coupon codes to mark as used'),
  lockReference: z.string().optional().describe('Lock reference from validation step'),
};

export const ReleaseCouponSchema = {
  lockReference: z.string().describe('The lock reference to release'),
};

export const ApplyAutomaticCouponSchema = {
  customerId: z.string().optional().describe('Customer ID'),
  email: z.string().optional().describe("Customer's email for channel merging"),
  mobile: z.string().optional().describe("Customer's mobile for channel merging"),
  cartId: z.string().optional().describe('Shopping cart identifier'),
  sessionId: z.string().optional().describe('Session identifier'),
  totalPrice: z.number().optional().describe('Total cart price'),
  totalShipping: z.number().optional().describe('Shipping cost'),
  lineItems: z.array(LineItemSchema).optional().describe('Cart line items'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
};
