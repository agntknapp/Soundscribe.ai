import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import '@/styles/home-page.css';
import { Toaster } from '@/shared/ui/toaster';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Toaster />
    </>
  );
}
