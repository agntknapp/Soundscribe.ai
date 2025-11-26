/**
 * Module Registry - Single Source of Truth for All 30 Workspace Modules
 *
 * ARCHITECTURE: "Wire all now, gate features later"
 * - All 30 routes are functional and tested
 * - Grid only displays modules where enabled: true
 * - Toggle enabled flag to show/hide features
 * - No refactoring needed when enabling new modules
 *
 * TIER SYSTEM:
 * - 'core' (3): Always enabled, fundamental features
 * - 'tier1' (7): Next phase, enabled by default in MVP
 * - 'tier2' (12): Year 1 roadmap, pre-wired but disabled
 * - 'tier3' (8): Future/Premium, pre-wired but disabled
 *
 * USAGE:
 * - Import MODULES to get all modules
 * - Use getEnabledModules() to get only visible modules
 * - Use getSortedModules('alphabetical') to sort
 * - All 30 routes work even if hidden (enabled: false)
 */

import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import TranslateIcon from '@mui/icons-material/Translate';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SettingsIcon from '@mui/icons-material/Settings';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ExtensionIcon from '@mui/icons-material/Extension';
import DescriptionIcon from '@mui/icons-material/Description';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import FilterIcon from '@mui/icons-material/Filter';
import ImageIcon from '@mui/icons-material/Image';
import PaletteIcon from '@mui/icons-material/Palette';
import BuildIcon from '@mui/icons-material/Build';
import GroupIcon from '@mui/icons-material/Group';
import PaymentIcon from '@mui/icons-material/Payment';
import PublishIcon from '@mui/icons-material/Publish';
import ShareIcon from '@mui/icons-material/Share';
import BusinessIcon from '@mui/icons-material/Business';
import CodeIcon from '@mui/icons-material/Code';
import BarChartIcon from '@mui/icons-material/BarChart';
import SaveIcon from '@mui/icons-material/Save';
import ChatIcon from '@mui/icons-material/Chat';
import AppsIcon from '@mui/icons-material/Apps';
import { SvgIconProps } from '@mui/material/SvgIcon';

export interface Module {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<SvgIconProps>;
  route: string;
  groupId: string;
  order: number;
  category?: string;
  enabled: boolean; // Controls visibility in grid
  tier: 'core' | 'tier1' | 'tier2' | 'tier3'; // Roadmap tracking
}

/**
 * All 30 workspace modules - 3 enabled, 27 pre-wired
 * Realistic at scale for testing grid layout and navigation
 */
export const MODULES: Record<string, Module> = {
  // ==================== CORE (3) ====================
  // Always enabled, fundamental features

  overview: {
    id: 'overview',
    name: 'Overview',
    description: 'Dashboard and app launcher',
    icon: HomeIcon,
    route: '/dashboard/overview',
    groupId: 'free-transcription',
    order: 0,
    category: 'Core',
    enabled: true,
    tier: 'core',
  },

  library: {
    id: 'library',
    name: 'Library',
    description: 'Browse and manage your files',
    icon: FolderIcon,
    route: '/dashboard/library',
    groupId: 'free-transcription',
    order: 1,
    category: 'Core',
    enabled: true,
    tier: 'core',
  },

  creator: {
    id: 'creator',
    name: 'Creator',
    description: 'Edit and enhance content',
    icon: VideoFileIcon,
    route: '/dashboard/creator',
    groupId: 'content-creation',
    order: 2,
    category: 'Core',
    enabled: true,
    tier: 'core',
  },

  // ==================== TIER 1 (7) ====================
  // Next phase, enabled by default

  transcript_editor: {
    id: 'transcript-editor',
    name: 'Transcript Editor',
    description: 'Edit and format transcriptions',
    icon: DescriptionIcon,
    route: '/dashboard/transcript-editor',
    groupId: 'free-transcription',
    order: 3,
    category: 'Transcription',
    enabled: true,
    tier: 'tier1',
  },

  caption_editor: {
    id: 'caption-editor',
    name: 'Caption Editor',
    description: 'Create and style captions',
    icon: ChatIcon,
    route: '/dashboard/caption-editor',
    groupId: 'content-creation',
    order: 4,
    category: 'Captions',
    enabled: true,
    tier: 'tier1',
  },

  templates: {
    id: 'templates',
    name: 'Templates',
    description: 'Pre-built transcription templates',
    icon: ContentCopyIcon,
    route: '/dashboard/templates',
    groupId: 'content-creation',
    order: 5,
    category: 'Content Creation',
    enabled: true,
    tier: 'tier1',
  },

  language: {
    id: 'language',
    name: 'Language',
    description: 'Translate and localize audio',
    icon: TranslateIcon,
    route: '/dashboard/language',
    groupId: 'audio-dubbing',
    order: 6,
    category: 'Dubbing',
    enabled: true,
    tier: 'tier1',
  },

  analytics: {
    id: 'analytics',
    name: 'Analytics',
    description: 'Track usage and performance',
    icon: AnalyticsIcon,
    route: '/dashboard/analytics',
    groupId: 'admin-settings',
    order: 7,
    category: 'Admin',
    enabled: true,
    tier: 'tier1',
  },

  settings: {
    id: 'settings',
    name: 'Settings',
    description: 'Account and workspace settings',
    icon: SettingsIcon,
    route: '/dashboard/settings',
    groupId: 'admin-settings',
    order: 8,
    category: 'Admin',
    enabled: true,
    tier: 'tier1',
  },

  integrations: {
    id: 'integrations',
    name: 'Integrations',
    description: 'Connect external services',
    icon: ExtensionIcon,
    route: '/dashboard/integrations',
    groupId: 'admin-settings',
    order: 9,
    category: 'Admin',
    enabled: true,
    tier: 'tier1',
  },

  // ==================== TIER 2 (12) ====================
  // Year 1 roadmap, pre-wired but disabled

  quality_check: {
    id: 'quality-check',
    name: 'Quality Check',
    description: 'Verify transcription accuracy',
    icon: CheckCircleIcon,
    route: '/dashboard/quality-check',
    groupId: 'free-transcription',
    order: 10,
    category: 'Transcription',
    enabled: false,
    tier: 'tier2',
  },

  batch_processing: {
    id: 'batch-processing',
    name: 'Batch Processing',
    description: 'Process multiple files at once',
    icon: CloudUploadIcon,
    route: '/dashboard/batch-processing',
    groupId: 'free-transcription',
    order: 11,
    category: 'Transcription',
    enabled: false,
    tier: 'tier2',
  },

  voice_cloning: {
    id: 'voice-cloning',
    name: 'Voice Cloning',
    description: 'Clone and synthesize voices',
    icon: VolumeUpIcon,
    route: '/dashboard/voice-cloning',
    groupId: 'audio-dubbing',
    order: 12,
    category: 'Dubbing',
    enabled: false,
    tier: 'tier2',
  },

  voice_selection: {
    id: 'voice-selection',
    name: 'Voice Selection',
    description: 'Choose from voice library',
    icon: MusicNoteIcon,
    route: '/dashboard/voice-selection',
    groupId: 'audio-dubbing',
    order: 13,
    category: 'Dubbing',
    enabled: false,
    tier: 'tier2',
  },

  audio_effects: {
    id: 'audio-effects',
    name: 'Audio Effects',
    description: 'Add effects and filters',
    icon: GraphicEqIcon,
    route: '/dashboard/audio-effects',
    groupId: 'audio-dubbing',
    order: 14,
    category: 'Dubbing',
    enabled: false,
    tier: 'tier2',
  },

  mixing_mastering: {
    id: 'mixing-mastering',
    name: 'Mixing & Mastering',
    description: 'Mix and master audio',
    icon: VolumeUpIcon,
    route: '/dashboard/mixing-mastering',
    groupId: 'audio-dubbing',
    order: 15,
    category: 'Dubbing',
    enabled: false,
    tier: 'tier2',
  },

  effects_filters: {
    id: 'effects-filters',
    name: 'Effects & Filters',
    description: 'Apply visual effects',
    icon: FilterIcon,
    route: '/dashboard/effects-filters',
    groupId: 'content-creation',
    order: 16,
    category: 'Content Creation',
    enabled: false,
    tier: 'tier2',
  },

  stock_media: {
    id: 'stock-media',
    name: 'Stock Media',
    description: 'Access stock images and music',
    icon: ImageIcon,
    route: '/dashboard/stock-media',
    groupId: 'content-creation',
    order: 17,
    category: 'Content Creation',
    enabled: false,
    tier: 'tier2',
  },

  brand_kit: {
    id: 'brand-kit',
    name: 'Brand Kit',
    description: 'Manage brand colors and fonts',
    icon: PaletteIcon,
    route: '/dashboard/brand-kit',
    groupId: 'content-creation',
    order: 18,
    category: 'Content Creation',
    enabled: false,
    tier: 'tier2',
  },

  custom_workflows: {
    id: 'custom-workflows',
    name: 'Custom Workflows',
    description: 'Create automation workflows',
    icon: BuildIcon,
    route: '/dashboard/custom-workflows',
    groupId: 'admin-settings',
    order: 19,
    category: 'Admin',
    enabled: false,
    tier: 'tier2',
  },

  team_management: {
    id: 'team-management',
    name: 'Team Management',
    description: 'Manage team members',
    icon: GroupIcon,
    route: '/dashboard/team-management',
    groupId: 'admin-settings',
    order: 20,
    category: 'Admin',
    enabled: false,
    tier: 'tier2',
  },

  billing: {
    id: 'billing',
    name: 'Billing & Subscriptions',
    description: 'Manage billing and plans',
    icon: PaymentIcon,
    route: '/dashboard/billing',
    groupId: 'admin-settings',
    order: 21,
    category: 'Admin',
    enabled: false,
    tier: 'tier2',
  },

  // ==================== TIER 3 (8) ====================
  // Future/Premium, pre-wired but disabled

  publishing_manager: {
    id: 'publishing-manager',
    name: 'Publishing Manager',
    description: 'Manage content distribution',
    icon: PublishIcon,
    route: '/dashboard/publishing-manager',
    groupId: 'admin-settings',
    order: 22,
    category: 'Distribution',
    enabled: false,
    tier: 'tier3',
  },

  social_scheduler: {
    id: 'social-scheduler',
    name: 'Social Scheduler',
    description: 'Schedule social media posts',
    icon: ShareIcon,
    route: '/dashboard/social-scheduler',
    groupId: 'admin-settings',
    order: 23,
    category: 'Distribution',
    enabled: false,
    tier: 'tier3',
  },

  workspace_management: {
    id: 'workspace-management',
    name: 'Workspace Management',
    description: 'Configure workspace settings',
    icon: BusinessIcon,
    route: '/dashboard/workspace-management',
    groupId: 'admin-settings',
    order: 24,
    category: 'Admin',
    enabled: false,
    tier: 'tier3',
  },

  api_console: {
    id: 'api-console',
    name: 'API Console',
    description: 'Access API documentation',
    icon: CodeIcon,
    route: '/dashboard/api-console',
    groupId: 'admin-settings',
    order: 25,
    category: 'Developer',
    enabled: false,
    tier: 'tier3',
  },

  advanced_analytics: {
    id: 'advanced-analytics',
    name: 'Advanced Analytics',
    description: 'Deep analytics insights',
    icon: BarChartIcon,
    route: '/dashboard/advanced-analytics',
    groupId: 'admin-settings',
    order: 26,
    category: 'Analytics',
    enabled: false,
    tier: 'tier3',
  },

  backup_recovery: {
    id: 'backup-recovery',
    name: 'Backup & Recovery',
    description: 'Manage data backups',
    icon: SaveIcon,
    route: '/dashboard/backup-recovery',
    groupId: 'admin-settings',
    order: 27,
    category: 'Admin',
    enabled: false,
    tier: 'tier3',
  },

  collaboration_hub: {
    id: 'collaboration-hub',
    name: 'Collaboration Hub',
    description: 'Team collaboration tools',
    icon: ChatIcon,
    route: '/dashboard/collaboration-hub',
    groupId: 'admin-settings',
    order: 28,
    category: 'Collaboration',
    enabled: false,
    tier: 'tier3',
  },

  plugins_extensions: {
    id: 'plugins-extensions',
    name: 'Plugins & Extensions',
    description: 'Install and manage plugins',
    icon: AppsIcon,
    route: '/dashboard/plugins-extensions',
    groupId: 'admin-settings',
    order: 29,
    category: 'Developer',
    enabled: false,
    tier: 'tier3',
  },
};

/**
 * Get only enabled modules (for UI display)
 * Disabled modules still have working routes
 */
export function getEnabledModules(): Module[] {
  return Object.values(MODULES).filter((m) => m.enabled);
}

/**
 * Get all modules sorted by a strategy
 */
export function getSortedModules(
  strategy: 'alphabetical' | 'importance' | 'group' | ((a: Module, b: Module) => number) = 'alphabetical'
): Module[] {
  const modules = Object.values(MODULES);

  if (typeof strategy === 'function') {
    return [...modules].sort(strategy);
  }

  switch (strategy) {
    case 'alphabetical':
      return [...modules].sort((a, b) => a.name.localeCompare(b.name));

    case 'importance':
      return [...modules].sort((a, b) => a.order - b.order);

    case 'group':
      return [...modules].sort((a, b) => {
        if (a.groupId !== b.groupId) {
          return a.groupId.localeCompare(b.groupId);
        }
        return a.name.localeCompare(b.name);
      });

    default:
      return modules;
  }
}

/**
 * Get modules belonging to a specific group
 */
export function getModulesByGroup(groupId: string): Module[] {
  return Object.values(MODULES)
    .filter((m) => m.groupId === groupId)
    .sort((a, b) => a.order - b.order);
}

/**
 * Get sibling modules (same group) for swipeable tabs
 */
export function getSiblingModules(moduleId: string): Module[] {
  const module = MODULES[moduleId];
  if (!module) return [];
  return getModulesByGroup(module.groupId);
}

/**
 * Get a single module by ID
 */
export function getModule(moduleId: string): Module | undefined {
  return MODULES[moduleId];
}

/**
 * Get route for a module
 */
export function getModuleRoute(moduleId: string): string {
  const module = MODULES[moduleId];
  return module ? module.route : '/dashboard/overview';
}

/**
 * Get all unique group IDs
 */
export function getAllGroupIds(): string[] {
  const groupIds = new Set(Object.values(MODULES).map((m) => m.groupId));
  return Array.from(groupIds);
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const categories = new Set(Object.values(MODULES).map((m) => m.category || m.groupId));
  return Array.from(categories);
}

/**
 * Get modules by tier (for filtering by roadmap status)
 */
export function getModulesByTier(tier: 'core' | 'tier1' | 'tier2' | 'tier3'): Module[] {
  return Object.values(MODULES)
    .filter((m) => m.tier === tier)
    .sort((a, b) => a.order - b.order);
}

/**
 * Statistics about module distribution
 */
export function getModuleStats() {
  const all = Object.values(MODULES);
  const enabled = all.filter((m) => m.enabled);
  const disabled = all.filter((m) => !m.enabled);
  const byTier = {
    core: all.filter((m) => m.tier === 'core').length,
    tier1: all.filter((m) => m.tier === 'tier1').length,
    tier2: all.filter((m) => m.tier === 'tier2').length,
    tier3: all.filter((m) => m.tier === 'tier3').length,
  };

  return {
    total: all.length,
    enabled: enabled.length,
    disabled: disabled.length,
    byTier,
  };
}
