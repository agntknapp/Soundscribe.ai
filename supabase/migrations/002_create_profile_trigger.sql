-- Auto-create user profiles on signup
-- This ensures every auth.users row gets a corresponding user_profiles row

-- =============================================
-- PROFILE AUTO-CREATION FUNCTION
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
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
  VALUES (
    NEW.id,           -- Use auth.users.id as primary key
    NEW.id,           -- Also store in user_id for compatibility
    NEW.email,
    'free',           -- Default to free tier
    'active',
    0,                -- Start with 0 minutes used
    60,               -- 60 minute free quota
    CURRENT_DATE + INTERVAL '1 month',
    NOW()
  )
  ON CONFLICT (id) DO NOTHING; -- Prevent duplicate inserts

  RETURN NEW;
END;
$$;

-- =============================================
-- PROFILE AUTO-CREATION TRIGGER
-- =============================================

-- Drop old trigger if exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create new trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- VERIFICATION
-- =============================================

-- Check trigger exists
SELECT
  trigger_name,
  event_object_table,
  action_timing,
  event_manipulation
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';
