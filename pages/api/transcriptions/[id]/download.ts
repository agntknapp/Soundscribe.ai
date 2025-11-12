import type { NextApiRequest, NextApiResponse } from 'next';
import { getSSRSession } from '@/auth/pages-router';
import { createClient } from '@/auth/server';
import { generateDownloadUrl } from '@/lib/r2';

/**
 * API Route: Generate download URL for transcript
 * GET /api/transcriptions/[id]/download
 *
 * Returns: {
 *   downloadUrl: string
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
      .select('id, status, r2_transcript_key')
      .eq('id', id)
      .single();

    if (error || !data) {
      console.error('Error fetching transcription:', error);
      return res.status(404).json({ error: 'Transcription not found' });
    }

    // Check if transcription is completed
    if (data.status !== 'completed') {
      return res.status(400).json({
        error: 'Transcription not ready',
        status: data.status,
      });
    }

    // Check if transcript file exists
    if (!data.r2_transcript_key) {
      return res.status(404).json({ error: 'Transcript file not found' });
    }

    // Generate pre-signed download URL
    const downloadUrl = await generateDownloadUrl(data.r2_transcript_key);

    return res.status(200).json({ downloadUrl });
  } catch (error: any) {
    console.error('Error generating download URL:', error);
    return res.status(500).json({
      error: error.message || 'Failed to generate download URL',
    });
  }
}
