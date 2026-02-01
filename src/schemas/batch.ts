import { z } from 'zod';

export const GetBatchStatusSchema = {
  jobId: z.string().describe('The batch job ID to check status for'),
};

export const StopBatchSchema = {
  jobId: z.string().describe('The batch job ID to stop'),
};

export const BatchBalanceInquirySchema = {
  body: z.array(z.string()).describe('List of customer IDs to query balances for'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};

export const BatchBalanceAdjustmentSchema = {
  body: z.array(z.object({
    customerId: z.string().describe('Customer ID'),
    points: z.number().describe('Points to adjust (positive to add, negative to deduct)'),
    email: z.string().optional().describe('Customer email for channel merging'),
    mobile: z.string().optional().describe('Customer mobile for channel merging'),
  })).describe('List of balance adjustments (max 1000)'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};

export const BatchEventsSchema = {
  body: z.array(z.object({
    customerId: z.string().describe('Customer ID'),
    email: z.string().optional().describe('Customer email for channel merging'),
    mobile: z.string().optional().describe('Customer mobile for channel merging'),
    events: z.record(z.record(z.unknown())).describe('Map of event names to metadata'),
  })).describe('List of event payloads (max 1000)'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};

export const BatchCashbackSchema = {
  body: z.array(z.object({
    customerId: z.string().describe('Customer ID'),
    email: z.string().optional().describe('Customer email for channel merging'),
    mobile: z.string().optional().describe('Customer mobile for channel merging'),
    transactionId: z.string().describe('Unique transaction ID'),
    transactionTime: z.string().describe('Transaction timestamp in ISO 8601 format'),
    amount: z.number().describe('Transaction amount for reward calculation'),
  })).describe('List of cashback transactions (max 1000)'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};

export const BatchRedeemSchema = {
  body: z.array(z.object({
    customerId: z.string().describe('Customer ID'),
    email: z.string().optional().describe('Customer email for channel merging'),
    mobile: z.string().optional().describe('Customer mobile for channel merging'),
    transactionId: z.string().describe('Unique transaction ID'),
    transactionTime: z.string().describe('Transaction timestamp in ISO 8601 format'),
    amount: z.number().optional().describe('Monetary value to redeem'),
    points: z.number().optional().describe('Number of points to redeem'),
    holdReference: z.string().optional().describe('Hold reference from points hold'),
  })).describe('List of redemption transactions (max 1000)'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};

export const BatchCustomersSchema = {
  body: z.array(z.object({
    customerId: z.string().describe('Unique customer identifier'),
    email: z.string().optional().describe('Customer email'),
    mobile: z.string().optional().describe('Customer mobile'),
    customerAttributes: z.record(z.unknown()).optional().describe('Customer attributes to set'),
    referrerCode: z.string().optional().describe('Referral code'),
    guest: z.boolean().optional().describe('Whether customer is a guest'),
  })).describe('List of customer profiles to create/update (max 1000)'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};

export const BatchOrdersSchema = {
  body: z.array(z.object({
    customerId: z.string().describe('Customer ID'),
    orderId: z.string().describe('Unique order ID'),
    orderDate: z.string().describe('Order timestamp in ISO 8601 format'),
    totalPaid: z.number().describe('Amount paid after discounts'),
    totalPrice: z.number().optional().describe('Total before discounts'),
    totalDiscount: z.number().optional().describe('Total discount'),
    totalShipping: z.number().optional().describe('Shipping cost'),
    totalTax: z.number().optional().describe('Tax amount'),
    lineItems: z.array(z.record(z.unknown())).optional().describe('Order line items'),
    extra: z.record(z.unknown()).optional().describe('Additional order data'),
  })).describe('List of orders to track (max 1000)'),
  parameters: z.record(z.string()).optional().describe('Optional batch parameters'),
};
