/**
 * Module Registry - Single Source of Truth for All Workspace Modules
 *
 * PURPOSE:
 * Central configuration for all modules with:
 * - Route mapping (navigation)
 * - Icons and labels (discovery UI)
 * - Categorization (grouping)
 * - Ordering (flexibility for importance, usage, etc.)
 *
 * USAGE:
 * - Import MODULES to get all modules
 * - Use getModulesByGroup() to filter by category
 * - Use getSortedModules() to get modules in desired order
 * - Use getSiblingModules() to get modules in same group (for swipeable tabs)
 *
 * ORDERING STRATEGIES:
 * - 'alphabetical': Sort by name (default)
 * - 'importance': Sort by order field (manually ranked)
 * - 'group': Group by category, then alphabetical
 * - Custom: Pass your own sort function
 *
 * FUTURE EXTENSIBILITY:
 * - Add 'usage_count' tracking per user
 * - Add 'tier' for access control (free, pro, enterprise)
 * - Add 'tags' for search/filtering
 * - Add 'color' for visual distinction
 */

import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import TranslateIcon from '@mui/icons-material/Translate';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SettingsIcon from '@mui/icons-material/Settings';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ExtensionIcon from '@mui/icons-material/Extension';
import { SvgIconProps } from '@mui/material/SvgIcon';

export interface Module {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<SvgIconProps>;
  route: string;
  groupId: string; // Links to FEATURE_GROUPS.id
  order: number; // For importance-based sorting
  category?: string; // For future grouping display
}

/**
 * All workspace modules
 * Ordered by importance/frequency of use (0 = most important)
 */
export const MODULES: Record<string, Module> = {
  overview: {
    id: 'overview',
    name: 'Overview',
    description: 'Dashboard and quick access to all modules',
    icon: HomeIcon,
    route: '/dashboard/overview',
    groupId: 'free-transcription',
    order: 0,
    category: 'Free Transcription',
  },
  library: {
    id: 'library',
    name: 'Library',
    description: 'Browse, organize, and manage your audio files',
    icon: FolderIcon,
    route: '/dashboard/library',
    groupId: 'free-transcription',
    order: 1,
    category: 'Free Transcription',
  },
  creator: {
    id: 'creator',
    name: 'Creator',
    description: 'Edit and enhance your transcriptions',
    icon: VideoFileIcon,
    route: '/dashboard/creator',
    groupId: 'content-creation',
    order: 2,
    category: 'Content Creation',
  },
  templates: {
    id: 'templates',
    name: 'Templates',
    description: 'Pre-built templates for common workflows',
    icon: ContentCopyIcon,
    route: '/dashboard/templates',
    groupId: 'content-creation',
    order: 3,
    category: 'Content Creation',
  },
  language: {
    id: 'language',
    name: 'Language',
    description: 'Translate and localize your audio content',
    icon: TranslateIcon,
    route: '/dashboard/language',
    groupId: 'audio-dubbing',
    order: 4,
    category: 'Audio Dubbing',
  },
  analytics: {
    id: 'analytics',
    name: 'Analytics',
    description: 'Track usage and performance metrics',
    icon: AnalyticsIcon,
    route: '/dashboard/analytics',
    groupId: 'admin-settings',
    order: 5,
    category: 'Admin & Settings',
  },
  settings: {
    id: 'settings',
    name: 'Settings',
    description: 'Manage account and workspace preferences',
    icon: SettingsIcon,
    route: '/dashboard/settings',
    groupId: 'admin-settings',
    order: 6,
    category: 'Admin & Settings',
  },
  integrations: {
    id: 'integrations',
    name: 'Integrations',
    description: 'Connect external tools and services',
    icon: ExtensionIcon,
    route: '/dashboard/integrations',
    groupId: 'admin-settings',
    order: 7,
    category: 'Admin & Settings',
  },
};

/**
 * Get all modules sorted by a strategy
 *
 * @param strategy - 'alphabetical' | 'importance' | 'group' | custom sort function
 * @returns Sorted array of modules
 *
 * EXAMPLES:
 * getSortedModules('alphabetical') → [Analytics, Creator, Integrations, ...]
 * getSortedModules('importance') → [Overview, Library, Creator, ...]
 * getSortedModules('group') → [Free Transcription group, Content Creation group, ...]
 * getSortedModules((a, b) => a.name.localeCompare(b.name)) → Custom sort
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
      // Group by category, then sort alphabetically within each group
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
 *
 * @param groupId - ID of the feature group (e.g., 'free-transcription')
 * @returns Array of modules in that group
 *
 * EXAMPLE:
 * getModulesByGroup('free-transcription')
 * → [Library, Overview]
 */
export function getModulesByGroup(groupId: string): Module[] {
  return Object.values(MODULES)
    .filter((m) => m.groupId === groupId)
    .sort((a, b) => a.order - b.order);
}

/**
 * Get sibling modules (same group) for swipeable tabs
 *
 * @param moduleId - The current module's ID
 * @returns Array of modules in same group (sorted by order)
 *
 * EXAMPLE:
 * getSiblingModules('library')
 * → [Overview, Library] (both in 'free-transcription' group)
 */
export function getSiblingModules(moduleId: string): Module[] {
  const module = MODULES[moduleId];
  if (!module) return [];
  return getModulesByGroup(module.groupId);
}

/**
 * Get a single module by ID
 *
 * @param moduleId - The module's ID
 * @returns Module object or undefined
 */
export function getModule(moduleId: string): Module | undefined {
  return MODULES[moduleId];
}

/**
 * Get route for a module (useful for navigation)
 *
 * @param moduleId - The module's ID
 * @returns The route path (e.g., '/dashboard/library')
 */
export function getModuleRoute(moduleId: string): string {
  const module = MODULES[moduleId];
  return module ? module.route : '/dashboard/overview';
}

/**
 * Get all unique group IDs
 *
 * @returns Array of groupIds used in modules
 * EXAMPLE:
 * getAllGroupIds()
 * → ['free-transcription', 'content-creation', 'audio-dubbing', 'admin-settings']
 */
export function getAllGroupIds(): string[] {
  const groupIds = new Set(Object.values(MODULES).map((m) => m.groupId));
  return Array.from(groupIds);
}

/**
 * Get all unique categories
 *
 * @returns Array of unique category strings
 * EXAMPLE:
 * getAllCategories()
 * → ['Free Transcription', 'Content Creation', 'Audio Dubbing', 'Admin & Settings']
 */
export function getAllCategories(): string[] {
  const categories = new Set(Object.values(MODULES).map((m) => m.category || m.groupId));
  return Array.from(categories);
}
