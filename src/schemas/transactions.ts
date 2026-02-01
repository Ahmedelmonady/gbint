import { z } from 'zod';
import { channelMergingFields, MerchantSchema, LineItemSchema } from './common.js';

export const ListTransactionsSchema = {
  direction: z.string().optional().describe('Transaction direction filter'),
  from: z.string().optional().describe('Start date in ISO 8601 format'),
  to: z.string().optional().describe('End date in ISO 8601 format'),
  transactionId: z.string().optional().describe('Filter by transaction ID'),
  status: z.string().optional().describe('Transaction status filter'),
  startAfter: z.number().optional().describe('Cursor for pagination (default 0)'),
  limit: z.number().optional().describe('Max results to return (default 50)'),
  customerId: z.string().optional().describe('Filter by customer ID'),
  sortDirection: z.string().optional().describe('Sort order: asc or desc (default desc)'),
};

export const GetTransactionsCustomerViewSchema = { ...ListTransactionsSchema };

export const GetTransactionsCountSchema = {
  direction: z.string().optional().describe('Transaction direction filter'),
  from: z.string().optional().describe('Start date in ISO 8601 format'),
  to: z.string().optional().describe('End date in ISO 8601 format'),
  transactionId: z.string().optional().describe('Filter by transaction ID'),
  status: z.string().optional().describe('Transaction status filter'),
  customerId: z.string().optional().describe('Filter by customer ID'),
};

const CashbackConfigSchema = z.object({
  returnWindow: z.number().optional().describe('Days before cashback becomes available (0-7300)'),
}).optional();

export const IssueCashbackSchema = {
  ...channelMergingFields,
  transactionId: z.string().describe('Unique transaction ID'),
  transactionTime: z.string().describe('Transaction timestamp in ISO 8601 format'),
  amount: z.number().describe('Transaction amount for reward calculation'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  configurations: CashbackConfigSchema.describe('Cashback configuration overrides'),
};

export const RedeemPointsSchema = {
  ...channelMergingFields,
  transactionId: z.string().describe('Unique transaction ID for tracking'),
  transactionTime: z.string().describe('Transaction timestamp in ISO 8601 format'),
  amount: z.number().optional().describe('Monetary value to redeem'),
  points: z.number().optional().describe('Number of points to redeem'),
  holdReference: z.string().optional().describe('Hold reference from a previous hold operation'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  hash: z.string().optional().describe('Unique rotating hash for verification'),
  otp: z.string().optional().describe('One-time password for verification'),
  ignoreOTP: z.boolean().optional().describe('Skip OTP verification if true'),
};

export const CreateManualTransactionSchema = {
  ...channelMergingFields,
  transactionId: z.string().describe('Unique transaction ID'),
  transactionTime: z.string().describe('Transaction timestamp in ISO 8601 format'),
  username: z.string().describe('Username of the operator performing the transaction'),
  reason: z.string().describe('Reason for the manual transaction'),
  points: z.number().optional().describe('Points to add/deduct'),
  amount: z.number().optional().describe('Monetary amount equivalent'),
  expiryAfter: z.number().optional().describe('Days until the points expire'),
};

export const HoldPointsSchema = {
  ...channelMergingFields,
  transactionTime: z.string().describe('Transaction timestamp in ISO 8601 format'),
  otp: z.string().optional().describe('One-time password for verification'),
  ignoreOTP: z.boolean().optional().describe('Skip OTP verification if true'),
  amountToHold: z.number().optional().describe('Monetary value to hold'),
  pointsToHold: z.number().optional().describe('Number of points to hold'),
  ruleId: z.number().optional().describe('Redemption rule ID from the dashboard'),
  hash: z.string().optional().describe('Unique rotating hash for verification'),
};

export const GetHoldDetailsSchema = {
  holdReference: z.string().describe('The hold reference to look up'),
};

export const ReverseHoldSchema = {
  holdReference: z.string().describe('The hold reference to reverse'),
};

export const RefundTransactionSchema = {
  ...channelMergingFields,
  refundTransactionId: z.string().describe('Unique refund transaction ID'),
  reverseTransactionId: z.string().describe('Original transaction ID being refunded'),
  transactionTime: z.string().describe('Refund timestamp in ISO 8601 format'),
  refundAmount: z.number().optional().describe('Amount to refund (omit for full refund)'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  lineItems: z.array(LineItemSchema).optional().describe('Line items being refunded'),
};

export const FlexibleRefundSchema = {
  ...channelMergingFields,
  refundTransactionId: z.string().describe('Unique refund transaction ID'),
  reverseTransactionId: z.string().describe('Original transaction ID being refunded'),
  transactionTime: z.string().describe('Refund timestamp in ISO 8601 format'),
  refundCashAmount: z.number().optional().describe('Cash amount to refund'),
  refundPointsAmount: z.number().optional().describe('Points amount to refund'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  lineItems: z.array(LineItemSchema).optional().describe('Line items being refunded'),
};

export const GenerateOtpSchema = {
  ...channelMergingFields,
  amount: z.number().optional().describe('Transaction amount for OTP context'),
  points: z.number().optional().describe('Points amount for OTP context'),
  ruleId: z.number().optional().describe('Redemption rule ID'),
};

export const ActivateTransactionSchema = {
  transactionId: z.string().describe('The transaction ID to activate'),
};
