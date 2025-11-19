-- Backfill user_profiles for existing auth.users
-- This creates profiles for any users who signed up before the trigger was added

-- =============================================
-- BACKFILL EXISTING USERS
-- =============================================

-- Create profiles for any existing auth.users who don't have profiles
INSERT INTO public.user_profiles (
  id,
  user_id,
  email,
  subscription_tier,
  subscription_status,
  minutes_used,
  minutes_limit,
  reset_date,
  created_at
)
SELECT
  u.id,
  u.id,
  u.email,
  'free',
  'active',
  0,
  60,
  CURRENT_DATE + INTERVAL '1 month',
  u.created_at
FROM auth.users u
LEFT JOIN public.user_profiles p ON u.id = p.id
WHERE p.id IS NULL;  -- Only insert if profile doesn't exist

-- =============================================
-- VERIFICATION
-- =============================================

-- Count auth.users
SELECT COUNT(*) as total_auth_users FROM auth.users;

-- Count user_profiles
SELECT COUNT(*) as total_user_profiles FROM public.user_profiles;

-- Check for any missing profiles (should return 0 rows)
SELECT
  u.id,
  u.email,
  u.created_at,
  'Missing profile' as issue
FROM auth.users u
LEFT JOIN public.user_profiles p ON u.id = p.id
WHERE p.id IS NULL;

-- Show recent profiles
SELECT
  id,
  email,
  subscription_tier,
  subscription_status,
  minutes_used,
  minutes_limit,
  created_at
FROM public.user_profiles
ORDER BY created_at DESC
LIMIT 10;
