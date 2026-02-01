import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { GameballClient } from './http-client.js';
import { registerAuthTools } from './tools/auth.js';
import { registerEventTools } from './tools/events.js';
import { registerReferralTools } from './tools/referrals.js';
import { registerLeaderboardTools } from './tools/leaderboard.js';
import { registerPaymentTools } from './tools/payments.js';
import { registerCustomTools } from './tools/custom.js';
import { registerOrderTools } from './tools/orders.js';
import { registerCouponTools } from './tools/coupons.js';
import { registerBatchTools } from './tools/batch.js';
import { registerConfigurationTools } from './tools/configurations.js';
import { registerTransactionTools } from './tools/transactions.js';
import { registerCustomerTools } from './tools/customers.js';

/// <summary> Creates and configures the MCP server with all Gameball integration tools </summary>
export function createServer(): McpServer {
  const client = new GameballClient({
    baseUrl: process.env.GAMEBALL_BASE_URL || 'https://api.gameball.co',
    apiKey: process.env.GAMEBALL_API_KEY || '',
    secretKey: process.env.GAMEBALL_SECRET_KEY,
  });

  const server = new McpServer({
    name: 'gameball-integration',
    version: '1.0.0',
  });

  registerAuthTools(server, client);
  registerEventTools(server, client);
  registerReferralTools(server, client);
  registerLeaderboardTools(server, client);
  registerPaymentTools(server, client);
  registerCustomTools(server, client);
  registerOrderTools(server, client);
  registerCouponTools(server, client);
  registerBatchTools(server, client);
  registerConfigurationTools(server, client);
  registerTransactionTools(server, client);
  registerCustomerTools(server, client);

  return server;
}
