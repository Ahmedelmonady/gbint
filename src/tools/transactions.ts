import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { GameballClient } from '../http-client.js';
import {
  ListTransactionsSchema,
  GetTransactionsCustomerViewSchema,
  GetTransactionsCountSchema,
  IssueCashbackSchema,
  RedeemPointsSchema,
  CreateManualTransactionSchema,
  HoldPointsSchema,
  GetHoldDetailsSchema,
  ReverseHoldSchema,
  RefundTransactionSchema,
  FlexibleRefundSchema,
  GenerateOtpSchema,
  ActivateTransactionSchema,
} from '../schemas/transactions.js';

/// <summary> Registers transaction-related tools </summary>
export function registerTransactionTools(server: McpServer, client: GameballClient): void {
  server.registerTool('list-transactions', {
    title: 'List Transactions',
    description: 'List transactions with optional filters for direction, date range, status, and customer. Requires SecretKey.',
    inputSchema: ListTransactionsSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/transactions',
      queryParams: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-transactions-customer-view', {
    title: 'Get Transactions Customer View',
    description: 'List transactions with customer data included. Same filters as list-transactions. Requires SecretKey.',
    inputSchema: GetTransactionsCustomerViewSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/transactions/customer-view',
      queryParams: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-transactions-count', {
    title: 'Get Transactions Count',
    description: 'Get the count of transactions matching the given filters. Requires SecretKey.',
    inputSchema: GetTransactionsCountSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/transactions/count',
      queryParams: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('issue-cashback', {
    title: 'Issue Cashback',
    description: 'Award loyalty points through the cashback program for a transaction. Requires SecretKey.',
    inputSchema: IssueCashbackSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/cashback',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('redeem-points', {
    title: 'Redeem Points',
    description: 'Redeem loyalty points as payment. Provide amount, points, or holdReference. Requires SecretKey.',
    inputSchema: RedeemPointsSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/redeem',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('create-manual-transaction', {
    title: 'Create Manual Transaction',
    description: 'Add a manual point adjustment with a reason and operator username. Requires SecretKey.',
    inputSchema: CreateManualTransactionSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/manual',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('hold-points', {
    title: 'Hold Points',
    description: 'Reserve points for a customer for a specified duration. Provide amountToHold, pointsToHold, or ruleId. Requires SecretKey.',
    inputSchema: HoldPointsSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/hold',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('get-hold-details', {
    title: 'Get Hold Details',
    description: 'Retrieve details of held points including status and expiration. Requires SecretKey.',
    inputSchema: GetHoldDetailsSchema,
  }, async ({ holdReference }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'GET',
      path: '/api/v4.0/integrations/transactions/hold/{holdReference}',
      pathParams: { holdReference },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('reverse-hold', {
    title: 'Reverse Hold',
    description: 'Release previously held points back to the customer. Requires SecretKey.',
    inputSchema: ReverseHoldSchema,
  }, async ({ holdReference }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'DELETE',
      path: '/api/v4.0/integrations/transactions/hold/{holdReference}',
      pathParams: { holdReference },
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('refund-transaction', {
    title: 'Refund Transaction',
    description: 'Refund a cashback or redemption transaction. Omit refundAmount for full refund. Requires SecretKey.',
    inputSchema: RefundTransactionSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/refund',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('flexible-refund', {
    title: 'Flexible Refund',
    description: 'Refund with separate cash and points amounts for fine-grained control. Requires SecretKey.',
    inputSchema: FlexibleRefundSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/refund/flexible',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('generate-otp', {
    title: 'Generate OTP',
    description: 'Generate a one-time password for transaction verification. Requires SecretKey.',
    inputSchema: GenerateOtpSchema,
  }, async (input) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'POST',
      path: '/api/v4.0/integrations/transactions/otp',
      body: input,
      requiresSecretKey: true,
    })}],
  }));

  server.registerTool('activate-transaction', {
    title: 'Activate Transaction',
    description: 'Activate a pending transaction to release held points. Requires SecretKey.',
    inputSchema: ActivateTransactionSchema,
  }, async ({ transactionId }) => ({
    content: [{ type: 'text' as const, text: await client.request({
      method: 'PUT',
      path: '/api/v4.0/integrations/transactions/{transactionId}/activate',
      pathParams: { transactionId },
      requiresSecretKey: true,
    })}],
  }));
}
