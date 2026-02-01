import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import {
  CreatePredefinedCouponSchema,
  ValidateSingleCouponSchema,
  ValidateCouponsSchema,
  GetCouponLockSchema,
  BurnCouponSchema,
  ReleaseCouponSchema,
  ApplyAutomaticCouponSchema,
} from '../schemas/coupons.js';

/// <summary> Registers coupon-related tools </summary>
export function registerCouponTools(server: McpServer, client: GameballClient): void {
  server.registerTool('create-predefined-coupon', {
    title: 'Create Predefined Coupon',
    description: 'Generate a coupon for a customer based on a predefined redemption rule. Requires SecretKey.',
    inputSchema: CreatePredefinedCouponSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/coupons/predefined',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('validate-single-coupon', {
    title: 'Validate Single Coupon',
    description: 'Validate a single coupon code and optionally lock it for exclusive use.',
    inputSchema: ValidateSingleCouponSchema,
  }, async ({ coupon, ...body }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/coupons/{coupon}/validate',
      pathParams: { coupon },
      body,
    })}],
  }));

  server.registerTool('validate-coupons', {
    title: 'Validate Coupons',
    description: 'Validate multiple coupon codes simultaneously and optionally lock them.',
    inputSchema: ValidateCouponsSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/coupons/validate',
      body: input,
    })}],
  }));

  server.registerTool('get-coupon-lock', {
    title: 'Get Coupon Lock Details',
    description: 'Retrieve details of a coupon lock including status and expiration. Requires SecretKey.',
    inputSchema: GetCouponLockSchema,
  }, async ({ lockReference }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/coupons/locks/{lockReference}',
      pathParams: { lockReference },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('burn-coupon', {
    title: 'Burn Coupon',
    description: 'Mark coupons as used/consumed. Provide either coupon codes or a lock reference. Requires SecretKey.',
    inputSchema: BurnCouponSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/coupons/burn',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('release-coupon', {
    title: 'Release Coupon Hold',
    description: 'Release a previously locked coupon to make it available again. Requires SecretKey.',
    inputSchema: ReleaseCouponSchema,
  }, async ({ lockReference }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'DELETE',
      path: '/api/v4.0/integrations/coupons/{lockReference}',
      pathParams: { lockReference },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('apply-automatic-coupon', {
    title: 'Apply Automatic Coupon',
    description: 'Apply predefined automatic coupons/promotions based on cart contents and customer eligibility.',
    inputSchema: ApplyAutomaticCouponSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/coupons/automatic',
      body: input,
    })}],
  }));
}
