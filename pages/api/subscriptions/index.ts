/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
// import { requireAuth } from '@/auth/pages-router'; // Disabled for MVP
// import { getPaddleInstance } from '@/billing/utils/get-paddle-instance'; // Disabled for MVP
// import { getCustomerId } from '@/billing/utils/get-customer-id'; // Disabled for MVP

/**
 * Get user's Paddle subscriptions
 * TEMPORARILY STUBBED FOR MVP DEPLOYMENT
 * Subscription management will be re-enabled after core transcription features are validated
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  return res.status(501).json({
    status: 'placeholder',
    message: 'Subscriptions endpoint coming soon - MVP validation phase',
    subscriptions: []
  });
}
