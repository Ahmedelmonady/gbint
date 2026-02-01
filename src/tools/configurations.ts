import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import {
  GetCashbackConfigSchema,
  GetRewardCampaignsConfigSchema,
  GetRedemptionConfigSchema,
  GetCouponOptionsConfigSchema,
  UpdateCouponConfigSchema,
} from '../schemas/configurations.js';

/// <summary> Registers configuration-related tools </summary>
export function registerConfigurationTools(server: McpServer, client: GameballClient): void {
  server.registerTool('get-cashback-config', {
    title: 'Get Cashback Configuration',
    description: 'Retrieve cashback program configuration, optionally personalized for a customer.',
    inputSchema: GetCashbackConfigSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/cashback',
      queryParams: input,
    })}],
  }));

  server.registerTool('get-tiers-config', {
    title: 'Get VIP Tiers Configuration',
    description: 'Retrieve VIP tier configuration including tier names, thresholds, and benefits.',
    inputSchema: {},
  }, async () => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/tiers',
    })}],
  }));

  server.registerTool('get-reward-campaigns-config', {
    title: 'Get Reward Campaigns Configuration',
    description: 'Retrieve reward campaign configurations, optionally filtered by customer, product, or collection.',
    inputSchema: GetRewardCampaignsConfigSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/reward-campaigns',
      queryParams: input,
    })}],
  }));

  server.registerTool('get-redemption-config', {
    title: 'Get Redemption Configuration',
    description: 'Retrieve point redemption configuration, optionally filtered by customer or merchants.',
    inputSchema: GetRedemptionConfigSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/redemption',
      queryParams: input,
    })}],
  }));

  server.registerTool('get-coupon-options-config', {
    title: 'Get Coupon Options Configuration',
    description: 'Retrieve available coupon options, optionally filtered by customer, type, or merchants.',
    inputSchema: GetCouponOptionsConfigSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/coupon-options',
      queryParams: input,
    })}],
  }));

  server.registerTool('get-widget-config', {
    title: 'Get Widget Configuration',
    description: 'Retrieve Gameball widget/bot settings configuration.',
    inputSchema: {},
  }, async () => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/widget',
    })}],
  }));

  server.registerTool('get-referral-config', {
    title: 'Get Referral Configuration',
    description: 'Retrieve referral program configuration.',
    inputSchema: {},
  }, async () => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/referrals',
    })}],
  }));

  server.registerTool('get-coupon-config', {
    title: 'Get Coupon Configuration',
    description: 'Retrieve coupon webhook configuration. Requires SecretKey.',
    inputSchema: {},
  }, async () => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/coupon',
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('update-coupon-config', {
    title: 'Update Coupon Configuration',
    description: 'Update coupon webhook configuration including URL, method, payload, and platform options. Requires SecretKey.',
    inputSchema: UpdateCouponConfigSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'PUT',
      path: '/api/v4.0/integrations/configurations/coupon',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-tags-config', {
    title: 'Get Tags Configuration',
    description: 'Retrieve all configured customer tags. Requires SecretKey.',
    inputSchema: {},
  }, async () => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/configurations/tags',
      requiresSecretKey: true,
    })}],
  }));
}
