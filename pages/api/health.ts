import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * Health check endpoint for Docker/Cloud Run
 * Used by container orchestration and uptime monitoring
 */
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    status: 'ok',
    timestamp: Date.now(),
  });
}
