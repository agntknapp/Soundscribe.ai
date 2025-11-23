import type { AppProps } from 'next/app';
import Navbar from '@/components/landing/Navbar';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="font-sans min-h-screen flex flex-col">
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
  );
}
