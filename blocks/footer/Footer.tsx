import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-foreground">Soundscribe</h3>
            <p className="text-sm text-muted-foreground">
              AI-powered transcription for audio and video files.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Legal</h4>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/terms"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
            </nav>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Built With</h4>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1 bg-background border rounded-full text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                Next.js
              </a>
              <a
                href="https://supabase.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1 bg-background border rounded-full text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                Supabase
              </a>
              <a
                href="https://paddle.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-3 py-1 bg-background border rounded-full text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                Paddle
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} Soundscribe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
