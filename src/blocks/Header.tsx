import Link from 'next/link';
import { Button } from '@/frontend/components/ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
          Soundscribe
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="font-semibold">
              Try Free
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
