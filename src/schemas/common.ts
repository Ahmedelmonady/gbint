import { z } from 'zod';

export const MerchantSchema = z.object({
  uniqueId: z.string().optional().describe('Unique merchant identifier'),
  name: z.string().optional().describe('Merchant name'),
  branch: z.object({
    uniqueId: z.string().describe('Unique branch identifier'),
    name: z.string().optional().describe('Branch name'),
  }).optional().describe('Branch details'),
}).optional().describe('Merchant and branch details');

export const LineItemSchema = z.object({
  productId: z.string().optional().describe('Product identifier'),
  quantity: z.number().optional().describe('Quantity purchased'),
  price: z.number().optional().describe('Price per unit'),
  sku: z.string().optional().describe('Stock keeping unit'),
  tags: z.array(z.string()).optional().describe('Product tags'),
  category: z.array(z.string()).optional().describe('Product categories'),
  weight: z.number().optional().describe('Product weight'),
  vendor: z.string().optional().describe('Product vendor'),
  collection: z.array(z.string()).optional().describe('Product collections'),
  title: z.string().optional().describe('Product title'),
  taxes: z.number().optional().describe('Tax amount'),
  discount: z.number().optional().describe('Discount amount'),
  extra: z.record(z.union([z.string(), z.number()])).optional().describe('Additional product data'),
});

/// <summary> Common fields for channel merging (customerId + email + mobile) </summary>
export const channelMergingFields = {
  customerId: z.string().describe('Unique identifier for the customer'),
  email: z.string().optional().describe("Customer's email address for email-based channel merging"),
  mobile: z.string().optional().describe("Customer's mobile number for mobile-based channel merging"),
};
