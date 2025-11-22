import Head from 'next/head';
import Link from 'next/link';
import { ThemeToggle } from '@/shared/ui/theme-toggle';
import { HeroDropzone } from '../src/blocks/landing/hero-dropzone';
import { FeatureGrid } from '../src/blocks/landing/feature-grid';

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe Studio | AI Transcription</title>
        <meta name="description" content="Professional video transcription for creators." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen flex flex-col relative overflow-hidden text-foreground transition-colors duration-500">

        {/* === 1. Background Layer (Antigravity Style) === */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 grid-bg-pattern opacity-[0.08]" />
          {/* Ambient Glows */}
          <div className="absolute -top-1/4 -right-1/5 w-96 h-96 bg-primary/20 blur-[150px] rounded-full opacity-40 animate-pulse-slow" />
          <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/10 blur-[120px] rounded-full opacity-30" />
        </div>

        {/* === 2. Sticky Glass Navbar === */}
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

        {/* === 3. Main Content Layer === */}
        <main className="flex-1 flex flex-col items-center pt-20 pb-32 px-4 relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-16 space-y-6 animate-fade-in-up">
            {/* Themed Badge */}
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-card/70 backdrop-blur-sm text-xs font-medium text-primary shadow-md">
              <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              AI Powered Studio
            </div>

            {/* Headline with Tighter Tracking */}
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-foreground leading-none">
              Transcription for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Creators & Teams.
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed pt-4">
              Stop manually typing subtitles. Drag, drop, and get pixel-perfect
              captions, translations, and show notes in seconds.
            </p>
          </div>

          {/* Magnetic Dropzone (Glass Panel) */}
          <div className="w-full max-w-4xl mb-32 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <HeroDropzone />
          </div>

          {/* Feature Grid */}
          <div className="w-full max-w-6xl px-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                Everything you need
              </h2>
              <p className="text-lg text-muted-foreground">
                Professional-grade tools in a beautiful interface
              </p>
            </div>
            <FeatureGrid />
          </div>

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
