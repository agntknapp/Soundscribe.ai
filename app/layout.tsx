import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import AppTheme from '@/modules/shared-theme/AppTheme';
// import { Roboto } from 'next/font/google';

// Temporarily disabled due to Google Fonts fetch issue in build environment
// const roboto = Roboto({
//   weight: ['300', '400', '500', '700'],
//   subsets: ['latin'],
//   display: 'swap',
//   variable: '--font-roboto',
// });

export const metadata = {
  title: 'Soundscribe',
  description: 'AI Transcription & Dubbing',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* The AppRouterCacheProvider is critical for MUI SSR performance */}
        <AppRouterCacheProvider>
          <AppTheme>
            {children}
          </AppTheme>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
