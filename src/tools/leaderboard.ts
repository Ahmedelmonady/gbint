import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import { GetLeaderboardSchema } from '../schemas/leaderboard.js';

/// <summary> Registers leaderboard-related tools </summary>
export function registerLeaderboardTools(server: McpServer, client: GameballClient): void {
  server.registerTool('get-leaderboard', {
    title: 'Get Leaderboard',
    description: 'Retrieve customer leaderboard rankings, optionally filtered by date range, campaign, or tag.',
    inputSchema: GetLeaderboardSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/leaderboard',
      queryParams: input,
    })}],
  }));
}
