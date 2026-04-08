#!/bin/bash

# Run all broken and fixed examples in sequence
# Usage: ./debug.sh
# Each example shows the real error, then the fix

RESET="\033[0m"
RED="\033[31m"
GREEN="\033[32m"
YELLOW="\033[33m"
CYAN="\033[36m"
BOLD="\033[1m"

section() {
  echo ""
  echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
  echo -e "${CYAN}${BOLD}  $1${RESET}"
  echo -e "${CYAN}${BOLD}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
}

broken() {
  echo -e "\n${RED}▶ BROKEN:${RESET} $1"
}

fixed() {
  echo -e "\n${GREEN}▶ FIXED:${RESET} $1"
}

# ── 01: ERR_REQUIRE_ESM ──────────────────────────────────────────────────────
section "01 — ERR_REQUIRE_ESM"

broken "require('chalk') in a CJS file — chalk v5 is ESM-only"
cd 01-err-require-esm/broken && npm install --silent 2>/dev/null
node index.js 2>&1 || true
cd ../..

fixed "dynamic import() inside CJS"
cd 01-err-require-esm/fixed && npm install --silent 2>/dev/null
node index.js
cd ../..

# ── 02: Missing .js extension ────────────────────────────────────────────────
section "02 — ERR_MODULE_NOT_FOUND (missing .js extension)"

broken "import './utils' in ESM — no extension = not found"
cd 02-missing-extension/broken
node index.js 2>&1 || true
cd ../..

fixed "import './utils.js' — explicit extension"
cd 02-missing-extension/fixed
node index.js
cd ../..

# ── 03: __dirname ────────────────────────────────────────────────────────────
section "03 — __dirname not defined in ESM"

broken "__dirname used inside an ESM file"
cd 03-dirname/broken
node index.js 2>&1 || true
cd ../..

fixed "import.meta.url pattern"
cd 03-dirname/fixed
node index.js
cd ../..

# ── 04: Named exports from CJS ───────────────────────────────────────────────
section "04 — Named export failure from CJS package"

broken "import { chunk } from 'lodash' — lodash is CJS, no named exports"
cd 04-named-exports/broken && npm install --silent 2>/dev/null
node index.js 2>&1 || true
cd ../..

fixed "import _ from 'lodash', then destructure"
cd 04-named-exports/fixed && npm install --silent 2>/dev/null
node index.js
cd ../..

# ── 05: Dual package hazard ──────────────────────────────────────────────────
section "05 — Dual package hazard (no error, silent split state)"

cd 05-dual-pkg-hazard
node index.js
cd ..

# ── Done ─────────────────────────────────────────────────────────────────────
echo ""
echo -e "${GREEN}${BOLD}All examples complete.${RESET}"
echo -e "Read the full breakdown: ${YELLOW}https://stackdevlife.com${RESET}"
echo ""
