import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Button } from '@/frontend/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/ui/card';

export default function CheckoutSuccessPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/dashboard');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted p-6">
      <Card className="w-full max-w-lg shadow-xl border-primary/20">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 ring-8 ring-emerald-500/10">
            <svg
              className="h-10 w-10 text-emerald-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <CardTitle className="text-3xl font-bold text-foreground">Payment Successful!</CardTitle>
          <CardDescription className="text-base mt-3">
            Thank you for subscribing to Soundscribe
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pb-8">
          <p className="text-center text-muted-foreground">
            Your subscription is now active. You'll receive a confirmation email shortly with all the details.
          </p>
          <div className="space-y-4 pt-4">
            <p className="text-center text-sm text-muted-foreground">
              Redirecting to dashboard in <span className="font-semibold text-primary">{countdown}</span> seconds...
            </p>
            <Link href="/dashboard" className="block">
              <Button className="w-full" size="lg">
                Go to Dashboard Now
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
