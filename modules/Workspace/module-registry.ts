/**
 * Module Registry - Single Source of Truth for All 30 Workspace Modules
 *
 * GOLDEN STANDARD IMPLEMENTATION
 * - All 30 modules use the Golden Standard Module as their base
 * - Sequential naming: Module01 through Module30
 * - Flat grid navigation (no nested grouping)
 * - All modules enabled and functional
 */

import LooksOneIcon from '@mui/icons-material/LooksOne';
import LooksTwoIcon from '@mui/icons-material/LooksTwo';
import Looks3Icon from '@mui/icons-material/Looks3';
import Looks4Icon from '@mui/icons-material/Looks4';
import Looks5Icon from '@mui/icons-material/Looks5';
import Looks6Icon from '@mui/icons-material/Looks6';
import Filter1Icon from '@mui/icons-material/Filter1';
import Filter2Icon from '@mui/icons-material/Filter2';
import Filter3Icon from '@mui/icons-material/Filter3';
import Filter4Icon from '@mui/icons-material/Filter4';
import Filter5Icon from '@mui/icons-material/Filter5';
import Filter6Icon from '@mui/icons-material/Filter6';
import Filter7Icon from '@mui/icons-material/Filter7';
import Filter8Icon from '@mui/icons-material/Filter8';
import Filter9Icon from '@mui/icons-material/Filter9';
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
  enabled: boolean;
  tier: 'core' | 'tier1' | 'tier2' | 'tier3';
}

/**
 * All 30 workspace modules - Golden Standard implementation
 * Sequential naming with Icon01-Icon30 mapping
 */
export const MODULES: Record<string, Module> = {
  module01: {
    id: 'module01',
    name: 'Module 01',
    description: 'Golden Standard Module 01',
    icon: LooksOneIcon,
    route: '/dashboard/module01',
    groupId: 'standard',
    order: 1,
    category: 'Standard',
    enabled: true,
    tier: 'core',
  },
  module02: {
    id: 'module02',
    name: 'Module 02',
    description: 'Golden Standard Module 02',
    icon: LooksTwoIcon,
    route: '/dashboard/module02',
    groupId: 'standard',
    order: 2,
    category: 'Standard',
    enabled: true,
    tier: 'core',
  },
  module03: {
    id: 'module03',
    name: 'Module 03',
    description: 'Golden Standard Module 03',
    icon: Looks3Icon,
    route: '/dashboard/module03',
    groupId: 'standard',
    order: 3,
    category: 'Standard',
    enabled: true,
    tier: 'core',
  },
  module04: {
    id: 'module04',
    name: 'Module 04',
    description: 'Golden Standard Module 04',
    icon: Looks4Icon,
    route: '/dashboard/module04',
    groupId: 'standard',
    order: 4,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module05: {
    id: 'module05',
    name: 'Module 05',
    description: 'Golden Standard Module 05',
    icon: Looks5Icon,
    route: '/dashboard/module05',
    groupId: 'standard',
    order: 5,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module06: {
    id: 'module06',
    name: 'Module 06',
    description: 'Golden Standard Module 06',
    icon: Looks6Icon,
    route: '/dashboard/module06',
    groupId: 'standard',
    order: 6,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module07: {
    id: 'module07',
    name: 'Module 07',
    description: 'Golden Standard Module 07',
    icon: Filter1Icon,
    route: '/dashboard/module07',
    groupId: 'standard',
    order: 7,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module08: {
    id: 'module08',
    name: 'Module 08',
    description: 'Golden Standard Module 08',
    icon: Filter2Icon,
    route: '/dashboard/module08',
    groupId: 'standard',
    order: 8,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module09: {
    id: 'module09',
    name: 'Module 09',
    description: 'Golden Standard Module 09',
    icon: Filter3Icon,
    route: '/dashboard/module09',
    groupId: 'standard',
    order: 9,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module10: {
    id: 'module10',
    name: 'Module 10',
    description: 'Golden Standard Module 10',
    icon: Filter4Icon,
    route: '/dashboard/module10',
    groupId: 'standard',
    order: 10,
    category: 'Standard',
    enabled: true,
    tier: 'tier1',
  },
  module11: {
    id: 'module11',
    name: 'Module 11',
    description: 'Golden Standard Module 11',
    icon: Filter5Icon,
    route: '/dashboard/module11',
    groupId: 'standard',
    order: 11,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module12: {
    id: 'module12',
    name: 'Module 12',
    description: 'Golden Standard Module 12',
    icon: Filter6Icon,
    route: '/dashboard/module12',
    groupId: 'standard',
    order: 12,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module13: {
    id: 'module13',
    name: 'Module 13',
    description: 'Golden Standard Module 13',
    icon: Filter7Icon,
    route: '/dashboard/module13',
    groupId: 'standard',
    order: 13,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module14: {
    id: 'module14',
    name: 'Module 14',
    description: 'Golden Standard Module 14',
    icon: Filter8Icon,
    route: '/dashboard/module14',
    groupId: 'standard',
    order: 14,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module15: {
    id: 'module15',
    name: 'Module 15',
    description: 'Golden Standard Module 15',
    icon: Filter9Icon,
    route: '/dashboard/module15',
    groupId: 'standard',
    order: 15,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module16: {
    id: 'module16',
    name: 'Module 16',
    description: 'Golden Standard Module 16',
    icon: HomeIcon,
    route: '/dashboard/module16',
    groupId: 'standard',
    order: 16,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module17: {
    id: 'module17',
    name: 'Module 17',
    description: 'Golden Standard Module 17',
    icon: FolderIcon,
    route: '/dashboard/module17',
    groupId: 'standard',
    order: 17,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module18: {
    id: 'module18',
    name: 'Module 18',
    description: 'Golden Standard Module 18',
    icon: VideoFileIcon,
    route: '/dashboard/module18',
    groupId: 'standard',
    order: 18,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module19: {
    id: 'module19',
    name: 'Module 19',
    description: 'Golden Standard Module 19',
    icon: TranslateIcon,
    route: '/dashboard/module19',
    groupId: 'standard',
    order: 19,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module20: {
    id: 'module20',
    name: 'Module 20',
    description: 'Golden Standard Module 20',
    icon: AnalyticsIcon,
    route: '/dashboard/module20',
    groupId: 'standard',
    order: 20,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module21: {
    id: 'module21',
    name: 'Module 21',
    description: 'Golden Standard Module 21',
    icon: SettingsIcon,
    route: '/dashboard/module21',
    groupId: 'standard',
    order: 21,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module22: {
    id: 'module22',
    name: 'Module 22',
    description: 'Golden Standard Module 22',
    icon: ContentCopyIcon,
    route: '/dashboard/module22',
    groupId: 'standard',
    order: 22,
    category: 'Standard',
    enabled: true,
    tier: 'tier2',
  },
  module23: {
    id: 'module23',
    name: 'Module 23',
    description: 'Golden Standard Module 23',
    icon: ExtensionIcon,
    route: '/dashboard/module23',
    groupId: 'standard',
    order: 23,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module24: {
    id: 'module24',
    name: 'Module 24',
    description: 'Golden Standard Module 24',
    icon: DescriptionIcon,
    route: '/dashboard/module24',
    groupId: 'standard',
    order: 24,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module25: {
    id: 'module25',
    name: 'Module 25',
    description: 'Golden Standard Module 25',
    icon: CheckCircleIcon,
    route: '/dashboard/module25',
    groupId: 'standard',
    order: 25,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module26: {
    id: 'module26',
    name: 'Module 26',
    description: 'Golden Standard Module 26',
    icon: CloudUploadIcon,
    route: '/dashboard/module26',
    groupId: 'standard',
    order: 26,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module27: {
    id: 'module27',
    name: 'Module 27',
    description: 'Golden Standard Module 27',
    icon: GraphicEqIcon,
    route: '/dashboard/module27',
    groupId: 'standard',
    order: 27,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module28: {
    id: 'module28',
    name: 'Module 28',
    description: 'Golden Standard Module 28',
    icon: VolumeUpIcon,
    route: '/dashboard/module28',
    groupId: 'standard',
    order: 28,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module29: {
    id: 'module29',
    name: 'Module 29',
    description: 'Golden Standard Module 29',
    icon: MusicNoteIcon,
    route: '/dashboard/module29',
    groupId: 'standard',
    order: 29,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
  module30: {
    id: 'module30',
    name: 'Module 30',
    description: 'Golden Standard Module 30',
    icon: FilterIcon,
    route: '/dashboard/module30',
    groupId: 'standard',
    order: 30,
    category: 'Standard',
    enabled: true,
    tier: 'tier3',
  },
};

/**
 * Get only enabled modules (for UI display)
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
  return module ? module.route : '/dashboard/module01';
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
