import Head from 'next/head';
import Link from 'next/link';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Pricing } from '@/components/landing/Pricing';
import { Reviews } from '@/components/landing/Reviews';

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe | AI Transcription</title>
        <meta name="description" content="AI-powered transcription that actually works. Drop your video, get perfect subtitles in 100+ languages." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex flex-col bg-zinc-950">
        {/* Minimalist Glass Navbar */}
        <header className="sticky top-0 w-full backdrop-blur-xl bg-zinc-950/80 border-b border-white/10 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight text-zinc-100 group">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 transition-transform group-hover:scale-110">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <span className="hidden sm:inline">Soundscribe</span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
              >
                Sign In
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-semibold px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
              >
                Get Started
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

        {/* Minimalist Footer */}
        <footer className="border-t border-white/10 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-zinc-500">
                © 2024 Soundscribe. All rights reserved.
              </p>
              <div className="flex gap-6">
                <Link href="/pricing" className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
                  Pricing
                </Link>
                <Link href="/login" className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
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
