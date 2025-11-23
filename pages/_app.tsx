import type { AppProps } from 'next/app';
import { HeroUIProvider } from '@heroui/react';
import { useRouter } from 'next/router';
import '@/styles/globals.css';
import Head from 'next/head';
import LandingNavbar from '@/components/landing/Navbar';
import Footer from '@/components/Footer';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <HeroUIProvider navigate={router.push}>
      <Head>
        <title>Soundscribe</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="dark text-foreground bg-background min-h-screen flex flex-col">
        {/* Global Navbar */}
        <LandingNavbar />

        {/* Main Content */}
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </HeroUIProvider>
  );
}
