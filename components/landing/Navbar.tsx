"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Sun, Moon, Upload } from 'lucide-react';

export function Navbar() {
  const [showStickyUpload, setShowStickyUpload] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Sticky upload button logic
  useEffect(() => {
    const handleScroll = () => {
      // Show button after user scrolls down 400px
      if (window.scrollY > 400) {
        setShowStickyUpload(true);
      } else {
        setShowStickyUpload(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToUpload = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 w-full backdrop-blur-xl bg-zinc-950/80 border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg tracking-tight text-zinc-100 group">
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 transition-transform group-hover:scale-110">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <span className="hidden sm:inline">Soundscribe</span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Sticky Upload Button - Fades in after scroll */}
          <div
            className={`transition-all duration-500 ${
              showStickyUpload
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-4 pointer-events-none'
            }`}
          >
            <button
              onClick={scrollToUpload}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Upload File</span>
            </button>
          </div>

          {/* Invisible Theme Toggle - Barely visible until hover */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative text-zinc-500 hover:text-zinc-100 transition-colors p-2"
              aria-label="Toggle Theme"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute top-2 left-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </button>
          )}

          {/* Sign In */}
          <Link
            href="/login"
            className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
          >
            Sign In
          </Link>

          {/* Get Started */}
          <Link
            href="/pricing"
            className="text-sm font-semibold px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
