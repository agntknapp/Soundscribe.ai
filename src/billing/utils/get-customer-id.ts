import { createClient } from '@supabase/supabase-js';

/**
 * Get Paddle customer ID from Supabase for a given email
 * @param email - User's email address
 * @returns Customer ID or empty string if not found
 */
export async function getCustomerId(email?: string): Promise<string> {
  if (!email) {
    return '';
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('Missing Supabase configuration');
    return '';
  }

  // Use service role key for server-side queries
  const supabase = createClient(url, key);

  try {
    const { data } = await supabase
      .from('customers')
      .select('customer_id,email')
      .eq('email', email)
      .single();

    return data?.customer_id || '';
  } catch (error) {
    console.error('Error fetching customer ID:', error);
    return '';
  }
}
