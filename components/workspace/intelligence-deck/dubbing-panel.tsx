'use client';

import { UpgradeOverlay } from '../upgrade-overlay';

export function DubbingPanel() {
  // Dubbing is Enterprise only
  return (
    <UpgradeOverlay 
      title="AI Dubbing" 
      features={['Voice Cloning', 'Multi-speaker support', 'Lip-sync adjustment', 'Studio quality export']} 
      buttonText="Contact Sales" 
      tier="Enterprise" 
    />
  );
}
