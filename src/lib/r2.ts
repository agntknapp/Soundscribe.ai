/**
 * Cloudflare R2 Storage Utilities
 * Server-side functions for handling audio file uploads and downloads
 */

import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// Validate R2 environment variables
const validateR2Config = () => {
  const required = ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET_NAME'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing R2 environment variables: ${missing.join(', ')}`);
  }
};

/**
 * Get configured R2 client (S3-compatible)
 */
export const getR2Client = () => {
  validateR2Config();

  return new S3Client({
    region: 'auto',
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID!,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
    },
  });
};

/**
 * Generate pre-signed URL for uploading audio file
 * @param userId - User ID for organizing files
 * @param filename - Original filename
 * @param contentType - MIME type of the file
 * @returns Object with uploadUrl and fileKey
 */
export const generateUploadUrl = async (
  userId: string,
  filename: string,
  contentType: string
): Promise<{ uploadUrl: string; fileKey: string }> => {
  const client = getR2Client();
  const bucket = process.env.R2_BUCKET_NAME!;

  // Generate unique file key
  const timestamp = Date.now();
  const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
  const fileKey = `audio/${userId}/${timestamp}-${sanitizedFilename}`;

  // Create pre-signed PUT URL (expires in 5 minutes)
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: fileKey,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(client, command, {
    expiresIn: 300, // 5 minutes
  });

  return { uploadUrl, fileKey };
};

/**
 * Generate pre-signed URL for downloading transcript
 * @param fileKey - R2 file key
 * @returns Pre-signed download URL
 */
export const generateDownloadUrl = async (fileKey: string): Promise<string> => {
  const client = getR2Client();
  const bucket = process.env.R2_BUCKET_NAME!;

  // Create pre-signed GET URL (expires in 1 hour)
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: fileKey,
  });

  const downloadUrl = await getSignedUrl(client, command, {
    expiresIn: 3600, // 1 hour
  });

  return downloadUrl;
};

/**
 * Validate audio file type
 */
export const isValidAudioFile = (contentType: string): boolean => {
  const validTypes = [
    'audio/mpeg',
    'audio/mp3',
    'audio/mp4',
    'audio/m4a',
    'audio/wav',
    'audio/wave',
    'audio/x-wav',
    'audio/webm',
    'audio/ogg',
    'audio/flac',
    'video/mp4', // Sometimes audio files are detected as video
  ];

  return validTypes.includes(contentType.toLowerCase());
};

/**
 * Validate file size (max 25MB for Whisper API)
 */
export const isValidFileSize = (sizeInBytes: number): boolean => {
  const MAX_SIZE = 25 * 1024 * 1024; // 25MB
  return sizeInBytes <= MAX_SIZE;
};

/**
 * Get file extension from filename
 */
export const getFileExtension = (filename: string): string => {
  const parts = filename.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
};
