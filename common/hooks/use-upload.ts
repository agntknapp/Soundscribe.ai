/**
 * useUpload Hook - Handles file uploads to Supabase Storage
 * Creates transcription job entries and uploads audio/video files
 */

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/auth/client';
import type { User } from '@supabase/supabase-js';

interface UploadProgress {
  fileId: string;
  filename: string;
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  error?: string;
}

export function useUpload() {
  const supabase = createClient();
  const [uploads, setUploads] = useState<Map<string, UploadProgress>>(new Map());
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file: File) => {
    if (!supabase) {
      throw new Error('Supabase client not available');
    }

    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      throw new Error('User must be authenticated to upload files');
    }

    const fileId = crypto.randomUUID();
    const fileExtension = file.name.split('.').pop();
    const fileName = `${user.id}/${fileId}.${fileExtension}`;

    // Initialize upload progress
    setUploads((prev) => {
      const next = new Map(prev);
      next.set(fileId, {
        fileId,
        filename: file.name,
        progress: 0,
        status: 'uploading',
      });
      return next;
    });

    setIsUploading(true);

    try {
      // Upload file to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('transcriptions')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Update progress
      setUploads((prev) => {
        const next = new Map(prev);
        const current = next.get(fileId);
        if (current) {
          next.set(fileId, { ...current, progress: 50, status: 'processing' });
        }
        return next;
      });

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('transcriptions')
        .getPublicUrl(fileName);

      // Create transcription job entry
      const { data: jobData, error: jobError } = await supabase
        .from('transcription_jobs')
        .insert({
          id: fileId,
          user_id: user.id,
          filename: file.name,
          file_url: urlData.publicUrl,
          file_size: file.size,
          status: 'pending',
          has_speakers: false,
          has_captions: false,
        })
        .select()
        .single();

      if (jobError) throw jobError;

      // Update progress to completed
      setUploads((prev) => {
        const next = new Map(prev);
        next.set(fileId, {
          fileId,
          filename: file.name,
          progress: 100,
          status: 'completed',
        });
        return next;
      });

      // Remove from uploads after delay
      setTimeout(() => {
        setUploads((prev) => {
          const next = new Map(prev);
          next.delete(fileId);
          return next;
        });
      }, 3000);

      return jobData;
    } catch (error: any) {
      console.error('Upload error:', error);

      // Update with error status
      setUploads((prev) => {
        const next = new Map(prev);
        next.set(fileId, {
          fileId,
          filename: file.name,
          progress: 0,
          status: 'error',
          error: error.message,
        });
        return next;
      });

      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const uploadMultipleFiles = async (files: File[]) => {
    setIsUploading(true);
    const results = await Promise.allSettled(files.map((file) => uploadFile(file)));
    setIsUploading(false);
    return results;
  };

  return {
    uploadFile,
    uploadMultipleFiles,
    uploads: Array.from(uploads.values()),
    isUploading,
  };
}
