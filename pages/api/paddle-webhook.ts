/// REMOVED_EDGE: export const runtime = 'server';

import type { NextApiRequest, NextApiResponse } from 'next';
import { Paddle } from '@paddle/paddle-node-sdk';
import { ProcessWebhook } from '@/billing/utils/process-webhook';

// Disable Next.js body parsing - Paddle needs raw body for signature verification
export const config = {
  api: {
    bodyParser: false,
  },
};

/**
 * Paddle Webhook Handler
 * Receives and processes Paddle webhook events
 * No middleware, no edge - simple Node.js API route
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get raw body as text
    const rawBody = await getRawBody(req);

    // Get Paddle signature from headers
    const signature = req.headers['paddle-signature'] as string;
    if (!signature) {
      return res.status(400).json({ error: 'Missing Paddle signature' });
    }

    // Get webhook secret from environment
    const webhookSecret = process.env.PADDLE_NOTIFICATION_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('PADDLE_NOTIFICATION_WEBHOOK_SECRET not configured');
      return res.status(500).json({ error: 'Webhook secret not configured' });
    }

    // Initialize Paddle SDK
    const paddle = new Paddle(process.env.PADDLE_API_KEY || '');

    // Verify and unmarshal webhook event
    const eventData = await paddle.webhooks.unmarshal(rawBody, webhookSecret, signature);

    // Process the webhook event
    const webhookProcessor = new ProcessWebhook();
    await webhookProcessor.processEvent(eventData);

    // Return success response
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);

    // Return appropriate error status
    if (error instanceof Error && error.message.includes('signature')) {
      return res.status(400).json({ error: 'Invalid signature' });
    }

    return res.status(500).json({ error: 'Internal server error' });
  }
}

/**
 * Helper to get raw request body as text
 */
async function getRawBody(req: NextApiRequest): Promise<string> {
  const chunks: Buffer[] = [];

  return new Promise((resolve, reject) => {
    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk);
    });

    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'));
    });

    req.on('error', (error) => {
      reject(error);
    });
  });
}
