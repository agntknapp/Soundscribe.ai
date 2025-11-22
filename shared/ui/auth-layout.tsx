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
    <div className="min-h-screen bg-gradient-to-b from-background via-black to-background flex flex-col items-center justify-center p-4">
      {/* Background gradient elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 hover:opacity-80 transition">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-foreground text-lg">Soundscribe</span>
          </Link>
        </div>

        <Card className="border border-border bg-background/80 backdrop-blur shadow-2xl">
          <CardHeader className="space-y-2 border-b border-border">
            <CardTitle className="text-2xl font-bold text-foreground">{title}</CardTitle>
            <CardDescription className="text-muted-foreground">{description}</CardDescription>
          </CardHeader>

          <CardContent className="pt-6 space-y-6">{children}</CardContent>

          {footerText && footerLink && (
            <CardFooter className="border-t border-border flex flex-col space-y-4 pt-6">
              <div className="text-sm text-center text-muted-foreground">
                {footerText}{' '}
                <Link
                  href={footerLink.href}
                  className="text-primary hover:text-primary/80 font-semibold transition"
                >
                  {footerLink.label}
                </Link>
              </div>
            </CardFooter>
          )}
        </Card>

        {/* Footer text */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
