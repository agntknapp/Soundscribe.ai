-- Soundscribe Transcriptions Table
-- Run this in Supabase SQL Editor

-- =============================================
-- TRANSCRIPTIONS TABLE
-- Stores audio transcription records and status
-- =============================================

CREATE TABLE IF NOT EXISTS transcriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL, -- Denormalized for webhooks/notifications

  -- File information
  original_filename text NOT NULL,
  file_size_bytes bigint NOT NULL,
  duration_seconds integer, -- Set after transcription completes
  language text, -- Detected language: 'en', 'es', 'mixed', etc.

  -- R2 storage paths
  r2_audio_key text NOT NULL, -- Path to uploaded audio file
  r2_transcript_key text, -- Path to completed transcript (null until done)

  -- Status tracking
  status text NOT NULL DEFAULT 'pending',
    -- 'pending' - Just uploaded, waiting for processing
    -- 'processing' - Modal is actively transcribing
    -- 'completed' - Transcription complete, ready to download
    -- 'failed' - Error occurred during processing

  error_message text, -- Error details if status='failed'

  -- Timestamps
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,

  -- Usage tracking helper (generated column)
  -- Uses UTC to prevent timezone manipulation
  created_at_month text GENERATED ALWAYS AS (
    to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM')
  ) STORED
);

-- =============================================
-- INDEXES
-- Optimize common query patterns
-- =============================================

-- Fast lookups by user
CREATE INDEX idx_transcriptions_user_id
  ON transcriptions(user_id);

-- Filter by status (for polling)
CREATE INDEX idx_transcriptions_status
  ON transcriptions(status);

-- Usage tracking: count by user and month
CREATE INDEX idx_transcriptions_user_month
  ON transcriptions(user_id, created_at_month);

-- Recent transcriptions (for history view)
CREATE INDEX idx_transcriptions_created_at
  ON transcriptions(user_id, created_at DESC);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- Protect user data with granular access control
-- =============================================

-- Enable RLS
ALTER TABLE transcriptions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view only their own transcriptions
CREATE POLICY "Users view own transcriptions"
  ON transcriptions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Users can create their own transcriptions
CREATE POLICY "Users create own transcriptions"
  ON transcriptions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Service role (Modal backend) can update any transcription
-- This allows Modal to update status, transcript_key, duration, etc.
CREATE POLICY "Service role updates transcriptions"
  ON transcriptions
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Policy: Service role can read all transcriptions (for webhooks)
CREATE POLICY "Service role reads all transcriptions"
  ON transcriptions
  FOR SELECT
  TO service_role
  USING (true);

-- =============================================
-- HELPER FUNCTION
-- Get monthly transcription count for a user
-- =============================================

CREATE OR REPLACE FUNCTION get_monthly_transcription_count(
  p_user_id uuid,
  p_month text DEFAULT to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM')
)
RETURNS integer
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT COUNT(*)::integer
  FROM transcriptions
  WHERE user_id = p_user_id
    AND created_at_month = p_month
    AND status IN ('pending', 'processing', 'completed');
$$;

-- Allow authenticated users to check their own count
GRANT EXECUTE ON FUNCTION get_monthly_transcription_count(uuid, text)
  TO authenticated;

-- =============================================
-- TRIGGER
-- Set email automatically from auth.users on insert
-- =============================================

CREATE OR REPLACE FUNCTION set_transcription_email()
RETURNS TRIGGER AS $$
BEGIN
  -- Auto-populate email from auth.users if not provided
  IF NEW.email IS NULL OR NEW.email = '' THEN
    SELECT email INTO NEW.email
    FROM auth.users
    WHERE id = NEW.user_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trigger_set_transcription_email
  BEFORE INSERT ON transcriptions
  FOR EACH ROW
  EXECUTE FUNCTION set_transcription_email();

-- =============================================
-- VERIFICATION QUERIES
-- Run these to verify the schema is correct
-- =============================================

-- Check table exists with correct columns
SELECT
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'transcriptions'
ORDER BY ordinal_position;

-- Check indexes
SELECT
  indexname,
  indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename = 'transcriptions'
ORDER BY indexname;

-- Check RLS is enabled
SELECT
  schemaname,
  tablename,
  rowsecurity as rls_enabled
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename = 'transcriptions';

-- Check policies
SELECT
  policyname,
  cmd,
  roles,
  qual,
  with_check
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'transcriptions'
ORDER BY policyname;

-- =============================================
-- SAMPLE TEST DATA (OPTIONAL)
-- Uncomment to insert test data for development
-- =============================================

/*
-- Get a test user ID (replace with actual user ID from auth.users)
DO $$
DECLARE
  test_user_id uuid;
BEGIN
  -- Get first user from auth.users
  SELECT id INTO test_user_id FROM auth.users LIMIT 1;

  IF test_user_id IS NOT NULL THEN
    -- Insert test transcription
    INSERT INTO transcriptions (
      user_id,
      email,
      original_filename,
      file_size_bytes,
      r2_audio_key,
      status
    ) VALUES (
      test_user_id,
      'test@example.com',
      'test-audio.mp3',
      1024000,
      'audio/test-user-id/test-audio.mp3',
      'pending'
    );

    RAISE NOTICE 'Test transcription created for user: %', test_user_id;
  ELSE
    RAISE NOTICE 'No users found. Create a user first.';
  END IF;
END $$;
*/

-- =============================================
-- USAGE EXAMPLES
-- =============================================

-- Count user's transcriptions this month
-- SELECT get_monthly_transcription_count('user-uuid-here');

-- Get user's recent transcriptions
-- SELECT * FROM transcriptions
-- WHERE user_id = 'user-uuid-here'
-- ORDER BY created_at DESC
-- LIMIT 10;

-- Check if user can upload (under free tier limit)
-- SELECT
--   get_monthly_transcription_count('user-uuid-here') as used_count,
--   3 as free_tier_limit,
--   (get_monthly_transcription_count('user-uuid-here') < 3) as can_upload;
