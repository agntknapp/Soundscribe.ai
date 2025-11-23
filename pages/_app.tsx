import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { HeroUIProvider } from '@heroui/react';
import Navbar from '@/components/landing/Navbar';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <HeroUIProvider navigate={router.push}>
      <div className="font-sans min-h-screen flex flex-col dark">
        {/* Global Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>

        {/* Global Footer */}
        <footer className="py-8 border-t border-border mt-auto">
          <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Soundscribe. All rights reserved.
          </div>
        </footer>
      </div>
    </HeroUIProvider>
  );
}
