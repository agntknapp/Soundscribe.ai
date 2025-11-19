import type { AppProps } from 'next/app';
import '@/frontend/styles/globals.css';
import '@/frontend/styles/home-page.css';
import { Toaster } from '@/frontend/components/ui/toaster';
import { SessionContextProvider } from '@supabase/auth-helpers-react';
import { createPagesBrowserClient } from '@supabase/auth-helpers-nextjs';
import { useState } from 'react';

export default function App({ Component, pageProps }: AppProps) {
  // Create Supabase client once per app lifecycle
  const [supabaseClient] = useState(() => createPagesBrowserClient());

  return (
    <SessionContextProvider
      supabaseClient={supabaseClient}
      initialSession={pageProps.initialSession}
    >
      <Component {...pageProps} />
      <Toaster />
    </SessionContextProvider>
  );
}
