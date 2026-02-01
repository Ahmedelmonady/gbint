import { z } from 'zod';
import { channelMergingFields, MerchantSchema } from './common.js';

const UTMSchema = z.object({
  campaign: z.string().optional().describe('UTM campaign'),
  source: z.string().optional().describe('UTM source'),
  medium: z.string().optional().describe('UTM medium'),
  content: z.string().optional().describe('UTM content'),
  term: z.string().optional().describe('UTM term'),
});

const DeviceSchema = z.object({
  userAgent: z.string().optional().describe('User agent string'),
  os: z.string().optional().describe('Operating system'),
  device: z.string().optional().describe('Device type'),
  browser: z.string().optional().describe('Browser name'),
});

const PaymentMethodSchema = z.object({
  method: z.string().optional().describe('Payment method name'),
});

const CustomerAttributesSchema = z.object({
  displayName: z.string().optional().describe('Display name (max 100 chars)'),
  firstName: z.string().optional().describe('First name (max 50 chars)'),
  lastName: z.string().optional().describe('Last name (max 50 chars)'),
  email: z.string().optional().describe('Email address (max 50 chars)'),
  mobile: z.string().optional().describe('Mobile number'),
  gender: z.string().optional().describe('Gender'),
  community: z.string().optional().describe('Community (max 50 chars)'),
  dateOfBirth: z.string().optional().describe('Date of birth in ISO 8601 format'),
  joinDate: z.string().optional().describe('Join date in ISO 8601 format'),
  country: z.string().optional().describe('Country'),
  city: z.string().optional().describe('City'),
  zip: z.string().optional().describe('ZIP/postal code'),
  preferredLanguage: z.string().optional().describe('Preferred language code'),
  hasEmailMarketingConsent: z.boolean().optional().describe('Email marketing consent'),
  utms: z.array(UTMSchema).optional().describe('UTM tracking data'),
  devices: z.array(DeviceSchema).optional().describe('Customer devices'),
  paymentMethods: z.array(PaymentMethodSchema).optional().describe('Payment methods'),
  totalSpent: z.number().optional().describe('Total amount spent'),
  lastOrderDate: z.string().optional().describe('Last order date in ISO 8601 format'),
  totalOrders: z.number().optional().describe('Total number of orders'),
  avgOrderAmount: z.number().optional().describe('Average order amount'),
  channel: z.string().optional().describe('Customer channel'),
  merchant: MerchantSchema.describe('Merchant and branch details'),
  custom: z.record(z.unknown()).optional().describe('Custom key-value attributes'),
}).optional();

export const CreateCustomerSchema = {
  ...channelMergingFields,
  deviceToken: z.string().optional().describe('Device token for push notifications'),
  pushServiceProvider: z.string().optional().describe('Push service provider'),
  osType: z.string().optional().describe('Operating system type'),
  customerAttributes: CustomerAttributesSchema.describe('Customer profile attributes'),
  referrerCode: z.string().optional().describe('Referral code of the referring customer'),
  guest: z.boolean().optional().describe('Whether the customer is a guest'),
};

export const CustomerIdSchema = {
  customerId: z.string().describe('The customer ID'),
};

export const GetCustomerReferralsSchema = {
  customerId: z.string().describe('The customer ID'),
  startAfter: z.number().optional().describe('Cursor for pagination (default 0)'),
  limit: z.number().optional().describe('Max results to return (default 50)'),
};

export const TagsSchema = {
  customerId: z.string().describe('The customer ID'),
  tags: z.string().describe('Comma-separated list of tag names'),
};

export const GetCustomerActivitiesSchema = {
  customerId: z.string().describe('The customer ID'),
  startAfter: z.number().optional().describe('Cursor for pagination (default 0)'),
  limit: z.number().optional().describe('Max results to return (default 50)'),
  activityTypes: z.string().optional().describe('Filter by activity types'),
  from: z.string().optional().describe('Start date in ISO 8601 format'),
  to: z.string().optional().describe('End date in ISO 8601 format'),
};

export const GetCustomerActivitiesCountSchema = {
  customerId: z.string().describe('The customer ID'),
  activityTypes: z.string().optional().describe('Filter by activity types'),
  from: z.string().optional().describe('Start date in ISO 8601 format'),
  to: z.string().optional().describe('End date in ISO 8601 format'),
};

export const GetCustomerNotificationsSchema = {
  customerId: z.string().describe('The customer ID'),
  isRead: z.boolean().optional().describe('Filter by read status'),
  lang: z.string().optional().describe('Language code for notifications'),
  startAfter: z.number().optional().describe('Cursor for pagination (default 0)'),
  limit: z.number().optional().describe('Max results to return (default 50)'),
};

export const GetCustomerNotificationsCountSchema = {
  customerId: z.string().describe('The customer ID'),
  isRead: z.boolean().optional().describe('Filter by read status'),
  lang: z.string().optional().describe('Language code for notifications'),
};

export const MarkNotificationsReadSchema = {
  customerId: z.string().describe('The customer ID'),
  notificationsIds: z.array(z.number()).describe('List of notification IDs to mark as read'),
};

export const GetCustomerAutomationSchema = {
  customerId: z.string().describe('The customer ID'),
  campaignType: z.string().optional().describe('Filter by campaign type'),
};
