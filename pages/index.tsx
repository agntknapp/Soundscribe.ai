import Head from 'next/head';
import Link from 'next/link';
import { ThemeToggle } from '@/shared/ui/theme-toggle';
import { HeroDropzone } from '../src/blocks/landing/hero-dropzone';
import { FeatureGrid } from '../src/blocks/landing/feature-grid';

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe | AI Transcription Studio</title>
        <meta name="description" content="Professional audio & video transcription for creators and enterprises." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Main Layout */}
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-background text-foreground">

        {/* Ambient Background Effects */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-primary/10 blur-[120px] rounded-full opacity-50 animate-pulse-slow" />
          <div className="absolute top-[40%] -right-[10%] w-[50vw] h-[50vw] bg-accent/10 blur-[100px] rounded-full opacity-30 animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </div>

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundSize: '40px 40px',
            backgroundImage: 'radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)'
          }} />
        </div>

        {/* Navbar */}
        <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-50 relative">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span className="hidden sm:inline">Soundscribe</span>
          </Link>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-full hover:bg-secondary"
            >
              Sign In
            </Link>
          </div>
        </header>

        {/* Hero Content */}
        <main className="flex-1 flex flex-col items-center pt-12 md:pt-20 pb-32 px-4 relative z-10">

          {/* Hero Text */}
          <div className="text-center max-w-4xl mx-auto mb-16 space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-border bg-card/50 backdrop-blur-sm text-xs font-medium text-muted-foreground shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
              AI-Powered Studio
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-tight">
              Transcription for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-accent animate-gradient">
                creators & pros.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stop manually typing subtitles. Drag, drop, and get pixel-perfect
              captions, translations, and show notes in seconds.
            </p>
          </div>

          {/* Magnetic Dropzone */}
          <div className="w-full max-w-4xl mb-32 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <HeroDropzone />
          </div>

          {/* Feature Grid */}
          <div className="w-full max-w-6xl px-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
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

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </>
  );
}
