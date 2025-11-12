import type { NextApiRequest, NextApiResponse } from 'next';
import { getSSRSession } from '@/auth/pages-router';
import { generateUploadUrl, isValidAudioFile, isValidFileSize } from '@/lib/r2';

/**
 * API Route: Generate pre-signed R2 upload URL
 * POST /api/upload/generate-url
 *
 * Body: {
 *   filename: string,
 *   contentType: string,
 *   fileSize: number
 * }
 *
 * Returns: {
 *   uploadUrl: string,
 *   fileKey: string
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

    const { filename, contentType, fileSize } = req.body;

    // Validate input
    if (!filename || !contentType || !fileSize) {
      return res.status(400).json({ error: 'Missing required fields: filename, contentType, fileSize' });
    }

    // Validate file type
    if (!isValidAudioFile(contentType)) {
      return res.status(400).json({
        error: 'Invalid file type. Please upload an audio file (MP3, WAV, M4A, etc.)',
      });
    }

    // Validate file size
    if (!isValidFileSize(fileSize)) {
      return res.status(400).json({
        error: 'File too large. Maximum file size is 25MB.',
      });
    }

    // Generate pre-signed upload URL
    const { uploadUrl, fileKey } = await generateUploadUrl(session.user.id, filename, contentType);

    return res.status(200).json({
      uploadUrl,
      fileKey,
    });
  } catch (error: any) {
    console.error('Error generating upload URL:', error);
    return res.status(500).json({
      error: error.message || 'Failed to generate upload URL',
    });
  }
}
