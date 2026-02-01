import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import {
  GetBatchStatusSchema,
  StopBatchSchema,
  BatchBalanceInquirySchema,
  BatchBalanceAdjustmentSchema,
  BatchEventsSchema,
  BatchCashbackSchema,
  BatchRedeemSchema,
  BatchCustomersSchema,
  BatchOrdersSchema,
} from '../schemas/batch.js';

/// <summary> Registers batch processing tools </summary>
export function registerBatchTools(server: McpServer, client: GameballClient): void {
  server.registerTool('get-batch-status', {
    title: 'Get Batch Status',
    description: 'Check the status of a batch job by its ID. Requires SecretKey.',
    inputSchema: GetBatchStatusSchema,
  }, async ({ jobId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/batch/{jobId}',
      pathParams: { jobId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('stop-batch', {
    title: 'Stop Batch',
    description: 'Stop a running batch job. Requires SecretKey.',
    inputSchema: StopBatchSchema,
  }, async ({ jobId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'DELETE',
      path: '/api/v4.0/integrations/batch/{jobId}',
      pathParams: { jobId },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-balance-inquiry', {
    title: 'Batch Balance Inquiry',
    description: 'Retrieve balances for multiple customers in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchBalanceInquirySchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Balance/Inquiry',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-balance-adjustment', {
    title: 'Batch Balance Adjustment',
    description: 'Adjust point balances for multiple customers in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchBalanceAdjustmentSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Balance/Adjust',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-events', {
    title: 'Batch Events',
    description: 'Send events for multiple customers in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchEventsSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Events',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-cashback', {
    title: 'Batch Cashback',
    description: 'Issue cashback for multiple customers in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchCashbackSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Cashback',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-redeem', {
    title: 'Batch Redeem',
    description: 'Process point redemptions for multiple customers in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchRedeemSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Redeem',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-customers', {
    title: 'Batch Customers',
    description: 'Create or update multiple customer profiles in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchCustomersSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Customers',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('batch-orders', {
    title: 'Batch Orders',
    description: 'Track multiple orders in bulk (max 1000). Requires SecretKey.',
    inputSchema: BatchOrdersSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/batch/Orders',
      body: input,
      requiresSecretKey: true,
    })}],
  }));
}
