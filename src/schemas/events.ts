import { z } from 'zod';
import { channelMergingFields } from './common.js';

export const SendEventsSchema = {
  ...channelMergingFields,
  events: z.record(z.record(z.unknown())).describe('Map of event names to their metadata. Each event name maps to a key-value object of event properties'),
};
