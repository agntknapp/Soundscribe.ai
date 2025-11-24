import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata = {
  title: 'Soundscribe',
  description: 'AI Transcription & Dubbing',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        {/* The AppRouterCacheProvider is critical for MUI SSR performance */}
        <AppRouterCacheProvider>
           {children}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
