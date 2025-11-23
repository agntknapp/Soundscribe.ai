import Head from 'next/head';
import Navbar from "@/components/landing/Navbar";
import Pricing from "@/components/landing/Pricing";
import { UploadCloud } from "lucide-react";

export default function Home() {
  return (
    <>
      <Head>
        <title>Soundscribe | AI Transcription</title>
        <meta name="description" content="Upload your audio or video. Get 99% accurate text, speaker detection, and summaries in seconds." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-zinc-950 selection:bg-indigo-500/30">
        <Navbar />

        {/* HERO SECTION */}
        <section className="relative pt-40 pb-20 px-6">
          {/* Background Gradients */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px]" />
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8">
              Transcribe audio <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                faster than real-time.
              </span>
            </h1>

            <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
              Upload your audio or video. Get 99% accurate text, speaker detection, and summaries in seconds.
            </p>

            {/* THE GIANT UPLOAD ZONE */}
            <div className="max-w-2xl mx-auto bg-zinc-900/50 border-2 border-dashed border-zinc-700 hover:border-indigo-500/50 rounded-3xl p-12 transition-all cursor-pointer group backdrop-blur-sm">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="p-4 rounded-full bg-zinc-800 group-hover:bg-indigo-600/20 transition-colors">
                  <UploadCloud className="w-10 h-10 text-zinc-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-zinc-200 group-hover:text-white">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-zinc-500 mt-1">
                    MP3, WAV, MP4, M4A (up to 2GB)
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-sm text-zinc-500">
              Trusted by 10,000+ creators at companies like Netflix, Spotify, and BBC.
            </p>
          </div>
        </section>

        {/* PRICING SECTION */}
        <Pricing />

        {/* SIMPLE FOOTER */}
        <footer className="py-12 border-t border-white/5 text-center">
          <p className="text-zinc-600 text-sm">© 2025 Soundscribe. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}
