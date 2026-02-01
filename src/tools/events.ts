import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import { SendEventsSchema } from '../schemas/events.js';

/// <summary> Registers event tracking tools </summary>
export function registerEventTools(server: McpServer, client: GameballClient): void {
  server.registerTool('send-events', {
    title: 'Send Events',
    description: 'Send customer events to trigger rewards and engagement. Events are a map of event names to metadata objects.',
    inputSchema: SendEventsSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/events',
      body: input,
    })}],
  }));
}
