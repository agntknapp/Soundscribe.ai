"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Button,
} from "@heroui/react";
import { Upload, Sun, Moon } from "lucide-react";

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Handle Scroll Logic (Show upload button after 300px)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Theme Toggle
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Trigger Upload Click
  const triggerUpload = () => {
    const fileInput = document.getElementById("hero-upload-input");
    if (fileInput) {
      fileInput.click();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Navbar
      isBlurred
      maxWidth="xl"
      className="fixed top-0"
      classNames={{
        wrapper: "px-6",
        base: scrolled ? "bg-zinc-900/60" : "bg-transparent",
      }}
    >
      {/* Logo/Brand */}
      <NavbarBrand>
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          Soundscribe
        </Link>
      </NavbarBrand>

      {/* Desktop Content */}
      <NavbarContent className="hidden md:flex gap-4" justify="end">
        {/* Sticky Upload Button (Desktop) */}
        <NavbarItem
          className={`transition-all duration-500 transform ${
            scrolled
              ? "translate-y-0 opacity-100"
              : "-translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          <Button
            color="primary"
            variant="shadow"
            size="sm"
            startContent={<Upload className="w-4 h-4" />}
            onClick={triggerUpload}
          >
            Upload File
          </Button>
        </NavbarItem>

        {/* Theme Toggle */}
        <NavbarItem>
          <Button
            isIconOnly
            variant="light"
            size="sm"
            onClick={toggleTheme}
            className="text-zinc-400 hover:text-white"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </NavbarItem>
      </NavbarContent>

      {/* Mobile Menu */}
      <NavbarContent className="md:hidden" justify="end">
        {/* Mobile Sticky Upload (Icon Only) */}
        <NavbarItem
          className={`transition-all duration-300 ${
            scrolled ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
          }`}
        >
          <Button
            isIconOnly
            color="primary"
            variant="shadow"
            size="sm"
            onClick={triggerUpload}
          >
            <Upload className="w-5 h-5" />
          </Button>
        </NavbarItem>

        <NavbarMenuToggle />
      </NavbarContent>

      {/* Mobile Menu Dropdown */}
      <NavbarMenu className="bg-zinc-900/95 backdrop-blur-xl">
        <NavbarMenuItem>
          <Link href="#features" className="w-full text-lg text-white py-3">
            Features
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <Link href="#pricing" className="w-full text-lg text-white py-3">
            Pricing
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem className="border-t border-white/10 pt-4 mt-2">
          <div className="flex items-center justify-between w-full">
            <span className="text-zinc-400">Switch Theme</span>
            <Button
              isIconOnly
              variant="flat"
              size="sm"
              onClick={toggleTheme}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}
