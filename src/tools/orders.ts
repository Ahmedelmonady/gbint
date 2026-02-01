import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import {
  TrackOrderSchema,
  GetOrderTransactionsSchema,
  GetOrderSummarySchema,
  CalculateOrderCashbackSchema,
} from '../schemas/orders.js';

/// <summary> Registers order-related tools </summary>
export function registerOrderTools(server: McpServer, client: GameballClient): void {
  server.registerTool('track-order', {
    title: 'Track Order',
    description: 'Track a new order to trigger cashback rewards and point calculations. Requires SecretKey.',
    inputSchema: TrackOrderSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/orders',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-order-transactions', {
    title: 'Get Order Transactions',
    description: 'List reward, refund, and redemption transactions for a specific order. Requires SecretKey.',
    inputSchema: GetOrderTransactionsSchema,
  }, async ({ orderId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/orders/{orderId}/transactions',
      pathParams: { orderId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-order-summary', {
    title: 'Get Order Summary',
    description: 'Get a summary of an order including reward and redemption details. Requires SecretKey.',
    inputSchema: GetOrderSummarySchema,
  }, async ({ orderId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/orders/{orderId}/summary',
      pathParams: { orderId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('calculate-order-cashback', {
    title: 'Calculate Order Cashback',
    description: 'Calculate expected cashback points for an order without actually placing it.',
    inputSchema: CalculateOrderCashbackSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/orders/cashback',
      body: input,
    })}],
  }));
}
