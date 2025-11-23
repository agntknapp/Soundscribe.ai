import Head from 'next/head';
import Link from 'next/link';
import { ThemeToggle } from '@/shared/ui/theme-toggle';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Pricing } from '@/components/landing/Pricing';
import { Reviews } from '@/components/landing/Reviews';

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe Studio | AI Transcription</title>
        <meta name="description" content="Professional video transcription for creators." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex flex-col relative overflow-hidden text-foreground transition-colors duration-500">
        {/* Sticky Glass Navbar */}
        <header className="sticky top-0 w-full backdrop-blur-md bg-background/80 border-b border-border/50 transition-colors duration-500 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground shadow-md shadow-primary/20 transition-transform group-hover:scale-110">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <span className="hidden sm:inline">Soundscribe Studio</span>
            </Link>

            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link
                href="/login"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg hover:bg-secondary/50 border border-border"
              >
                Sign In
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <Hero />
          <Features />
          <Reviews />
          <Pricing />
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-border/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground">
                © 2024 Soundscribe. All rights reserved.
              </p>
              <div className="flex gap-6">
                <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Pricing
                </Link>
                <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Login
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
