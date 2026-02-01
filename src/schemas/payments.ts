import { z } from 'zod';
import { channelMergingFields, MerchantSchema, LineItemSchema } from './common.js';

const PaymentServiceSchema = z.object({
  serviceId: z.string().optional().describe('Service identifier'),
  serviceName: z.string().optional().describe('Service name'),
  serviceProvider: z.string().optional().describe('Service provider'),
  amount: z.number().optional().describe('Service amount'),
  tax: z.number().optional().describe('Tax amount'),
  discount: z.number().optional().describe('Discount amount'),
  category: z.array(z.string()).optional().describe('Service categories'),
  tags: z.array(z.string()).optional().describe('Service tags'),
  extra: z.record(z.unknown()).optional().describe('Additional service data'),
});

const RedemptionSchema = z.object({
  couponCodes: z.array(z.string()).optional().describe('Coupon codes to redeem'),
  couponsLockReference: z.string().optional().describe('Lock reference from coupon validation'),
  pointsHoldReference: z.string().optional().describe('Hold reference from points hold'),
}).optional();

const CashbackConfigurationsSchema = z.object({
  returnWindow: z.number().optional().describe('Days before cashback becomes available (0-7300)'),
}).optional();

export const HandlePaymentSchema = {
  ...channelMergingFields,
  paymentId: z.string().describe('Unique payment identifier'),
  paymentDate: z.string().describe('Payment timestamp in ISO 8601 format'),
  totalAmount: z.number().describe('Total payment amount before discounts'),
  totalPaid: z.number().describe('Actual amount paid after discounts'),
  totalDiscount: z.number().optional().describe('Total discount applied'),
  totalProcessingFees: z.number().optional().describe('Processing fees'),
  totalTax: z.number().optional().describe('Tax amount'),
  paymentDetails: z.array(PaymentServiceSchema).optional().describe('Service-level payment details'),
  redemption: RedemptionSchema.describe('Points/coupon redemption details'),
  cashbackConfigurations: CashbackConfigurationsSchema.describe('Cashback configuration overrides'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  channel: z.string().optional().describe('Payment channel (mobile, pos, web, callcenter)'),
  guest: z.boolean().optional().describe('Whether the customer is a guest'),
  extra: z.record(z.unknown()).optional().describe('Additional payment data'),
};
