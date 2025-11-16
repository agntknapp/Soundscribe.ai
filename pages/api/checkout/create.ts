/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
// import { getPaddleInstance } from '@/billing/utils/get-paddle-instance'; // Disabled for MVP
// import { createApiClient } from '@/auth/pages-router'; // Disabled for MVP

/**
 * Create Paddle hosted checkout session
 * TEMPORARILY STUBBED FOR MVP DEPLOYMENT
 * Paddle integration will be re-enabled after core transcription features are validated
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  return res.status(501).json({
    status: 'placeholder',
    message: 'Paddle checkout coming soon - MVP validation phase'
  });
}
