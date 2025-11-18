'use client';

import { Lock, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UpgradeOverlayProps {
  title: string;
  features: string[];
  buttonText: string;
  tier?: string;
  onUpgrade?: () => void;
}

export function UpgradeOverlay({ title, features, buttonText, tier = "Pro", onUpgrade }: UpgradeOverlayProps) {
  return (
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

      <Button 
        variant="default" 
        className="w-full max-w-[200px] bg-indigo-600 hover:bg-indigo-500 text-white"
        onClick={onUpgrade}
      >
        {buttonText}
      </Button>
    </div>
  );
}
