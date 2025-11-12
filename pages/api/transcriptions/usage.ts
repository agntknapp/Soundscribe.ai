import type { NextApiRequest, NextApiResponse } from 'next';
import { getSSRSession } from '@/auth/pages-router';
import { createClient } from '@supabase/supabase-js';

/**
 * API Route: Check transcription usage
 * GET /api/transcriptions/usage
 *
 * Returns: {
 *   used: number,
 *   limit: number,
 *   remaining: number,
 *   canUpload: boolean
 * }
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Check authentication
    const session = await getSSRSession({ req, res });

    if (!session || !session.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Create Supabase client with service role
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // Get current month in UTC (YYYY-MM format)
    const currentMonth = new Date().toISOString().slice(0, 7);

    // Count transcriptions for this month
    const { count, error } = await supabase
      .from('transcriptions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', session.user.id)
      .eq('created_at_month', currentMonth)
      .in('status', ['pending', 'processing', 'completed']);

    if (error) {
      console.error('Error counting transcriptions:', error);
      return res.status(500).json({ error: 'Failed to check usage' });
    }

    // TODO: Check if user has active subscription for unlimited access
    // For now, use free tier limit
    const FREE_TIER_LIMIT = 3;
    const used = count ?? 0;
    const remaining = Math.max(0, FREE_TIER_LIMIT - used);
    const canUpload = remaining > 0;

    return res.status(200).json({
      used,
      limit: FREE_TIER_LIMIT,
      remaining,
      canUpload,
    });
  } catch (error: any) {
    console.error('Error checking usage:', error);
    return res.status(500).json({
      error: error.message || 'Failed to check usage',
    });
  }
}
