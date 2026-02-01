import { z } from 'zod';

export const GetCashbackConfigSchema = {
  customerId: z.string().optional().describe('Customer ID for personalized config'),
};

export const GetRewardCampaignsConfigSchema = {
  customerId: z.string().optional().describe('Customer ID for personalized config'),
  productSku: z.string().optional().describe('Product SKU to filter campaigns'),
  collectionId: z.string().optional().describe('Collection ID to filter campaigns'),
};

export const GetRedemptionConfigSchema = {
  customerId: z.string().optional().describe('Customer ID for personalized config'),
  merchantExternalIds: z.array(z.string()).optional().describe('Merchant IDs to filter config'),
};

export const GetCouponOptionsConfigSchema = {
  customerId: z.string().optional().describe('Customer ID for personalized options'),
  type: z.string().optional().describe('Coupon type filter'),
  merchantExternalIds: z.array(z.string()).optional().describe('Merchant IDs to filter options'),
};

const RequestParameterSchema = z.object({
  key: z.string().describe('Parameter key'),
  value: z.string().describe('Parameter value'),
});

const CouponPlatformOptionSchema = z.object({
  displayName: z.string().describe('Platform display name'),
  value: z.string().describe('Platform value'),
});

export const UpdateCouponConfigSchema = {
  url: z.string().optional().describe('Coupon creation webhook URL'),
  method: z.string().optional().describe('HTTP method for the webhook'),
  queryParams: z.array(RequestParameterSchema).optional().describe('Query parameters for the webhook'),
  headers: z.array(RequestParameterSchema).optional().describe('Headers for the webhook'),
  payload: z.string().describe('Payload template for the webhook'),
  couponMapping: z.record(z.string()).optional().describe('Mapping of coupon fields'),
  enableFreeProduct: z.boolean().optional().describe('Enable free product coupons'),
  enableFixedRate: z.boolean().optional().describe('Enable fixed rate coupons'),
  enableFreeShipping: z.boolean().optional().describe('Enable free shipping coupons'),
  enablePercentage: z.boolean().optional().describe('Enable percentage discount coupons'),
  platforms: z.array(CouponPlatformOptionSchema).optional().describe('Supported coupon platforms'),
};
