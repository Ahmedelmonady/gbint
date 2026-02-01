import { z } from 'zod';

export const GetLeaderboardSchema = {
  from: z.string().optional().describe('Start date filter in ISO 8601 format'),
  to: z.string().optional().describe('End date filter in ISO 8601 format'),
  customerId: z.string().optional().describe('Customer ID to include their rank in the response'),
  rewardCampaignId: z.number().optional().describe('Filter by reward campaign ID'),
  customerTag: z.string().optional().describe('Filter by customer tag'),
  rewardCampaignTag: z.string().optional().describe('Filter by reward campaign tag'),
  limit: z.number().optional().describe('Max number of entries to return (default 50)'),
};
