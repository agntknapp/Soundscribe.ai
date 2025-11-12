import Link from 'next/link';
import { Button } from '@/frontend/components/ui/button';
import { User } from '@supabase/supabase-js';

interface HeroSectionProps {
  user?: User | null;
}

export function HeroSection({ user }: HeroSectionProps) {
  return (
    <section className={'mx-auto max-w-7xl px-[32px] relative flex items-center justify-between mt-16 mb-12'}>
      <div className={'text-center w-full '}>
        <h1 className={'text-[48px] leading-[48px] md:text-[80px] md:leading-[80px] tracking-[-1.6px] font-medium'}>
          Transcribe audio
          <br />
          in seconds with AI
        </h1>
        <p className={'mt-6 text-[18px] leading-[27px] md:text-[20px] md:leading-[30px]'}>
          Sign up free — 3 transcriptions every month, no credit card required
        </p>

        <div className={'mt-8 flex items-center justify-center gap-4'}>
          {user ? (
            <Button size="lg" asChild>
              <Link href="/upload">Start Transcribing</Link>
            </Button>
          ) : (
            <>
              <Button size="lg" asChild>
                <Link href="/login">Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Plans</Link>
              </Button>
            </>
          )}
        </div>

        <p className={'mt-4 text-sm text-muted-foreground'}>
          Always free plan • Upgrade anytime for unlimited
        </p>
      </div>
    </section>
  );
}
