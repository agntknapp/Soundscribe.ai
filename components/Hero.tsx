import { useState, useRef } from "react";
import { Card, CardBody, Button } from "@heroui/react";
import { UploadCloud, Loader2, CheckCircle2, Sparkles } from "lucide-react";

export default function Hero() {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'done'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setStatus('uploading');
      // SIMULATION - Connect to your API here
      setTimeout(() => setStatus('done'), 2000);
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 pt-20 overflow-hidden bg-zinc-950">

      {/* GEOMETRIC GRID BACKGROUND */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      <div className="absolute inset-0 bg-zinc-950 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />

      <div className="text-center mb-16 relative z-10 max-w-4xl mx-auto">

        {/* MICRO-ACCENT BADGE */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-300 text-xs font-medium mb-8 backdrop-blur-md">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span className="tracking-wide">AI-Powered Engine v2.0</span>
        </div>

        {/* HIGH CONTRAST HEADLINE */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl">
          Transcribe audio <br />
          <span className="relative whitespace-nowrap">
            faster than real-time.
            <svg className="absolute w-full h-3 -bottom-2 left-0 text-indigo-500 opacity-80" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C25.7501 9.99995 84.0815 13.5 105.821 5.99996C127.561 -1.50004 180.208 -1.49996 197.979 5.49996" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
          </span>
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          Stop scrubbing through timelines. Get 99% accurate text, speaker detection, and summaries in seconds.
        </p>

        {/* HEROUI BUTTON (Replaces custom "Sliver" button) */}
        <div className="flex justify-center gap-4">
          <Button
            size="lg"
            color="primary"
            variant="shadow"
            className="font-medium tracking-wide"
            onClick={() => fileInputRef.current?.click()}
          >
            Start Uploading Free
          </Button>
        </div>
      </div>

      {/* HEROUI CARD (Replaces custom glass upload zone) */}
      <Card
        isBlurred
        className="w-full max-w-2xl mx-auto border-white/10 bg-black/40 cursor-pointer"
        isPressable
        onPress={() => fileInputRef.current?.click()}
      >
        <CardBody className="p-10 md:p-14 flex flex-col items-center justify-center text-center">
          <input
            type="file"
            id="hero-upload-input"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFile}
            accept="audio/*,video/*"
          />

          {status === 'idle' && (
            <>
              <div className="p-5 bg-zinc-900/80 rounded-full border border-white/5 mb-6">
                <UploadCloud className="w-10 h-10 text-zinc-400" />
              </div>
              <p className="text-xl font-semibold text-white mb-2">
                Click to upload audio or video
              </p>
              <p className="text-sm text-zinc-500">
                MP3, WAV, MP4 (Max 2GB)
              </p>
            </>
          )}

          {status === 'uploading' && (
            <div className="flex flex-col items-center py-4">
              <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
              <p className="text-lg font-medium text-white">Processing...</p>
            </div>
          )}

          {status === 'done' && (
            <div className="flex flex-col items-center py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4" />
              <p className="text-xl font-medium text-white">Ready!</p>
            </div>
          )}
        </CardBody>
      </Card>
    </section>
  );
}
