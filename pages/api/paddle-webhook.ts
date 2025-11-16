/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
// import { Paddle } from '@paddle/paddle-node-sdk'; // Disabled for MVP
// import { ProcessWebhook } from '@/billing/utils/process-webhook'; // Disabled for MVP

/**
 * Paddle Webhook Handler
 * TEMPORARILY STUBBED FOR MVP DEPLOYMENT
 * Webhook processing will be re-enabled after core transcription features are validated
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json({
    status: 'placeholder',
    message: 'Webhook endpoint - placeholder for MVP'
  });
}
