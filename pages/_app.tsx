import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { HeroUIProvider } from '@heroui/react';
import Navbar from '@/components/landing/Navbar';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <HeroUIProvider navigate={router.push}>
      <div className="font-sans min-h-screen flex flex-col dark">
        {/* Global Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>

        {/* Global Footer */}
        <footer className="py-8 border-t border-border mt-auto">
          <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Soundscribe. All rights reserved.
          </div>
        </footer>
      </div>
    </HeroUIProvider>
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button, Card, CardBody, CardHeader, CardFooter, Chip, Divider } from "@heroui/react";
import { UploadCloud, Sparkles, Check, FileAudio, Zap } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="min-h-screen bg-black text-foreground selection:bg-primary-500/30">
      
      {/* 1. STICKY NAVBAR (The Sales Funnel Anchor) */}
      <Navbar 
        isBordered 
        shouldHideOnScroll 
        maxWidth="xl"
        className="fixed top-0 bg-black/60 backdrop-blur-lg border-white/5 z-50"
      >
        <NavbarBrand>
          <span className="font-bold text-xl tracking-tight text-white">SOUNDSCRIBE</span>
        </NavbarBrand>
        <NavbarContent justify="end">
          <NavbarItem className="hidden sm:flex">
            <Link href="#" className="text-zinc-400 hover:text-white text-sm">Login</Link>
          </NavbarItem>
          <NavbarItem>
            {/* The "Always Visible" Call to Action */}
            <Button as={Link} color="primary" href="#" variant="shadow" className="font-semibold">
              Try for Free
            </Button>
          </NavbarItem>
        </NavbarContent>
      </Navbar>

      <main className="flex flex-col items-center pt-32 px-6 pb-20">
        
        {/* 2. HERO HEADER */}
        <div className="text-center max-w-4xl mb-12 relative z-10">
          <Chip 
            variant="flat" 
            color="secondary" 
            startContent={<Sparkles size={14} />}
            className="mb-6 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
          >
            V2 Engine Now Live
          </Chip>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Transcribe Audio <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Faster than Real-time.
            </span>
          </h1>
          
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
            Upload your file below. Get 99% accurate text in seconds. <br />
            <span className="text-zinc-300 font-medium">No credit card required for first 45 minutes.</span>
          </p>
        </div>

        {/* 3. THE UPLOAD ZONE (The "Main Character") */}
        <Card 
          isBlurred 
          className="w-full max-w-3xl min-h-[300px] border-none bg-white/5 mb-24 z-10"
          shadow="lg"
        >
          <CardBody className="flex flex-col items-center justify-center text-center p-10 border-2 border-dashed border-white/10 rounded-xl hover:border-primary/50 hover:bg-white/5 transition-all cursor-pointer group">
            <input type="file" ref={fileInputRef} className="hidden" />
            
            <div className="p-6 bg-zinc-900 rounded-full mb-6 group-hover:scale-110 transition-transform shadow-2xl">
              <UploadCloud size={48} className="text-primary-400" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">Drop Audio or Video</h3>
            <p className="text-zinc-500 mb-8">MP3, WAV, MP4, M4A (Max 2GB)</p>

            <Button 
              size="lg" 
              color="primary" 
              variant="shadow" 
              className="font-bold px-10 w-full max-w-sm"
              onPress={() => fileInputRef.current?.click()}
            >
              Select File
            </Button>
          </CardBody>
        </Card>

        {/* 4. PRICING CARDS (Immediate upsell) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full relative z-10">
          
          {/* Free Tier */}
          <Card className="border border-white/5 bg-black/40 p-4">
            <CardHeader className="flex flex-col items-start gap-2 pb-0">
              <h4 className="text-lg font-bold text-white">Starter</h4>
              <p className="text-3xl font-bold text-white">$0 <span className="text-sm font-normal text-zinc-500">/mo</span></p>
            </CardHeader>
            <CardBody>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex gap-2"><Check size={16} className="text-zinc-600" /> 45 minutes / month</li>
                <li className="flex gap-2"><Check size={16} className="text-zinc-600" /> Standard Speed</li>
                <li className="flex gap-2"><Check size={16} className="text-zinc-600" /> TXT Export</li>
              </ul>
            </CardBody>
            <CardFooter>
              <Button fullWidth variant="flat" className="bg-zinc-800 text-white">Current Plan</Button>
            </CardFooter>
          </Card>

          {/* PRO Tier (Highlighted) */}
          <Card className="border-2 border-primary/50 bg-primary/5 p-4 relative overflow-visible transform md:-translate-y-4">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              MOST POPULAR
            </div>
            <CardHeader className="flex flex-col items-start gap-2 pb-0">
              <h4 className="text-lg font-bold text-primary-400">Pro Creator</h4>
              <p className="text-3xl font-bold text-white">$9 <span className="text-sm font-normal text-zinc-500">/mo</span></p>
            </CardHeader>
            <CardBody>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex gap-2"><Check size={16} className="text-primary" /> <span className="font-bold text-white">Unlimited Uploads</span></li>
                <li className="flex gap-2"><Check size={16} className="text-primary" /> Human-level Accuracy</li>
                <li className="flex gap-2"><Check size={16} className="text-primary" /> Speaker ID</li>
                <li className="flex gap-2"><Check size={16} className="text-primary" /> SRT & VTT Export</li>
              </ul>
            </CardBody>
            <CardFooter>
              <Button fullWidth color="primary" variant="shadow" className="font-bold shadow-primary/20">
                Start Free Trial
              </Button>
            </CardFooter>
          </Card>

          {/* Agency Tier */}
          <Card className="border border-white/5 bg-black/40 p-4">
            <CardHeader className="flex flex-col items-start gap-2 pb-0">
              <h4 className="text-lg font-bold text-white">Agency</h4>
              <p className="text-3xl font-bold text-white">Custom</p>
            </CardHeader>
            <CardBody>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex gap-2"><Check size={16} className="text-zinc-600" /> API Access</li>
                <li className="flex gap-2"><Check size={16} className="text-zinc-600" /> Custom Models</li>
                <li className="flex gap-2"><Check size={16} className="text-zinc-600" /> SSO & Invoicing</li>
              </ul>
            </CardBody>
            <CardFooter>
              <Button fullWidth variant="bordered" className="border-zinc-700 text-white">Contact Sales</Button>
            </CardFooter>
          </Card>

        </div>

        {/* Background decoration */}
        <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black pointer-events-none -z-10" />
      
      </main>
    </div>
  );
}