import React, { useState, useEffect, useRef } from 'react';
import { 
  Upload, FileAudio, FileVideo, X, Check, Lock, 
  Users, Video, Globe, Mic, Settings, Menu, 
  Play, Pause, ChevronRight, Cloud, LogOut, 
  LayoutTemplate, Sparkles, CreditCard, Search,
  MoreVertical, Calendar, Clock, AlertCircle,
  Volume2, Maximize, SkipBack, SkipForward,
  ChevronDown, Download, ArrowRight, Type, Palette, Layout
} from 'lucide-react';

// --- MOCK DATA ---

const MOCK_FILES = [
  {
    id: '1',
    name: 'video.mp4',
    type: 'video',
    duration: 332,
    status: 'completed',
    created_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'podcast_interview.wav',
    type: 'audio',
    duration: 2847,
    status: 'processing',
    progress: 67,
    created_at: '2024-01-15T14:20:00Z'
  },
  {
    id: '3',
    name: 'meeting_recording.mp4',
    type: 'video',
    duration: 1523,
    status: 'completed',
    created_at: '2024-01-14T09:15:00Z'
  }
];

const MOCK_TRANSCRIPT = [
  {
    id: '1',
    timestamp: '00:00:05',
    start_time: 5.2,
    end_time: 9.8,
    speaker: 'Speaker A',
    speaker_id: 'spk_1',
    speaker_color: 'text-indigo-400',
    text: "Welcome to the future of sound. This is Soundscribe, and today we're going to explore how AI is transforming audio transcription."
  },
  {
    id: '2',
    timestamp: '00:00:10',
    start_time: 10.1,
    end_time: 18.5,
    speaker: 'Speaker B',
    speaker_id: 'spk_2',
    speaker_color: 'text-teal-500',
    text: "It's incredibly fast. The architecture is modular, which means we can add features like speaker detection and translation seamlessly."
  },
  {
    id: '3',
    timestamp: '00:00:19',
    start_time: 19.0,
    end_time: 27.3,
    speaker: 'Speaker A',
    speaker_id: 'spk_1',
    speaker_color: 'text-indigo-400',
    text: "Exactly. And the best part? Users can identify speakers, translate to multiple languages, and even generate dubbed audio in different voices."
  },
  {
    id: '4',
    timestamp: '00:00:28',
    start_time: 28.0,
    end_time: 35.2,
    speaker: 'Speaker B',
    speaker_id: 'spk_2',
    speaker_color: 'text-teal-500',
    text: "The pro features are locked behind a tier system, which creates a clear upgrade path. Users see what they're missing and can unlock it instantly."
  }
];

const MOCK_SPEAKERS = [
  {
    id: 'spk_1',
    label: 'Speaker A',
    color: 'bg-indigo-500',
    textColor: 'text-indigo-400',
    percentage: 73,
    segments: 8
  },
  {
    id: 'spk_2',
    label: 'Speaker B',
    color: 'bg-teal-500',
    textColor: 'text-teal-500',
    percentage: 18,
    segments: 4
  },
  {
    id: 'spk_3',
    label: 'Unidentified',
    color: 'bg-zinc-600',
    textColor: 'text-zinc-400',
    percentage: 9,
    segments: 2
  }
];

// --- UTILS ---

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// --- UI PRIMITIVES ---

const Button = ({ children, variant = 'primary', size = 'md', className = '', onClick, disabled }) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";
  const variants = {
    primary: "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500",
    secondary: "bg-zinc-100 text-zinc-900 shadow-sm hover:bg-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-700",
    ghost: "hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-50 text-zinc-400",
    outline: "border border-zinc-200 bg-transparent shadow-sm hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:text-zinc-50"
  };
  const sizes = {
    xs: "h-6 px-2 text-[10px]",
    sm: "h-8 px-3 text-xs",
    md: "h-9 px-4 py-2 text-sm",
    lg: "h-10 px-8 text-base",
    icon: "h-9 w-9"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
};

const Progress = ({ value, color = 'bg-indigo-600' }) => (
  <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-900/20 dark:bg-zinc-800">
    <div className={`h-full ${color} transition-all duration-500 ease-in-out`} style={{ width: `${value}%` }} />
  </div>
);

const Avatar = ({ fallback, color = "bg-indigo-500" }) => (
  <div className={`h-8 w-8 rounded-full ${color} flex items-center justify-center text-xs font-bold text-white shadow-inner`}>
    {fallback}
  </div>
);

// --- SUB-COMPONENTS ---

const FileListItem = ({ file, isActive, onClick }) => {
  const statusColors = {
    completed: 'text-emerald-400',
    processing: 'text-amber-400',
    failed: 'text-red-400'
  };

  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left group ${
        isActive 
          ? 'bg-zinc-800 border-l-2 border-indigo-500 shadow-md' 
          : 'hover:bg-zinc-900 border-l-2 border-transparent'
      }`}
    >
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-zinc-800 text-zinc-500 group-hover:bg-zinc-800 group-hover:text-zinc-400'}`}>
        {file.type === 'video' ? <FileVideo size={18} /> : <FileAudio size={18} />}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-300'}`}>
          {file.name}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-[10px] font-medium capitalize ${statusColors[file.status]}`}>
            {file.status}
          </span>
          <span className="text-[10px] text-zinc-600">•</span>
          <span className="text-[10px] text-zinc-500">{formatTime(file.duration)}</span>
        </div>
      </div>
    </button>
  );
};

const PlayerControls = ({ isPlaying, onPlayPause, duration, currentTime }) => (
  <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-zinc-950 to-transparent flex flex-col justify-end px-4 pb-3 gap-2 border-t border-white/5 backdrop-blur-[1px]">
    {/* Scrubber */}
    <div className="relative h-1 bg-zinc-800/50 rounded-full cursor-pointer group">
       <div className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full" style={{ width: `${(currentTime/duration)*100}%` }}></div>
       <div className="absolute top-1/2 -translate-y-1/2 h-3 w-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `${(currentTime/duration)*100}%` }}></div>
    </div>
    
    {/* Buttons */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={onPlayPause} className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-colors">
          {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
        </button>
        <div className="flex items-center gap-3 text-zinc-400">
           <SkipBack size={16} className="hover:text-white cursor-pointer" />
           <SkipForward size={16} className="hover:text-white cursor-pointer" />
        </div>
        <span className="text-xs font-mono text-zinc-400 ml-2">
          {formatTime(currentTime)} <span className="text-zinc-600">/</span> {formatTime(duration)}
        </span>
      </div>
      
      <div className="flex items-center gap-3 text-zinc-400">
        <button className="text-xs font-medium hover:text-white px-2 py-1 rounded bg-zinc-800/50">1x</button>
        <Volume2 size={16} className="hover:text-white cursor-pointer" />
        <Maximize size={16} className="hover:text-white cursor-pointer" />
      </div>
    </div>
  </div>
);

const UpgradeOverlay = ({ title, features, buttonText, tier = "Pro" }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-in zoom-in-95 duration-200">
    <div className="h-12 w-12 rounded-full bg-zinc-900 flex items-center justify-center mb-4 border border-zinc-800">
      <Lock className="h-5 w-5 text-indigo-400" />
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-sm text-zinc-400 mb-6 max-w-[240px]">
      Unlock professional features with the {tier} plan.
    </p>
    
    <div className="space-y-2 w-full max-w-[200px] mb-8 text-left">
      {features.map((feature, i) => (
        <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
          <Check size={12} className="text-indigo-400" />
          <span>{feature}</span>
        </div>
      ))}
    </div>

    <Button variant="primary" className="w-full max-w-[200px]">
      {buttonText}
    </Button>
  </div>
);

// --- MAIN WORKSPACE COMPONENTS ---

const LibrarySidebar = ({ files, activeFileId, onSelectFile, onUpload }) => {
  return (
    <div className="flex flex-col h-full bg-zinc-950 border-r border-zinc-800 w-full">
      {/* Search & Filter */}
      <div className="p-4 border-b border-zinc-800 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
          <input 
            type="text" 
            placeholder="Search files..." 
            className="w-full h-9 bg-zinc-900 border border-zinc-800 rounded-md pl-9 pr-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-colors"
          />
        </div>
        <Button variant="primary" className="w-full gap-2" onClick={onUpload}>
          <Upload size={14} />
          <span>Upload New</span>
        </Button>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {files.map((file) => (
          <FileListItem 
            key={file.id} 
            file={file} 
            isActive={activeFileId === file.id} 
            onClick={() => onSelectFile(file)}
          />
        ))}
      </div>

      {/* Usage Footer */}
      <div className="p-4 bg-zinc-900/30 border-t border-zinc-800">
        <div className="flex justify-between items-end mb-2">
          <div>
            <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Free Plan</p>
            <p className="text-xs text-zinc-300 mt-0.5">23 of 60 mins used</p>
          </div>
          <Button variant="outline" size="xs" className="text-[10px] h-6 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10">
            Upgrade
          </Button>
        </div>
        <Progress value={38} />
      </div>
    </div>
  );
};

const EditorBench = ({ file }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // Mock play interval
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => (prev >= file.duration ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, file]);

  if (!file) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 bg-zinc-950">
        <div className="h-20 w-20 rounded-2xl bg-zinc-900 flex items-center justify-center mb-6 border border-zinc-800">
          <Cloud size={32} className="text-zinc-600" />
        </div>
        <h3 className="text-xl font-semibold text-zinc-300 mb-2">No file selected</h3>
        <p className="text-sm max-w-xs text-center mb-8">Select a file from the library or upload a new recording to get started.</p>
        <Button variant="outline">Open Library</Button>
      </div>
    );
  }

  if (file.status === 'processing') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-zinc-950 text-center">
        <div className="relative h-24 w-24 mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-zinc-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
            {file.progress}%
          </div>
        </div>
        <h2 className="text-xl font-medium text-white mb-2">Transcribing {file.name}...</h2>
        <p className="text-zinc-400 text-sm mb-8">This usually takes about {Math.ceil(file.duration / 60 / 2)} minutes.</p>
        <Button variant="secondary">Cancel</Button>
      </div>
    );
  }

  // Completed State
  const isVideo = file.type === 'video';
  const playerHeight = isVideo ? 'h-[50%]' : 'h-[30%]';

  return (
    <div className="flex flex-col h-full bg-zinc-950 relative">
      {/* PLAYER SECTION */}
      <div className={`${playerHeight} bg-black relative border-b border-zinc-800 flex flex-col transition-all duration-300`}>
        {isVideo ? (
          <div className="w-full h-full flex items-center justify-center relative group">
            {/* Placeholder Video Visual */}
            <img src="/api/placeholder/800/450" alt="Video" className="h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
               <span className="flex flex-col items-center gap-2 text-zinc-500">
                  <Video size={48} className="opacity-50" />
               </span>
            </div>
            {/* Mock Caption Overlay */}
            <div className="absolute bottom-20 left-0 right-0 text-center">
              <span className="bg-black/60 text-white px-4 py-2 rounded-lg text-lg font-medium backdrop-blur-sm">
                Welcome to the future of sound.
              </span>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center px-12 bg-zinc-925">
             {/* Waveform Visual */}
             <div className="flex items-end justify-center gap-0.5 h-24 w-full opacity-80">
                {[...Array(60)].map((_, i) => {
                   const height = Math.sin(i * 0.2) * 40 + 50 + Math.random() * 30;
                   const isActive = (i / 60) * file.duration < currentTime;
                   return (
                     <div 
                        key={i} 
                        className={`w-1.5 rounded-full transition-all duration-200 ${isActive ? 'bg-indigo-500' : 'bg-zinc-700'}`} 
                        style={{ height: `${height}%` }}
                     ></div>
                   );
                })}
             </div>
          </div>
        )}
        <PlayerControls 
           isPlaying={isPlaying} 
           onPlayPause={() => setIsPlaying(!isPlaying)} 
           duration={file.duration} 
           currentTime={currentTime}
        />
      </div>

      {/* TRANSCRIPT SECTION */}
      <div className="flex-1 overflow-y-auto bg-zinc-950 scroll-smooth">
        <div className="max-w-4xl mx-auto py-8 px-6 space-y-1">
          {MOCK_TRANSCRIPT.map((segment) => {
             const isActive = currentTime >= segment.start_time && currentTime <= segment.end_time;
             return (
              <div 
                key={segment.id} 
                className={`group flex gap-6 p-4 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-500/10 border border-indigo-500/20 shadow-sm' 
                    : 'hover:bg-zinc-900 border border-transparent'
                }`}
              >
                {/* Timestamp */}
                <div className="w-16 pt-1 flex-shrink-0">
                  <span className={`text-xs font-mono font-medium cursor-pointer hover:underline ${isActive ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-400'}`} onClick={() => setCurrentTime(segment.start_time)}>
                    {segment.timestamp}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-1.5">
                  <div className={`text-xs font-bold uppercase tracking-wider ${segment.speaker_color}`}>
                    {segment.speaker}
                  </div>
                  <p className={`text-base leading-relaxed ${isActive ? 'text-zinc-100' : 'text-zinc-300'}`}>
                    {segment.text}
                  </p>
                </div>
                
                {/* Hover Actions */}
                <div className="w-6 opacity-0 group-hover:opacity-100 transition-opacity pt-1">
                   <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500"><MoreVertical size={14} /></Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const IntelligenceDeck = ({ activeTab, onTabChange, userTier }) => {
  const tabs = [
    { id: 'speakers', icon: Users, label: 'Speakers' },
    { id: 'captions', icon: Video, label: 'Captions', locked: userTier === 'free' },
    { id: 'translate', icon: Globe, label: 'Translate', locked: userTier === 'free' },
    { id: 'dubbing', icon: Mic, label: 'Dubbing', locked: true },
  ];

  const renderContent = () => {
    if (activeTab === 'speakers') {
      return (
        <div className="p-4 space-y-6 animate-in fade-in duration-300">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Detected Speakers</h3>
            <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">3 found</span>
          </div>
          
          <div className="space-y-4">
            {MOCK_SPEAKERS.map((speaker) => (
              <div key={speaker.id} className="space-y-2">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className={`h-2 w-2 rounded-full ${speaker.color}`}></div>
                       <input 
                          type="text" 
                          defaultValue={speaker.label} 
                          className="bg-transparent border-none text-sm font-medium text-zinc-200 focus:ring-0 p-0 max-w-[120px]"
                       />
                    </div>
                    <span className="text-xs text-zinc-500">{speaker.percentage}%</span>
                 </div>
                 <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div className={`h-full ${speaker.color} opacity-80`} style={{ width: `${speaker.percentage}%` }}></div>
                 </div>
                 <div className="flex justify-end gap-2 opacity-0 hover:opacity-100 transition-opacity">
                    <button className="text-[10px] text-zinc-500 hover:text-zinc-300">Rename</button>
                    <button className="text-[10px] text-zinc-500 hover:text-zinc-300">Merge</button>
                 </div>
              </div>
            ))}
          </div>

          <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
             <Download size={12} /> Export Labels
          </Button>
        </div>
      );
    }

    if (activeTab === 'captions') {
      if (userTier === 'free') {
        return <UpgradeOverlay title="Caption Editor" features={['Custom fonts & colors', 'Positioning controls', 'Burn-in video export', 'Word-level timing']} buttonText="Upgrade to Pro - $4.99/mo" />;
      }
      return (
         <div className="p-4 space-y-6">
            <div className="space-y-4">
               <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Style</h3>
               <div className="grid grid-cols-2 gap-2">
                  <div className="bg-zinc-900 p-2 rounded border border-zinc-800 flex items-center gap-2 text-zinc-400 cursor-pointer hover:text-white">
                     <Type size={14} /> <span className="text-xs">Font</span>
                  </div>
                  <div className="bg-zinc-900 p-2 rounded border border-zinc-800 flex items-center gap-2 text-zinc-400 cursor-pointer hover:text-white">
                     <Palette size={14} /> <span className="text-xs">Color</span>
                  </div>
               </div>
            </div>
            <div className="space-y-4">
               <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Position</h3>
               <div className="flex justify-between bg-zinc-900 p-1 rounded-lg border border-zinc-800">
                  {['Top', 'Center', 'Bottom'].map(pos => (
                     <button key={pos} className={`flex-1 text-[10px] py-1.5 rounded-md ${pos === 'Bottom' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                        {pos}
                     </button>
                  ))}
               </div>
            </div>
            <div className="pt-4 border-t border-zinc-800">
               <Button className="w-full text-xs">Burn Captions</Button>
            </div>
         </div>
      );
    }

    if (activeTab === 'translate') {
      if (userTier === 'free') return <UpgradeOverlay title="Translation" features={['50+ Languages', 'Dual-language view', 'Export translated subs', 'Context awareness']} buttonText="Upgrade to Pro" />;
      return <div className="p-4 text-zinc-400 text-sm">Translation controls...</div>;
    }

    if (activeTab === 'dubbing') {
      return <UpgradeOverlay title="AI Dubbing" features={['Voice Cloning', 'Multi-speaker support', 'Lip-sync adjustment', 'Studio quality export']} buttonText="Contact Sales" tier="Enterprise" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 border-l border-zinc-800 w-full">
      {/* Tabs Header */}
      <div className="grid grid-cols-4 border-b border-zinc-800 bg-zinc-950">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => !tab.locked || tab.id === activeTab ? onTabChange(tab.id) : onTabChange(tab.id)}
            className={`
              relative flex flex-col items-center justify-center py-3 gap-1.5 transition-all hover:bg-zinc-900
              ${activeTab === tab.id ? 'bg-zinc-900/50' : ''}
            `}
          >
            <div className="relative">
               <tab.icon size={16} className={`transition-colors ${activeTab === tab.id ? 'text-indigo-400' : 'text-zinc-500'}`} />
               {tab.locked && <Lock className="absolute -top-1.5 -right-2 h-2.5 w-2.5 text-zinc-600" />}
            </div>
            <span className={`text-[9px] font-medium ${activeTab === tab.id ? 'text-indigo-400' : 'text-zinc-500'}`}>
               {tab.label}
            </span>
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 shadow-[0_-1px_6px_rgba(99,102,241,0.5)]" />
            )}
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-zinc-950">
        {renderContent()}
      </div>
    </div>
  );
};

// --- ROOT APP COMPONENT ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('workspace'); // Direct to workspace for P2 demo
  const [activeFile, setActiveFile] = useState(MOCK_FILES[0]); // Default to first file
  const [activeTab, setActiveTab] = useState('speakers');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [deckOpen, setDeckOpen] = useState(true);
  const [user, setUser] = useState({ tier: 'free', name: 'Alex' });

  // Responsive Handler
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
        setDeckOpen(false);
      } else if (window.innerWidth < 1024) {
        setSidebarOpen(false); // Tablet mode usually collapses sidebars
        setDeckOpen(false);
      } else {
        setSidebarOpen(true);
        setDeckOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Init
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden selection:bg-indigo-500/30">
      
      {/* 1. HEADER BAR */}
      <header className="h-14 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-4 flex-shrink-0 z-20">
        <div className="flex items-center gap-4">
          {/* Mobile Menu Trigger */}
          <button className="md:hidden text-zinc-400" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={20} />
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-indigo-500/30">
              <span className="font-bold text-white text-sm">S</span>
            </div>
            <span className="font-bold tracking-tight text-lg hidden sm:inline-block">Soundscribe.</span>
          </div>
        </div>

        {/* Center Info (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900/50 rounded-full border border-zinc-800/50">
              <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider">Workspace</span>
              <span className="text-zinc-600 text-[10px]">/</span>
              <span className="text-xs text-zinc-300 truncate max-w-[150px]">{activeFile?.name || "Untitled"}</span>
           </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end mr-2">
             <div className="flex items-center gap-2 text-[10px] text-zinc-400 mb-0.5">
                <span>Free Tier</span>
                <span className="text-zinc-600">•</span>
                <span>23/60 min</span>
             </div>
             <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="w-[38%] h-full bg-indigo-500"></div>
             </div>
          </div>
          
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hidden sm:flex">
             <Settings size={18} />
          </Button>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-zinc-900 shadow-lg cursor-pointer"></div>
        </div>
      </header>

      {/* 2. MAIN WORKSPACE GRID */}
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
                 if(window.innerWidth < 768) setSidebarOpen(false);
              }}
              onUpload={() => alert("Upload Triggered")}
           />
        </aside>

        {/* CENTER PANEL (Editor) */}
        <main className="flex-1 flex flex-col min-w-0 bg-zinc-950 relative z-0">
          {/* Mobile: Tabs Toggle */}
          <div className="md:hidden flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
             <span className="text-xs font-medium text-zinc-400">{activeFile?.name}</span>
             <button onClick={() => setDeckOpen(true)} className="text-indigo-400 text-xs font-medium">
                AI Insights
             </button>
          </div>

          <EditorBench file={activeFile} />
        </main>

        {/* RIGHT SIDEBAR (Intelligence Deck) */}
        <aside className={`
          absolute inset-y-0 right-0 z-10 w-80 bg-zinc-950 border-l border-zinc-800 transform transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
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