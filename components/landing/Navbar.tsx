"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Upload, Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true); // Default to dark
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 1. Handle Scroll Logic (Show button after 300px)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Handle Theme Toggle (Manual Class Switch)
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // 3. Handle "Sticky Upload" Click
  // This finds the hidden input in the Hero section (Step 4) and clicks it
  const triggerUpload = () => {
    const fileInput = document.getElementById("hero-upload-input");
    if (fileInput) {
      fileInput.click();
      // Optional: Smooth scroll back to top if needed
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen ? "glass border-b border-white/10 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-10">

          {/* LOGO */}
          <Link href="/" className="text-xl font-bold tracking-tight text-foreground z-50">
            Soundscribe
          </Link>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">

            {/* STICKY UPLOAD BUTTON (Only visible on scroll) */}
            <div
              className={`transition-all duration-500 transform ${
                scrolled
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-4 opacity-0 pointer-events-none"
              }`}
            >
              <button
                onClick={triggerUpload}
                className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-lg shadow-primary/20"
              >
                <Upload className="w-4 h-4" />
                <span>Upload File</span>
              </button>
            </div>

            {/* THEME TOGGLE (Invisible Style) */}
            <button
              onClick={toggleTheme}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary/50"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="md:hidden flex items-center gap-4">
             {/* Mobile Sticky Button (Icon Only) */}
             <div
              className={`transition-all duration-300 ${
                scrolled ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
              }`}
            >
              <button
                onClick={triggerUpload}
                className="p-2 bg-primary text-primary-foreground rounded-full shadow-lg"
              >
                <Upload className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-muted-foreground"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass border-b border-white/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
          <Link href="#" className="text-lg font-medium text-foreground py-2">Features</Link>
          <Link href="#" className="text-lg font-medium text-foreground py-2">Pricing</Link>
          <hr className="border-border" />
          <div className="flex items-center justify-between py-2">
            <span className="text-muted-foreground">Switch Theme</span>
            <button
              onClick={toggleTheme}
              className="p-2 bg-secondary rounded-full"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
