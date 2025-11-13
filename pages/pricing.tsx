/// REMOVED_EDGE: export const runtime = 'server';

import { GetServerSideProps } from 'next';
import { Pricing } from '@/frontend/components/home/pricing/pricing';
import Link from 'next/link';

interface PricingPageProps {
  country: string;
}

export default function PricingPage({ country }: PricingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Soundscribe
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/login" className="text-sm hover:underline">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-sm px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your needs. All plans include our core transcription features.
          </p>
        </div>

        <Pricing country={country} />
      </main>

      <footer className="border-t mt-24">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Soundscribe. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Get user's country from headers for localized pricing
  const country = context.req.headers['cf-ipcountry'] || 'US';

  return {
    props: {
      country: typeof country === 'string' ? country : 'US',
    },
  };
};
