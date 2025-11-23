import { FileText, Languages, Mic } from 'lucide-react';

export interface WorkspaceModule {
  id: string;
  title: string;
  status: 'active' | 'locked' | 'soon';
  description: string;
  icon: React.ElementType;
}

export const WORKSPACE_MODULES: WorkspaceModule[] = [
  {
    id: 'transcript',
    title: 'Transcript',
    status: 'active',
    description: 'Edit your text here.',
    icon: FileText,
  },
  {
    id: 'translation',
    title: 'Translation',
    status: 'locked',
    description: 'Translate to 30+ languages.',
    icon: Languages,
  },
  {
    id: 'ai-dubbing',
    title: 'AI Dubbing',
    status: 'soon',
    description: 'Clone your voice.',
    icon: Mic,
  },
];
