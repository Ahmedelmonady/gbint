import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import { HandlePaymentSchema } from '../schemas/payments.js';

/// <summary> Registers payment-related tools </summary>
export function registerPaymentTools(server: McpServer, client: GameballClient): void {
  server.registerTool('handle-payment', {
    title: 'Handle Payment',
    description: 'Record a customer payment and trigger rewards/cashback flows in one call. Requires SecretKey.',
    inputSchema: HandlePaymentSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/payments',
      body: input,
      requiresSecretKey: true,
    })}],
  }));
}
