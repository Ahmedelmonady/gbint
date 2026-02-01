import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import {
  CreateCustomerSchema,
  CustomerIdSchema,
  GetCustomerReferralsSchema,
  TagsSchema,
  GetCustomerActivitiesSchema,
  GetCustomerActivitiesCountSchema,
  GetCustomerNotificationsSchema,
  GetCustomerNotificationsCountSchema,
  MarkNotificationsReadSchema,
  GetCustomerAutomationSchema,
} from '../schemas/customers.js';

/// <summary> Registers customer-related tools </summary>
export function registerCustomerTools(server: McpServer, client: GameballClient): void {
  server.registerTool('create-customer', {
    title: 'Create Customer',
    description: 'Create or update a customer profile with attributes, referral code, and device info.',
    inputSchema: CreateCustomerSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/customers',
      body: input,
    })}],
  }));

  server.registerTool('get-customer', {
    title: 'Get Customer',
    description: 'Get basic customer information (non-PII) by customer ID.',
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}',
      pathParams: { customerId },
    })}],
  }));

  server.registerTool('get-customer-details', {
    title: 'Get Customer Details',
    description: 'Get full customer details including PII. Requires SecretKey.',
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/details',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('delete-customer', {
    title: 'Delete Customer',
    description: 'Delete a customer profile (POST variant). Requires SecretKey.',
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/customers/{customerId}/delete',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('delete-customer-by-id', {
    title: 'Delete Customer by ID',
    description: 'Delete a customer profile (DELETE variant). Requires SecretKey.',
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'DELETE',
      path: '/api/v4.0/integrations/customers/{customerId}',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-balance', {
    title: 'Get Customer Balance',
    description: "Get a customer's points balance including redeemable, pending, and expiring points. Requires SecretKey.",
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/balance',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-referrals', {
    title: 'Get Customer Referrals',
    description: 'Get the list of customers referred by this customer. Requires SecretKey.',
    inputSchema: GetCustomerReferralsSchema,
  }, async ({ customerId, ...query }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/referrals',
      pathParams: { customerId },
      queryParams: query,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-referrals-count', {
    title: 'Get Customer Referrals Count',
    description: 'Get the count of customers referred by this customer. Requires SecretKey.',
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/referrals/count',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('attach-customer-tags', {
    title: 'Attach Customer Tags',
    description: 'Add tags to a customer profile for categorization. Requires SecretKey.',
    inputSchema: TagsSchema,
  }, async ({ customerId, tags }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/customers/{customerId}/tags',
      pathParams: { customerId },
      body: { tags },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('detach-customer-tags', {
    title: 'Detach Customer Tags',
    description: 'Remove tags from a customer profile. Requires SecretKey.',
    inputSchema: TagsSchema,
  }, async ({ customerId, tags }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'DELETE',
      path: '/api/v4.0/integrations/customers/{customerId}/tags',
      pathParams: { customerId },
      body: { tags },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-tier-progress', {
    title: 'Get Customer Tier Progress',
    description: "Get a customer's VIP tier progress and level details. Requires SecretKey.",
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/tier-progress',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-campaigns-progress', {
    title: 'Get Customer Campaigns Progress',
    description: "Get a customer's progress across reward campaigns. Requires SecretKey.",
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/reward-campaigns-progress',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-activities', {
    title: 'Get Customer Activities',
    description: "Get a customer's activity logs with optional date and type filters. Requires SecretKey.",
    inputSchema: GetCustomerActivitiesSchema,
  }, async ({ customerId, ...query }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/activities',
      pathParams: { customerId },
      queryParams: query,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-activities-count', {
    title: 'Get Customer Activities Count',
    description: "Get the count of a customer's activity logs. Requires SecretKey.",
    inputSchema: GetCustomerActivitiesCountSchema,
  }, async ({ customerId, ...query }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/activities/count',
      pathParams: { customerId },
      queryParams: query,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-hash', {
    title: 'Get Customer Hash',
    description: 'Get a unique rotating hash for secure customer verification. Requires SecretKey.',
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/hash',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-notifications', {
    title: 'Get Customer Notifications',
    description: "Get a customer's notifications with optional read status and language filters.",
    inputSchema: GetCustomerNotificationsSchema,
  }, async ({ customerId, ...query }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/notifications',
      pathParams: { customerId },
      queryParams: query,
    })}],
  }));

  server.registerTool('get-customer-notifications-count', {
    title: 'Get Customer Notifications Count',
    description: "Get the count of a customer's notifications.",
    inputSchema: GetCustomerNotificationsCountSchema,
  }, async ({ customerId, ...query }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/notifications/count',
      pathParams: { customerId },
      queryParams: query,
    })}],
  }));

  server.registerTool('mark-customer-notifications-read', {
    title: 'Mark Notifications as Read',
    description: "Mark specific customer notifications as read. Requires SecretKey.",
    inputSchema: MarkNotificationsReadSchema,
  }, async ({ customerId, notificationsIds }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'PUT',
      path: '/api/v4.0/integrations/customers/{customerId}/notifications',
      pathParams: { customerId },
      body: { notificationsIds },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-automation-campaigns', {
    title: 'Get Customer Automation Campaigns',
    description: "Get available automation campaigns for a customer.",
    inputSchema: GetCustomerAutomationSchema,
  }, async ({ customerId, ...query }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/automation',
      pathParams: { customerId },
      queryParams: query,
    })}],
  }));

  server.registerTool('get-customer-coupons', {
    title: 'Get Customer Coupons',
    description: "Get a customer's available discount codes/coupons. Requires SecretKey.",
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/coupons',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-customer-tags', {
    title: 'Get Customer Tags',
    description: "Get all tags attached to a customer. Requires SecretKey.",
    inputSchema: CustomerIdSchema,
  }, async ({ customerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/customers/{customerId}/tags',
      pathParams: { customerId },
      requiresSecretKey: true,
    })}],
  }));
}
