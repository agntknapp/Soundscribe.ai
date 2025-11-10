// src/shared/utils/supabase/client.ts
import { createClient } from '@supabase/supabase-js'

// Use typed environment variables for clarity
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string

// Create a single client instance for the app
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true, // recommended for browser clients
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})
