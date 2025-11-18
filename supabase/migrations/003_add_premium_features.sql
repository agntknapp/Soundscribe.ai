-- Add premium feature columns to support advanced functionality
-- Includes speaker diarization, caption generation, and user preferences

-- =============================================
-- TRANSCRIPTION_JOBS: PREMIUM FEATURES
-- =============================================

-- Add speaker diarization support
ALTER TABLE public.transcription_jobs
ADD COLUMN IF NOT EXISTS has_speakers BOOLEAN DEFAULT FALSE;

ALTER TABLE public.transcription_jobs
ADD COLUMN IF NOT EXISTS speaker_data JSONB;

-- Add caption/subtitle support
ALTER TABLE public.transcription_jobs
ADD COLUMN IF NOT EXISTS has_captions BOOLEAN DEFAULT FALSE;

ALTER TABLE public.transcription_jobs
ADD COLUMN IF NOT EXISTS caption_style JSONB;

ALTER TABLE public.transcription_jobs
ADD COLUMN IF NOT EXISTS caption_video_url TEXT;

-- Add comments for documentation
COMMENT ON COLUMN public.transcription_jobs.has_speakers IS 'Whether speaker diarization was performed';
COMMENT ON COLUMN public.transcription_jobs.speaker_data IS 'Speaker labels and timestamps (JSON)';
COMMENT ON COLUMN public.transcription_jobs.has_captions IS 'Whether captions/subtitles were generated';
COMMENT ON COLUMN public.transcription_jobs.caption_style IS 'Caption styling options (JSON)';
COMMENT ON COLUMN public.transcription_jobs.caption_video_url IS 'URL to video with burned-in captions';

-- =============================================
-- USER_PROFILES: USER PREFERENCES
-- =============================================

-- Add theme preference
ALTER TABLE public.user_profiles
ADD COLUMN IF NOT EXISTS theme TEXT DEFAULT 'light';

-- Add default language
ALTER TABLE public.user_profiles
ADD COLUMN IF NOT EXISTS default_language TEXT DEFAULT 'en';

-- Add constraints
ALTER TABLE public.user_profiles
ADD CONSTRAINT check_theme CHECK (theme IN ('light', 'dark', 'system'));

-- Add comments
COMMENT ON COLUMN public.user_profiles.theme IS 'User interface theme preference';
COMMENT ON COLUMN public.user_profiles.default_language IS 'Default transcription language (ISO 639-1 code)';

-- =============================================
-- VERIFICATION
-- =============================================

-- Check transcription_jobs columns
SELECT
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'transcription_jobs'
  AND column_name IN ('has_speakers', 'speaker_data', 'has_captions', 'caption_style', 'caption_video_url')
ORDER BY column_name;

-- Check user_profiles columns
SELECT
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'user_profiles'
  AND column_name IN ('theme', 'default_language')
ORDER BY column_name;
