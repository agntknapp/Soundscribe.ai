#!/bin/bash
# Soundscribe.ai Module Compliance Guardrails
# Enforces module portability, self-containment, and domain-specific architecture
# Usage: ./.compliance-guardrails.sh [--strict]

set -e

# Colors for output
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

STRICT_MODE="${1:-}"
VIOLATIONS_FOUND=0

echo "=========================================="
echo "Soundscribe.ai Compliance Guardrails"
echo "=========================================="
echo ""

# ==========================================
# RULE 1: No unauthorized root .md files
# ==========================================
echo "RULE 1: Checking for unauthorized root .md files..."

AUTHORIZED_ROOT_DOCS=(
  "COMPLIANCE.md"
  "CONTRIBUTING.md"
  "README.md"
)

ROOT_MD_FILES=$(find /home/user/Soundscribe.ai -maxdepth 1 -name "*.md" -type f 2>/dev/null || echo "")

if [ -n "$ROOT_MD_FILES" ]; then
  while IFS= read -r file; do
    BASENAME=$(basename "$file")
    IS_AUTHORIZED=0

    for AUTH_DOC in "${AUTHORIZED_ROOT_DOCS[@]}"; do
      if [ "$BASENAME" = "$AUTH_DOC" ]; then
        IS_AUTHORIZED=1
        break
      fi
    done

    if [ $IS_AUTHORIZED -eq 0 ]; then
      echo -e "${RED}✗ VIOLATION: Unauthorized root .md file: $file${NC}"
      VIOLATIONS_FOUND=$((VIOLATIONS_FOUND + 1))
    fi
  done <<< "$ROOT_MD_FILES"
fi

if [ $VIOLATIONS_FOUND -eq 0 ]; then
  echo -e "${GREEN}✓ No unauthorized root .md files found${NC}"
fi
echo ""

# ==========================================
# RULE 2: Module imports must stay domain-specific
# ==========================================
echo "RULE 2: Checking module import boundaries..."

IMPORT_VIOLATIONS=0

# Check for modules importing from @/app directory (not allowed)
MODULES_WITH_APP_IMPORTS=$(grep -r "@/app" /home/user/Soundscribe.ai/modules --include="*.tsx" --include="*.ts" --include="*.jsx" --include="*.js" 2>/dev/null | \
  grep -v "node_modules" | \
  grep -v "@/app/theme" | \
  cut -d: -f1 | sort -u || echo "")

if [ -n "$MODULES_WITH_APP_IMPORTS" ]; then
  while IFS= read -r file; do
    # Allowed: @/app/theme/neutral in Workspace theme
    if [[ "$file" == *"Workspace/theme/WorkspaceTheme"* ]]; then
      continue
    fi

    echo -e "${RED}✗ VIOLATION: Module imports from @/app directory: $file${NC}"
    grep "@/app" "$file" | head -1 | sed 's/^/   /'
    VIOLATIONS_FOUND=$((VIOLATIONS_FOUND + 1))
    IMPORT_VIOLATIONS=$((IMPORT_VIOLATIONS + 1))
  done <<< "$MODULES_WITH_APP_IMPORTS"
fi

# Check for cross-module shared-theme imports (only Auth, LandingPage, Workspace allowed to have theme)
SHARED_THEME_IMPORTS=$(grep -r "modules/shared-theme" /home/user/Soundscribe.ai --include="*.tsx" --include="*.ts" --include="*.jsx" --include="*.js" 2>/dev/null | \
  grep -v "node_modules" | \
  grep -v "modules/Auth/theme" | \
  grep -v "modules/LandingPage" | \
  grep -v "modules/Workspace/theme" | \
  grep -v "app/" | \
  cut -d: -f1 | sort -u || echo "")

if [ -n "$SHARED_THEME_IMPORTS" ]; then
  while IFS= read -r file; do
    echo -e "${RED}✗ VIOLATION: Unauthorized shared-theme import: $file${NC}"
    grep "modules/shared-theme" "$file" | head -1 | sed 's/^/   /'
    VIOLATIONS_FOUND=$((VIOLATIONS_FOUND + 1))
    IMPORT_VIOLATIONS=$((IMPORT_VIOLATIONS + 1))
  done <<< "$SHARED_THEME_IMPORTS"
fi

if [ $IMPORT_VIOLATIONS -eq 0 ]; then
  echo -e "${GREEN}✓ All module imports are domain-specific${NC}"
fi
echo ""

# ==========================================
# RULE 3: Theme usage must be domain-specific
# ==========================================
echo "RULE 3: Checking theme domain isolation..."

THEME_VIOLATIONS=0

# Check for MarketingTheme imported outside marketing domain
# Exclude comments and type definitions
MARKETING_THEME_MISUSE=$(grep -r "import.*MarketingTheme\|from.*MarketingTheme" /home/user/Soundscribe.ai --include="*.tsx" --include="*.ts" 2>/dev/null | \
  grep -v "node_modules" | \
  grep -v "app/(marketing)" | \
  cut -d: -f1 | sort -u || echo "")

if [ -n "$MARKETING_THEME_MISUSE" ]; then
  while IFS= read -r file; do
    echo -e "${RED}✗ VIOLATION: MarketingTheme used outside marketing domain: $file${NC}"
    VIOLATIONS_FOUND=$((VIOLATIONS_FOUND + 1))
    THEME_VIOLATIONS=$((THEME_VIOLATIONS + 1))
  done <<< "$MARKETING_THEME_MISUSE"
fi

# Check for WorkspaceTheme imported outside workspace
# Exclude comments and type definitions
WORKSPACE_THEME_MISUSE=$(grep -r "import.*WorkspaceTheme\|from.*WorkspaceTheme" /home/user/Soundscribe.ai --include="*.tsx" --include="*.ts" 2>/dev/null | \
  grep -v "node_modules" | \
  grep -v "modules/Workspace" | \
  grep -v "app/(workspace)" | \
  cut -d: -f1 | sort -u || echo "")

if [ -n "$WORKSPACE_THEME_MISUSE" ]; then
  while IFS= read -r file; do
    echo -e "${RED}✗ VIOLATION: WorkspaceTheme used outside workspace domain: $file${NC}"
    VIOLATIONS_FOUND=$((VIOLATIONS_FOUND + 1))
    THEME_VIOLATIONS=$((THEME_VIOLATIONS + 1))
  done <<< "$WORKSPACE_THEME_MISUSE"
fi

if [ $THEME_VIOLATIONS -eq 0 ]; then
  echo -e "${GREEN}✓ Theme usage is properly domain-isolated${NC}"
fi
echo ""

# ==========================================
# RULE 4: Module relative imports
# ==========================================
echo "RULE 4: Checking module relative import paths..."

RELATIVE_PATH_VIOLATIONS=0

# Check for LandingPage using ../shared-theme instead of ./shared-theme
LANDING_PAGE_IMPORTS=$(grep -r "\.\./shared-theme" /home/user/Soundscribe.ai/modules/LandingPage --include="*.tsx" --include="*.ts" 2>/dev/null || echo "")

if [ -n "$LANDING_PAGE_IMPORTS" ]; then
  echo -e "${RED}✗ VIOLATION: LandingPage uses parent directory shared-theme: ../shared-theme${NC}"
  echo "   Should use: ./shared-theme"
  VIOLATIONS_FOUND=$((VIOLATIONS_FOUND + 1))
  RELATIVE_PATH_VIOLATIONS=$((RELATIVE_PATH_VIOLATIONS + 1))
fi

if [ $RELATIVE_PATH_VIOLATIONS -eq 0 ]; then
  echo -e "${GREEN}✓ All module relative import paths are correct${NC}"
fi
echo ""

# ==========================================
# Summary
# ==========================================
echo "=========================================="
echo "Compliance Guardrail Summary"
echo "=========================================="

if [ $VIOLATIONS_FOUND -eq 0 ]; then
  echo -e "${GREEN}✓ ALL GUARDRAILS PASSED${NC}"
  echo "  - No unauthorized root .md files"
  echo "  - All module imports are domain-specific"
  echo "  - Theme usage is properly isolated"
  echo "  - Module relative import paths are correct"
  exit 0
else
  echo -e "${RED}✗ GUARDRAIL VIOLATIONS FOUND: $VIOLATIONS_FOUND${NC}"

  if [ "$STRICT_MODE" = "--strict" ]; then
    echo ""
    echo "Build would FAIL in strict mode"
    exit 1
  else
    echo ""
    echo "Run with --strict flag to fail on violations in CI"
    exit 0
  fi
fi
