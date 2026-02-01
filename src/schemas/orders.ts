import { z } from 'zod';
import { channelMergingFields, MerchantSchema, LineItemSchema } from './common.js';

const OrderRedemptionSchema = z.object({
  couponCodes: z.array(z.string()).optional().describe('Coupon codes to redeem with this order'),
  couponsLockReference: z.string().optional().describe('Lock reference from coupon validation'),
  pointsHoldReference: z.string().optional().describe('Hold reference from points hold'),
}).optional();

const OrderCashbackConfigSchema = z.object({
  returnWindow: z.number().optional().describe('Days before cashback becomes available (0-7300)'),
}).optional();

export const TrackOrderSchema = {
  ...channelMergingFields,
  orderId: z.string().describe('Unique order identifier (case-sensitive)'),
  orderDate: z.string().describe('Order timestamp in ISO 8601 format'),
  totalPaid: z.number().describe('Actual amount paid after discounts'),
  totalPrice: z.number().optional().describe('Total cost before discounts'),
  totalDiscount: z.number().optional().describe('Total discount applied'),
  totalShipping: z.number().optional().describe('Shipping cost'),
  totalTax: z.number().optional().describe('Tax amount'),
  lineItems: z.array(LineItemSchema).optional().describe('Order line items'),
  redemption: OrderRedemptionSchema.describe('Points/coupon redemption details'),
  cashbackConfigurations: OrderCashbackConfigSchema.describe('Cashback configuration overrides'),
  extra: z.record(z.unknown()).optional().describe('Additional order data'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  guest: z.boolean().optional().describe('Whether the customer is a guest'),
  channel: z.string().optional().describe('Order channel (mobile, pos, web, callcenter)'),
  cartId: z.string().optional().describe('Shopping cart identifier'),
};

export const GetOrderTransactionsSchema = {
  orderId: z.string().describe('The order ID to retrieve transactions for'),
};

export const GetOrderSummarySchema = {
  orderId: z.string().describe('The order ID to retrieve the summary for'),
};

export const CalculateOrderCashbackSchema = {
  ...channelMergingFields,
  totalPaid: z.number().describe('Actual amount paid'),
  totalPrice: z.number().optional().describe('Total cost before discounts'),
  totalDiscount: z.number().optional().describe('Total discount applied'),
  totalShipping: z.number().optional().describe('Shipping cost'),
  totalTax: z.number().optional().describe('Tax amount'),
  lineItems: z.array(LineItemSchema).optional().describe('Order line items'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
};
