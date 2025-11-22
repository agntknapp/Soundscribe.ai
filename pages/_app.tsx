import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import '@/styles/home-page.css';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/shared/ui/toaster';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <Component {...pageProps} />
      <Toaster />
    </ThemeProvider>
  );
}
