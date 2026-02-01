import { z } from 'zod';
import { channelMergingFields } from './common.js';

export const GetCustomerSessionTokenSchema = {
  ...channelMergingFields,
  expiresAt: z.string().optional().describe('Token expiration date-time in ISO 8601 format'),
};
