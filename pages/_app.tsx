import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import '@/styles/home-page.css';
import { Toaster } from '@/components/ui/toaster';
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
