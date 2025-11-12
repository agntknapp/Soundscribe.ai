import type { NextApiRequest, NextApiResponse } from 'next';
import { getSSRSession } from '@/auth/pages-router';
import { createClient } from '@supabase/supabase-js';

/**
 * API Route: Create transcription record
 * POST /api/transcriptions/create
 *
 * Body: {
 *   filename: string,
 *   fileSize: number,
 *   r2AudioKey: string
 * }
 *
 * Returns: {
 *   id: string,
 *   status: string
 * }
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Check authentication
    const session = await getSSRSession({ req, res });

    if (!session || !session.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { filename, fileSize, r2AudioKey } = req.body;

    // Validate input
    if (!filename || !fileSize || !r2AudioKey) {
      return res.status(400).json({
        error: 'Missing required fields: filename, fileSize, r2AudioKey',
      });
    }

    // Create Supabase client with service role (for usage check)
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

    // Check monthly usage (free tier limit: 3 per month)
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM format
    const { count, error: countError } = await supabase
      .from('transcriptions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', session.user.id)
      .eq('created_at_month', currentMonth)
      .in('status', ['pending', 'processing', 'completed']);

    if (countError) {
      console.error('Error checking usage:', countError);
      return res.status(500).json({ error: 'Failed to check usage limit' });
    }

    // TODO: Check if user has active subscription (for unlimited access)
    // For now, enforce free tier limit of 3 per month
    const FREE_TIER_LIMIT = 3;

    if ((count ?? 0) >= FREE_TIER_LIMIT) {
      return res.status(429).json({
        error: 'Monthly limit reached',
        message: "You've used your 3 free transcriptions this month! Upgrade to Pro for unlimited transcriptions.",
        limit: FREE_TIER_LIMIT,
        used: count,
      });
    }

    // Create transcription record
    const { data, error: insertError } = await supabase
      .from('transcriptions')
      .insert({
        user_id: session.user.id,
        email: session.user.email,
        original_filename: filename,
        file_size_bytes: fileSize,
        r2_audio_key: r2AudioKey,
        status: 'pending',
      })
      .select()
      .single();

    if (insertError) {
      console.error('Error creating transcription:', insertError);
      return res.status(500).json({ error: 'Failed to create transcription record' });
    }

    console.log(`✅ Created transcription: ${data.id} for user: ${session.user.email}`);

    return res.status(201).json({
      id: data.id,
      status: data.status,
    });
  } catch (error: any) {
    console.error('Error creating transcription:', error);
    return res.status(500).json({
      error: error.message || 'Failed to create transcription',
    });
  }
}
