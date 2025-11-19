// ...existing code from src/features/workspace/intelligence-deck/dubbing-panel.tsx
import { UpgradeOverlay } from '../upgrade-overlay';

export function DubbingPanel() {
  return (
    <UpgradeOverlay 
      title="AI Dubbing" 
      features={['Voice Cloning', 'Multi-speaker support', 'Lip-sync adjustment', 'Studio quality export']} 
      buttonText="Contact Sales" 
      tier="Enterprise" 
    />
  );
}