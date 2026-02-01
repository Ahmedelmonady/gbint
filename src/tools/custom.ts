import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import { AddToCartSchema } from '../schemas/custom.js';

/// <summary> Registers custom integration tools </summary>
export function registerCustomTools(server: McpServer, client: GameballClient): void {
  server.registerTool('get-customers-count', {
    title: 'Get Customers Count',
    description: 'Get the total number of customers in the Gameball system.',
    inputSchema: {},
  }, async () => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/custom/customers/count',
    })}],
  }));

  server.registerTool('add-to-cart', {
    title: 'Add to Cart',
    description: 'Track a cart event for a customer, including abandoned cart tracking.',
    inputSchema: AddToCartSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/custom/cart',
      body: input,
    })}],
  }));
}
