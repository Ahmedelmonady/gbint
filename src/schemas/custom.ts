import { z } from 'zod';
import { channelMergingFields, LineItemSchema } from './common.js';

export const AddToCartSchema = {
  ...channelMergingFields,
  cartId: z.string().optional().describe('Shopping cart identifier'),
  isAbandonedCart: z.boolean().optional().describe('Whether this is an abandoned cart event'),
  source: z.string().optional().describe('Cart source'),
  totalPrice: z.number().optional().describe('Total cart price'),
  totalDiscount: z.number().optional().describe('Total discount applied'),
  lineItems: z.array(LineItemSchema).optional().describe('Products in the cart'),
  checkoutUrl: z.string().optional().describe('URL for the checkout page'),
  guest: z.boolean().optional().describe('Whether the customer is a guest'),
};
