import Head from 'next/head';
import Link from 'next/link';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Pricing } from '@/components/landing/Pricing';

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe | AI Transcription</title>
        <meta name="description" content="AI-powered transcription that actually works. Drop your video, get perfect subtitles in 100+ languages." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex flex-col bg-zinc-950">
        {/* Navbar with Sticky Upload & Theme Toggle */}
        <Navbar />

        {/* Sales Funnel: Hero (with Upload) -> Pricing */}
        <main className="flex-1">
          <Hero />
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
