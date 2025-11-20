import { ReactNode } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/ui/card';

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  footerText?: string;
  footerLink?: {
    text: string;
    href: string;
    label: string;
  };
}

export function AuthLayout({
  title,
  description,
  children,
  footerText,
  footerLink,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-black to-zinc-950 flex flex-col items-center justify-center p-4">
      {/* Background gradient elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 hover:opacity-80 transition">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <span className="text-black font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-white text-lg">Soundscribe</span>
          </Link>
        </div>

        <Card className="border border-zinc-800 bg-zinc-950/80 backdrop-blur shadow-2xl">
          <CardHeader className="space-y-2 border-b border-zinc-800">
            <CardTitle className="text-2xl font-bold text-white">{title}</CardTitle>
            <CardDescription className="text-zinc-400">{description}</CardDescription>
          </CardHeader>

          <CardContent className="pt-6 space-y-6">{children}</CardContent>

          {footerText && footerLink && (
            <CardFooter className="border-t border-zinc-800 flex flex-col space-y-4 pt-6">
              <div className="text-sm text-center text-zinc-400">
                {footerText}{' '}
                <Link
                  href={footerLink.href}
                  className="text-amber-500 hover:text-amber-400 font-semibold transition"
                >
                  {footerLink.label}
                </Link>
              </div>
            </CardFooter>
          )}
        </Card>

        {/* Footer text */}
        <p className="text-center text-xs text-zinc-500 mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
