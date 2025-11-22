/**
 * useUpload Hook - Handles file uploads to Google Cloud Storage
 * Creates transcription job entries via API route
 */

import { useState } from 'react';

interface UploadProgress {
  fileId: string;
  filename: string;
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  error?: string;
}

export function useUpload() {
  const [uploads, setUploads] = useState<Map<string, UploadProgress>>(new Map());
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file: File) => {
    const tempFileId = crypto.randomUUID();

    // Initialize upload progress
    setUploads((prev) => {
      const next = new Map(prev);
      next.set(tempFileId, {
        fileId: tempFileId,
        filename: file.name,
        progress: 0,
        status: 'uploading',
      });
      return next;
    });

    setIsUploading(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);

      // Upload to API route (which uploads to GCS)
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const result = await response.json();

      // Update progress to completed
      setUploads((prev) => {
        const next = new Map(prev);
        next.set(tempFileId, {
          fileId: result.fileId,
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
          next.delete(tempFileId);
          return next;
        });
      }, 3000);

      return result.job;
    } catch (error: any) {
      console.error('Upload error:', error);

      // Update with error status
      setUploads((prev) => {
        const next = new Map(prev);
        next.set(tempFileId, {
          fileId: tempFileId,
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
