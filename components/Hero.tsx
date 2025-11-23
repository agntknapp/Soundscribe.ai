import { useState, useRef } from "react";
import { UploadCloud, Loader2, CheckCircle2 } from "lucide-react";

export default function Hero() {
  const [isHovering, setIsHovering] = useState(false);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'done'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setStatus('uploading');
      // SIMULATE UPLOAD - Replace this with your actual API call later
      setTimeout(() => setStatus('done'), 2000);
    }
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 overflow-hidden pt-20">

      {/* Background Gradients (Mobile Safe) */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none opacity-50 mix-blend-screen" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none opacity-50" />

      <div className="text-center mb-12 relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          v2.0 Engine Live
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Transcribe audio <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            faster than real-time.
          </span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Stop scrubbing through timelines. Upload your audio and get 99% accurate text, speaker detection, and summaries in seconds.
        </p>
      </div>

      {/* THE MAGIC CARD (Upload Zone) */}
      <div
        className="relative group cursor-pointer w-full max-w-2xl mx-auto"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onClick={() => fileInputRef.current?.click()}
      >
        {/* Animated Border Beam Effect */}
        <div className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 ${status === 'uploading' ? 'animate-pulse opacity-50' : ''}`}></div>

        <div className="relative w-full bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-xl p-8 md:p-16 flex flex-col items-center justify-center text-center transition-all duration-300 group-hover:bg-zinc-900/90">

          <input
            type="file"
            id="hero-upload-input" // This ID is what the Navbar looks for!
            ref={fileInputRef}
            className="hidden"
            onChange={handleFile}
            accept="audio/*,video/*"
          />

          {status === 'idle' && (
            <>
              <div className="p-5 bg-zinc-900 rounded-full border border-white/5 group-hover:scale-110 group-hover:border-indigo-500/50 transition-all duration-300 shadow-2xl shadow-black/50">
                <UploadCloud className="w-10 h-10 text-zinc-400 group-hover:text-indigo-400 transition-colors" />
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-xl font-semibold text-white group-hover:text-indigo-100 transition-colors">
                  Click to upload audio or video
                </p>
                <p className="text-sm text-zinc-500">
                  Supports MP3, WAV, M4A, MP4 (Max 2GB)
                </p>
              </div>
            </>
          )}

          {status === 'uploading' && (
            <div className="flex flex-col items-center py-4">
              <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
              <p className="text-lg font-medium text-white">Uploading...</p>
              <p className="text-sm text-zinc-500">Securely processing your file</p>
            </div>
          )}

          {status === 'done' && (
            <div className="flex flex-col items-center py-4 animate-in zoom-in-95 duration-300">
              <div className="p-4 bg-emerald-500/10 rounded-full mb-4 border border-emerald-500/20">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <p className="text-xl font-medium text-white">Upload Complete!</p>
              <button className="mt-6 px-6 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10">
                View Transcript
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 flex items-center gap-6 text-sm text-zinc-600 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
        <span>Trusted by creators at</span>
        <span className="font-semibold text-zinc-500">NETFLIX</span>
        <span className="font-semibold text-zinc-500">Spotify</span>
        <span className="font-semibold text-zinc-500">BBC</span>
      </div>
    </section>
  );
}
