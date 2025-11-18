import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Head from 'next/head';

// Components
import { WorkspaceHeader } from '@/components/workspace/workspace-header';
import { LibrarySidebar } from '@/components/workspace/library-sidebar';
import { EditorBench } from '@/components/workspace/editor-bench';
import { IntelligenceDeck } from '@/components/workspace/intelligence-deck';

// Hooks & Data
import { useSidebarState } from '@/hooks/use-sidebar-state';
import { MOCK_FILES } from '@/lib/mock-data';
import type { TranscriptionFile, User } from '@/lib/types';

export default function WorkspacePage() {
  // ⚠️ TODO (Code): Replace with real Supabase auth & data
  const [user] = useState<User>({ 
    id: '123', 
    email: 'demo@example.com',
    name: 'Alex',
    tier: 'free', 
    minutes_used: 23, 
    minutes_limit: 60 
  });

  // Layout State
  const [sidebarOpen, setSidebarOpen] = useSidebarState();
  const [deckOpen, setDeckOpen] = useState(true);

  // Editor State
  const [activeFile, setActiveFile] = useState<TranscriptionFile | null>(MOCK_FILES[0]);
  const [activeTab, setActiveTab] = useState('speakers');
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Responsive Deck Logic (Hide on mobile initially)
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setDeckOpen(false);
    }
  }, []);

  // Mock Playback Loop (⚠️ TODO (Code): Replace with ReactPlayer callback)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && activeFile) {
      interval = setInterval(() => {
        setCurrentTime(prev => (prev >= activeFile.duration ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeFile]);

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden selection:bg-indigo-500/30">
      <Head>
        <title>Workspace | Soundscribe.ai</title>
      </Head>
      
      <WorkspaceHeader 
        user={user} 
        currentFileName={activeFile?.name}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
      />

      <div className="flex flex-1 overflow-hidden relative">
        
        {/* LEFT SIDEBAR (Library) */}
        <aside className={`
          absolute inset-y-0 left-0 z-10 w-64 bg-zinc-950 border-r border-zinc-800 transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
           <LibrarySidebar 
              files={MOCK_FILES} 
              activeFileId={activeFile?.id}
              onSelectFile={(file) => {
                 setActiveFile(file);
                 setCurrentTime(0);
                 setIsPlaying(false);
                 if(window.innerWidth < 768) setSidebarOpen(false);
              }}
              onUpload={() => alert("⚠️ TODO (Code): Wire to Priority 1 Upload")}
              minutesUsed={user.minutes_used}
              minutesLimit={user.minutes_limit}
              tier={user.tier}
           />
        </aside>

        {/* CENTER PANEL (Editor) */}
        <main className="flex-1 flex flex-col min-w-0 bg-zinc-950 relative z-0">
          {/* Mobile: Tabs Toggle */}
          <div className="md:hidden flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
             <span className="text-xs font-medium text-zinc-400 truncate">{activeFile?.name}</span>
             <button onClick={() => setDeckOpen(true)} className="text-indigo-400 text-xs font-medium">
                AI Insights
             </button>
          </div>

          <EditorBench 
            file={activeFile} 
            currentTime={currentTime}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
            onTimestampClick={(time) => setCurrentTime(time)}
          />
        </main>

        {/* RIGHT SIDEBAR (Intelligence Deck) */}
        <aside className={`
          absolute inset-y-0 right-0 z-10 w-80 bg-zinc-950 border-l border-zinc-800 transform transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none
          lg:relative lg:translate-x-0
          ${deckOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
           {/* Mobile Close Button */}
           <button 
              onClick={() => setDeckOpen(false)} 
              className="lg:hidden absolute top-2 right-2 z-50 p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-full"
           >
              <X size={16} />
           </button>
           
           <IntelligenceDeck 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
              userTier={user.tier}
           />
        </aside>

        {/* Overlay for Mobile when sidebars are open */}
        {(sidebarOpen && window.innerWidth < 768) && (
           <div className="absolute inset-0 bg-black/50 z-0" onClick={() => setSidebarOpen(false)}></div>
        )}
      </div>
    </div>
  );
}
