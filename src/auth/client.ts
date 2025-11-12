import { createBrowserClient } from '@supabase/ssr';

export function createClient(): ReturnType<typeof createBrowserClient> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  // Prefer new publishable key, fallback to legacy anon key
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
              process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    // Environment not provided (likely during build/prerender). Return null
    // and let callers handle the absence of a Supabase client.
    return null;
  }

  return createBrowserClient(url, key);
}
