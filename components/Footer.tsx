import { Link } from "@heroui/react";
import { Twitter, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-black pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1">
          <span className="text-xl font-bold text-white tracking-tight">SOUNDSCRIBE</span>
          <p className="text-zinc-500 text-sm mt-4">
            AI-powered transcription for the modern era.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-medium text-sm">Product</h4>
          <Link href="/pricing" className="text-zinc-500 hover:text-zinc-300 text-sm">Pricing</Link>
          <Link href="/features" className="text-zinc-500 hover:text-zinc-300 text-sm">Features</Link>
          <Link href="/api" className="text-zinc-500 hover:text-zinc-300 text-sm">API</Link>
        </div>

        {/* Links Column 2 */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-medium text-sm">Company</h4>
          <Link href="/about" className="text-zinc-500 hover:text-zinc-300 text-sm">About</Link>
          <Link href="/blog" className="text-zinc-500 hover:text-zinc-300 text-sm">Blog</Link>
          <Link href="mailto:support@soundscribe.ai" className="text-zinc-500 hover:text-zinc-300 text-sm">Contact</Link>
        </div>

        {/* Links Column 3 */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-medium text-sm">Legal</h4>
          <Link href="/privacy" className="text-zinc-500 hover:text-zinc-300 text-sm">Privacy</Link>
          <Link href="/terms" className="text-zinc-500 hover:text-zinc-300 text-sm">Terms</Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-xs">
          © {new Date().getFullYear()} Soundscribe AI. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="#" className="text-zinc-500 hover:text-white"><Twitter size={18} /></Link>
          <Link href="#" className="text-zinc-500 hover:text-white"><Github size={18} /></Link>
        </div>
      </div>
    </footer>
  );
}
