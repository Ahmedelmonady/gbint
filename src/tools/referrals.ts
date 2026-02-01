import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import { ValidateReferralCodeSchema } from '../schemas/referrals.js';

/// <summary> Registers referral-related tools </summary>
export function registerReferralTools(server: McpServer, client: GameballClient): void {
  server.registerTool('validate-referral-code', {
    title: 'Validate Referral Code',
    description: 'Validate a referral code before creating a customer with it.',
    inputSchema: ValidateReferralCodeSchema,
  }, async ({ referrerCode, forCustomerId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/referrals/validate',
      queryParams: { referrerCode, forCustomerId },
    })}],
  }));
}
