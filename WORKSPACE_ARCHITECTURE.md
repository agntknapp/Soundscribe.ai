# Workspace Architecture Map
**Single Source of Truth: Module Registry → Routes → Navigation**

---

## 📁 Simplified File Tree (Workspace Only)

```
Soundscribe.ai/
│
├── modules/                              # Business logic & data layer
│   ├── Workspace/
│   │   ├── module-registry.ts           # ⭐ SINGLE SOURCE OF TRUTH (30 modules)
│   │   ├── groupings.ts                 # Legacy grouping config (to be deprecated)
│   │   └── theme/
│   │       └── WorkspaceTheme.tsx       # Workspace-specific theme overrides
│   │
│   └── Shared/                          # Reusable UI components
│       ├── components/
│       │   ├── GlassCard.tsx
│       │   ├── GlassIconButton.tsx
│       │   ├── MiniPlayer.tsx
│       │   ├── SwipeHint.tsx
│       │   └── index.ts
│       └── index.ts
│
└── app/                                  # Next.js App Router (routing layer)
    └── (workspace)/                      # Route group (shared layout)
        ├── layout.tsx                    # Root workspace layout (optional)
        │
        └── dashboard/
            ├── layout.tsx                # ⭐ MAIN LAYOUT (sidebar + bottom nav)
            │
            ├── page.tsx                  # /dashboard (redirect or landing)
            │
            ├── modules/
            │   └── page.tsx              # ⭐ MODULE GRID PAGE (tier tabs + swipeable views)
            │
            ├── [moduleId]/               # ⭐ DYNAMIC ROUTE (handles all 30 modules)
            │   └── page.tsx              # Fetches module from registry by ID
            │
            ├── overview/                 # Static routes for enabled modules
            │   └── page.tsx              # (3 core modules)
            ├── library/
            │   └── page.tsx
            ├── creator/
            │   └── page.tsx
            │
            ├── analytics/                # (7 tier1 modules)
            │   └── page.tsx
            ├── language/
            │   └── page.tsx
            ├── templates/
            │   └── page.tsx
            ├── settings/
            │   └── page.tsx
            └── integrations/
                └── page.tsx

```

---

## 🔗 Data Flow & Connections

### 1️⃣ **Module Registry → Routes**

```
modules/Workspace/module-registry.ts
│
├── MODULES (Record<string, Module>)
│   ├── 30 modules defined
│   ├── Each has: id, name, icon, route, tier, enabled, etc.
│   │
│   └── Examples:
│       ├── overview: { route: '/dashboard/overview', enabled: true }
│       ├── library: { route: '/dashboard/library', enabled: true }
│       ├── quality_check: { route: '/dashboard/quality-check', enabled: false }
│       └── voice_cloning: { route: '/dashboard/voice-cloning', enabled: false }
│
├── Helper Functions
│   ├── getModule(id)             → Get single module
│   ├── getEnabledModules()       → Filter by enabled flag
│   ├── getModulesByTier(tier)    → Filter by tier (core/tier1/tier2/tier3)
│   ├── getSiblingModules(id)     → Get modules in same group
│   └── getModuleStats()          → Get counts/analytics
│
└── Used By:
    ├── app/dashboard/modules/page.tsx           (Grid display)
    ├── app/dashboard/[moduleId]/page.tsx        (Dynamic routing)
    └── app/dashboard/layout.tsx                 (Sidebar nav - hardcoded for now)
```

---

### 2️⃣ **Routes → Navigation Components**

```
app/dashboard/layout.tsx
│
├── WORKFLOWS (Hardcoded array)
│   ├── 8 modules hardcoded for sidebar
│   ├── Should eventually pull from: getEnabledModules()
│   └── Maps to: { id, label, icon, href }
│
├── Desktop Sidebar (Permanent Drawer)
│   ├── Lists 8 hardcoded workflows
│   ├── Highlights active route
│   └── Theme toggle at bottom
│
├── Mobile Top Bar (Hamburger + Logo)
│   └── Opens temporary drawer with same sidebar content
│
└── Mobile Bottom Nav (Fixed, iOS-compliant)
    ├── Back Button    → router.back() (history tracked)
    ├── Home Button    → /dashboard/modules
    └── Forward Button → router.forward() (history tracked)
```

```
app/dashboard/modules/page.tsx
│
├── Tier Tabs (Scrollable)
│   ├── Dynamically generated from getAllTiers()
│   ├── Shows: "Core (3)", "Tier 1 (7)", "Tier 2 (12)", "Tier 3 (8)"
│   └── Synced with SwipeableViews via tabIndex state
│
├── SwipeableViews
│   ├── 4 panels (one per tier)
│   ├── Each panel contains a Grid
│   │
│   └── Grid of Module Cards
│       ├── Generated from getModulesByTier(tier)
│       ├── Shows ALL modules (enabled + disabled)
│       ├── Enabled: full color, clickable → router.push(module.route)
│       └── Disabled: dimmed + 🔒 "Coming Soon" chip
│
└── Header Stats
    ├── "10 enabled, 20 coming soon"
    └── "Core: 3 | Tier 1: 7 | Tier 2: 12 | Tier 3: 8"
```

---

### 3️⃣ **Dynamic Routing Flow**

```
User clicks module card → router.push(module.route)
│
├── Example: "/dashboard/quality-check"
│
├── Next.js matches: app/dashboard/[moduleId]/page.tsx
│
├── Dynamic Route Logic:
│   ├── Extract moduleId from URL: "quality-check"
│   ├── Convert hyphen to underscore: "quality_check"
│   ├── Fetch from registry: getModule('quality_check')
│   │
│   └── Rendering:
│       ├── Module not found?    → Show error alert
│       ├── Module.enabled=false? → Show "Coming Soon" page
│       └── Module.enabled=true?  → Show module content
│
└── Fallback Routes:
    ├── Enabled modules can have dedicated static routes
    ├── Example: /dashboard/overview → app/dashboard/overview/page.tsx
    └── But [moduleId] catches all 30 modules as backup
```

---

## 🧭 Navigation Entry Points

### **Desktop Users:**
```
Sidebar (always visible)
├── Click any workflow → Navigate to route
└── Active state highlights current page
```

### **Mobile Users:**
```
Option 1: Hamburger Menu
├── Tap hamburger → Opens drawer
└── Tap workflow → Navigate + close drawer

Option 2: Bottom Nav Home Button
├── Tap Home button → /dashboard/modules
├── Browse grid → Tap module card → Navigate
└── Use Back/Forward for history
```

---

## 🎯 Key Architecture Patterns

### **✅ "Wire all now, gate features later"**
- All 30 routes work (even disabled ones)
- Dynamic `[moduleId]` route catches everything
- Enabled flag controls visibility in grid
- Disabled modules show "Coming Soon" page

### **✅ Single Source of Truth**
- `MODULES` object in `module-registry.ts`
- Change `enabled: true` → module appears in grid
- Routes automatically work via dynamic routing
- No refactoring needed to enable new features

### **✅ Tier-Based Roadmap**
- **Core (3)**: Always enabled, fundamental features
- **Tier 1 (7)**: MVP features, enabled by default
- **Tier 2 (12)**: Year 1 roadmap, pre-wired but disabled
- **Tier 3 (8)**: Future/premium, pre-wired but disabled

### **✅ Separation of Concerns**
- **`modules/`**: Business logic, data, helpers
- **`app/`**: Routing, layouts, page components
- **Registry** defines what exists
- **Routes** make it accessible
- **Layout** provides navigation chrome

---

## 🔄 State Synchronization

### **Tabs ↔ SwipeableViews Sync**
```typescript
// Shared state
const [tabIndex, setTabIndex] = React.useState(0);

// Tab clicks
const handleTabChange = (event, newValue) => {
  setTabIndex(newValue); // Update state
};

// Swipe gestures
const handleSwipeChange = (index) => {
  setTabIndex(index); // Update state
};

// Both components read from same state
<Tabs value={tabIndex} onChange={handleTabChange} />
<SwipeableViews index={tabIndex} onChangeIndex={handleSwipeChange} />
```

### **Mobile History Tracking**
```typescript
// Track navigation history
const [navigationHistory, setNavigationHistory] = React.useState<string[]>([]);
const [currentHistoryIndex, setCurrentHistoryIndex] = React.useState(0);

// Add to history on route change
React.useEffect(() => {
  setNavigationHistory((prev) => [...prev, pathname]);
  setCurrentHistoryIndex((prev) => prev + 1);
}, [pathname]);

// Back/forward buttons use history
const canGoBack = currentHistoryIndex > 0;
const canGoForward = currentHistoryIndex < navigationHistory.length - 1;
```

---

## 📊 Module Registry Stats (Current State)

```
Total Modules:     30
Enabled:           10 (33%)
Disabled:          20 (67%)

Breakdown by Tier:
├── Core:          3 (all enabled)
├── Tier 1:        7 (all enabled)
├── Tier 2:       12 (all disabled)
└── Tier 3:        8 (all disabled)

Static Routes:     8 pages (overview, library, creator, analytics, language, templates, settings, integrations)
Dynamic Routes:    1 catch-all [moduleId]
Sidebar Entries:   8 hardcoded (should pull from getEnabledModules())
Grid Displays:    30 cards across 4 tier tabs
```

---

## 🚀 Future Improvements

### **1. Sync Sidebar with Registry**
```typescript
// Current: Hardcoded WORKFLOWS array
const WORKFLOWS = [ /* 8 hardcoded items */ ];

// Future: Pull from registry
const WORKFLOWS = getEnabledModules()
  .sort((a, b) => a.order - b.order)
  .map(m => ({
    id: m.id,
    label: m.name,
    icon: m.icon,
    href: m.route,
  }));
```

### **2. Add Search/Filter to Grid**
```typescript
// Filter by:
├── Enabled/Disabled toggle
├── Text search (name, description)
├── Category filter (Core, Transcription, Content, etc.)
└── Group filter (from groupings.ts)
```

### **3. Retire groupings.ts**
- Legacy file with duplicate data
- `module-registry.ts` now has `groupId` and `category` fields
- Can safely delete `groupings.ts` once sidebar is migrated

### **4. Add Module Metadata**
```typescript
// Future fields in Module interface:
├── status: 'active' | 'beta' | 'coming-soon' | 'deprecated'
├── requiredTier: 'free' | 'pro' | 'enterprise'
├── tags: string[] (for search/filter)
├── popularity: number (for trending/recommended)
└── betaAccessList: string[] (user IDs for beta testing)
```

---

## 📝 Summary

**This architecture achieves:**
✅ 30 modules managed from one registry file
✅ Tier-based roadmap (3 + 7 + 12 + 8)
✅ Dynamic routing catches all modules
✅ Grid displays ALL modules with clear "Coming Soon" indicators
✅ Tabs + SwipeableViews perfectly synced
✅ Mobile-first bottom nav (iOS-compliant)
✅ Full accessibility (ARIA labels everywhere)
✅ "Wire all now, gate features later" philosophy

**To enable a new module:**
1. Change `enabled: false` → `enabled: true` in registry
2. That's it! Module appears in grid automatically
3. Route already works via dynamic routing
4. Optional: Create dedicated static route for better SEO

**To add a new module:**
1. Add entry to `MODULES` object in `module-registry.ts`
2. Set tier, enabled flag, route, icon, etc.
3. That's it! Everything else is automatic
