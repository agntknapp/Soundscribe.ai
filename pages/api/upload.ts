/**
 * API Route: /api/upload
 * Handles file uploads to Google Cloud Storage
 * Creates transcription job entries in Supabase
 */

import type { NextApiRequest, NextApiResponse } from 'next';
import { createServerClient } from '@supabase/ssr';
import { Storage } from '@google-cloud/storage';
import formidable from 'formidable';
import fs from 'fs';
import { randomUUID } from 'crypto';

// Disable Next.js body parser to handle multipart form data
export const config = {
  api: {
    bodyParser: false,
    responseLimit: false,
  },
};

const GCS_BUCKET = 'soundscribemedia';
const GCS_PROJECT_ID = process.env.GCP_PROJECT_ID || 'soundscribe-ai';

// Initialize GCS client (uses Application Default Credentials in Cloud Run)
const storage = new Storage({
  projectId: GCS_PROJECT_ID,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Create Supabase client with cookie-based auth
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll() {
            return Object.keys(req.cookies).map((name) => ({
              name,
              value: req.cookies[name] || '',
            }));
          },
          setAll() {
            // No-op for API routes (cookies are read-only)
          },
        },
      }
    );

    // Get session from cookies
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();

    if (sessionError || !session) {
      console.error('Auth error:', sessionError);
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = session.user.id;

    // Parse multipart form data with 5GB limit
    const form = formidable({
      maxFileSize: 5 * 1024 * 1024 * 1024, // 5GB max per file
      maxTotalFileSize: 5 * 1024 * 1024 * 1024, // 5GB total
      keepExtensions: true,
    });

    let fields, files;
    try {
      [fields, files] = await form.parse(req);
    } catch (err: any) {
      if (err.code === 'LIMIT_FILE_SIZE' || err.message?.includes('maxFileSize')) {
        return res.status(413).json({ error: 'File too large. Maximum 5GB.' });
      }
      console.error('Upload parse error:', err);
      return res.status(500).json({ error: 'Upload failed' });
    }

    const uploadedFile = files.file?.[0];
    if (!uploadedFile) {
      return res.status(400).json({ error: 'No file provided' });
    }

    // Generate unique file ID and GCS path
    const fileId = randomUUID();
    const fileExtension = uploadedFile.originalFilename?.split('.').pop() || 'mp3';
    const gcsFileName = `${userId}/${fileId}.${fileExtension}`;

    // Upload to GCS
    const bucket = storage.bucket(GCS_BUCKET);
    const blob = bucket.file(gcsFileName);

    const stream = fs.createReadStream(uploadedFile.filepath);
    await new Promise((resolve, reject) => {
      stream
        .pipe(
          blob.createWriteStream({
            metadata: {
              contentType: uploadedFile.mimetype || 'audio/mpeg',
              metadata: {
                userId,
                originalName: uploadedFile.originalFilename || 'unknown',
              },
            },
            resumable: false, // For files under 5MB
          })
        )
        .on('finish', resolve)
        .on('error', reject);
    });

    // Clean up temporary file
    fs.unlinkSync(uploadedFile.filepath);

    // Generate public URL
    const publicUrl = `https://storage.googleapis.com/${GCS_BUCKET}/${gcsFileName}`;

    // Create transcription job entry in Supabase
    const { data: jobData, error: jobError } = await supabase
      .from('transcription_jobs')
      .insert({
        id: fileId,
        user_id: userId,
        filename: uploadedFile.originalFilename || 'Untitled',
        file_url: publicUrl,
        file_size: uploadedFile.size,
        status: 'pending',
        has_speakers: false,
        has_captions: false,
      })
      .select()
      .single();

    if (jobError) {
      console.error('Error creating transcription job:', jobError);
      throw new Error('Failed to create transcription job');
    }

    // Trigger Modal transcription
    try {
      const modalBaseUrl = process.env.NEXT_PUBLIC_MODAL_BASE_URL;

      // Critical check: Modal URL must be configured
      if (!modalBaseUrl) {
        console.error('CRITICAL: NEXT_PUBLIC_MODAL_BASE_URL is undefined - cannot trigger transcription');
        throw new Error('Modal webhook URL not configured');
      }

      // Use Supabase access token for Modal authentication
      // Modal validates this with supabase.auth.get_user(token)
      const supabaseAccessToken = session.access_token;

      // Append /transcribe path to the Modal base URL
      const modalUrl = `${modalBaseUrl}/transcribe`;

      console.log(`[Modal] Calling transcription endpoint: ${modalUrl}`);
      console.log(`[Modal] Job ID: ${fileId}, File: ${uploadedFile.originalFilename}`);
      console.log(`[Modal] Using Supabase JWT for authentication`);

      const modalResponse = await fetch(modalUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAccessToken}`,
        },
        body: JSON.stringify({
          job_id: fileId,
          audio_url: publicUrl,
          user_id: userId,
          original_filename: uploadedFile.originalFilename || 'Untitled',
          options: {
            model: 'small',
            language: 'auto',
            output_formats: ['srt', 'vtt', 'text', 'json'],
            word_timestamps: true,
          },
        }),
      });

      console.log(`[Modal] Response status: ${modalResponse.status} ${modalResponse.statusText}`);

      if (!modalResponse.ok) {
        const errorText = await modalResponse.text();
        console.error('[Modal] Transcription trigger failed:', {
          status: modalResponse.status,
          statusText: modalResponse.statusText,
          error: errorText,
        });
        throw new Error(`Modal API error: ${modalResponse.status} ${errorText}`);
      }

      const modalData = await modalResponse.json();
      console.log('[Modal] Transcription triggered successfully:', modalData);

      // Update job status to 'processing' after Modal accepts
      const { error: updateError } = await supabase
        .from('transcription_jobs')
        .update({
          status: 'processing',
          updated_at: new Date().toISOString(),
        })
        .eq('id', fileId);

      if (updateError) {
        console.error('Error updating job status:', updateError);
        // Don't throw - transcription is already started
      }

    } catch (modalError: any) {
      console.error('Modal trigger error:', modalError);

      // Update job status to 'failed' if Modal trigger fails
      await supabase
        .from('transcription_jobs')
        .update({
          status: 'failed',
          error_message: modalError.message,
          updated_at: new Date().toISOString(),
        })
        .eq('id', fileId);

      // Don't throw - file is uploaded, just transcription failed
      // Client can retry transcription later
    }

    return res.status(200).json({
      success: true,
      fileId,
      filename: uploadedFile.originalFilename,
      url: publicUrl,
      job: jobData,
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return res.status(500).json({
      error: error.message || 'Upload failed',
    });
  }
}
