/**
 * Workspace Feature Groups Configuration
 *
 * PURPOSE:
 * Organize modules into logical groups for discovery and navigation.
 * As the app grows, users can focus on their specific workflow without
 * navigating through 20+ cards.
 *
 * TEMPORARY PLACEHOLDERS:
 * - Group names and module assignments are intentionally flexible
 * - Don't represent final product organization
 * - Easy to reorganize, rename, or redistribute modules
 * - Groups may be combined, split, or renamed at any time
 *
 * REORGANIZATION TIPS:
 * 1. Modify FEATURE_GROUPS array to add/remove/reorder groups
 * 2. Update 'modules' array to move modules between groups
 * 3. Change 'name' and 'description' to match your workflow
 * 4. Use 'color' for visual distinction (primary, secondary, success, error, warning, info)
 * 5. 'id' is internal identifier - keep unique but can be renamed
 *
 * FUTURE CONSIDERATIONS:
 * - Add 'icon' property for visual branding
 * - Add 'tier' property (free, pro, enterprise) for access control
 * - Add 'tags' array for searching/filtering
 * - Add 'popularity' or 'order' for ranking
 *
 * EXAMPLE FUTURE GROUPINGS:
 * - Content Creator: creator, caption-editor, effects, templates
 * - Transcription: library, quality-check, export-formats
 * - Audio Processing: dubbing, voice-cloning, audio-effects
 * - Collaboration: sharing, comments, version-history
 * - Admin: settings, integrations, analytics, billing
 */

export const FEATURE_GROUPS = [
  {
    id: 'free-transcription',
    name: 'Free Transcription',
    description: 'Upload files and view transcriptions',
    modules: ['library', 'overview'],
    color: 'primary',
    icon: 'FolderIcon', // Future: use actual icon
    tier: 'free', // Future: for access control
  },
  {
    id: 'content-creation',
    name: 'Content Creation',
    description: 'Create and edit content',
    modules: ['creator', 'templates'],
    color: 'secondary',
    icon: 'VideoFileIcon',
    tier: 'pro',
  },
  {
    id: 'audio-dubbing',
    name: 'Audio Dubbing',
    description: 'Dub and translate audio',
    modules: ['language', 'analytics'],
    color: 'info',
    icon: 'TranslateIcon',
    tier: 'pro',
  },
  {
    id: 'admin-settings',
    name: 'Admin & Settings',
    description: 'Configure workspace',
    modules: ['settings', 'integrations'],
    color: 'warning',
    icon: 'SettingsIcon',
    tier: 'free',
  },
];

/**
 * Module Registry (Future)
 * Could expand to include metadata about each module:
 * - Full display name
 * - Icon component
 * - Description
 * - Route path
 * - Required tier
 * - Status (active, beta, coming-soon)
 */
export const MODULE_REGISTRY = {
  library: {
    name: 'Library',
    route: '/dashboard/library',
    icon: 'FolderIcon',
  },
  overview: {
    name: 'Overview',
    route: '/dashboard/overview',
    icon: 'HomeIcon',
  },
  creator: {
    name: 'Creator',
    route: '/dashboard/creator',
    icon: 'VideoFileIcon',
  },
  templates: {
    name: 'Templates',
    route: '/dashboard/templates',
    icon: 'ContentCopyIcon',
  },
  language: {
    name: 'Language',
    route: '/dashboard/language',
    icon: 'TranslateIcon',
  },
  analytics: {
    name: 'Analytics',
    route: '/dashboard/analytics',
    icon: 'AnalyticsIcon',
  },
  settings: {
    name: 'Settings',
    route: '/dashboard/settings',
    icon: 'SettingsIcon',
  },
  integrations: {
    name: 'Integrations',
    route: '/dashboard/integrations',
    icon: 'ExtensionIcon',
  },
};
