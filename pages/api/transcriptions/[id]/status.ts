import type { NextApiRequest, NextApiResponse } from 'next';
import { getSSRSession } from '@/auth/pages-router';
import { createClient } from '@/auth/server';

/**
 * API Route: Get transcription status
 * GET /api/transcriptions/[id]/status
 *
 * Returns: {
 *   id: string,
 *   status: string,
 *   original_filename: string,
 *   created_at: string,
 *   completed_at: string | null,
 *   error_message: string | null,
 *   r2_transcript_key: string | null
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

    const { id } = req.query;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid transcription ID' });
    }

    // Get transcription (RLS will ensure user can only see their own)
    const supabase = createClient({ req, res });

    const { data, error } = await supabase
      .from('transcriptions')
      .select('id, status, original_filename, created_at, completed_at, error_message, r2_transcript_key, language, duration_seconds')
      .eq('id', id)
      .single();

    if (error || !data) {
      console.error('Error fetching transcription:', error);
      return res.status(404).json({ error: 'Transcription not found' });
    }

    return res.status(200).json(data);
  } catch (error: any) {
    console.error('Error fetching transcription status:', error);
    return res.status(500).json({
      error: error.message || 'Failed to fetch transcription status',
    });
  }
}
