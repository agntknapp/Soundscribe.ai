'use client';

import { Users, Video, Globe, Mic, Lock } from 'lucide-react';
import { SpeakersPanel } from './intelligence-deck/speakers-panel';
import { CaptionsPanel } from './intelligence-deck/captions-panel';
import { TranslationPanel } from './intelligence-deck/translation-panel';
import { DubbingPanel } from './intelligence-deck/dubbing-panel';
import { UpgradeOverlay } from './upgrade-overlay';
import { MOCK_SPEAKERS } from '@/lib/mock-data';

interface IntelligenceDeckProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  userTier: 'free' | 'pro' | 'enterprise';
}

export function IntelligenceDeck({ activeTab, onTabChange, userTier }: IntelligenceDeckProps) {
  const tabs = [
    { id: 'speakers', icon: Users, label: 'Speakers', locked: false },
    { id: 'captions', icon: Video, label: 'Captions', locked: userTier === 'free' },
    { id: 'translate', icon: Globe, label: 'Translate', locked: userTier === 'free' },
    { id: 'dubbing', icon: Mic, label: 'Dubbing', locked: userTier !== 'enterprise' },
  ];

  const renderContent = () => {
    if (activeTab === 'speakers') return <SpeakersPanel speakers={MOCK_SPEAKERS} />;

    if (activeTab === 'captions') {
      if (userTier === 'free') {
        return <UpgradeOverlay title="Caption Editor" features={['Custom fonts & colors', 'Positioning controls', 'Burn-in video export', 'Word-level timing']} buttonText="Upgrade to Pro - $4.99/mo" />;
      }
      return <CaptionsPanel />;
    }

    if (activeTab === 'translate') {
      if (userTier === 'free') return <UpgradeOverlay title="Translation" features={['50+ Languages', 'Dual-language view', 'Export translated subs', 'Context awareness']} buttonText="Upgrade to Pro" />;
      return <TranslationPanel />;
    }

    if (activeTab === 'dubbing') return <DubbingPanel />;
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 border-l border-zinc-800 w-full">
      {/* Tabs Header */}
      <div className="grid grid-cols-4 border-b border-zinc-800 bg-zinc-950">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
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
}
