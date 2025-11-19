import type { AppProps } from 'next/app';
import '@/common/styles/globals.css';
import '@/common/styles/home-page.css';
import { Toaster } from '@/common/ui/toaster';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Toaster />
    </>
  );
}
