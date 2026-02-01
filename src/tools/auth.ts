import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import { GetCustomerSessionTokenSchema } from '../schemas/auth.js';

/// <summary> Registers authentication-related tools </summary>
export function registerAuthTools(server: McpServer, client: GameballClient): void {
  server.registerTool('get-customer-session-token', {
    title: 'Get Customer Session Token',
    description: 'Generate a JWT session token for a customer to use with the Gameball widget. Requires SecretKey.',
    inputSchema: GetCustomerSessionTokenSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/auth/jws',
      body: input,
      requiresSecretKey: true,
    })}],
  }));
}
