# Crisis Core –Final Fantasy VII– Reunion (`FFVII-CC-Guide`) — Automated & Real Browser QA Report

## 1. Automated Verification Battery (All Green Post-Final-Edit)
- `npm run typecheck` (`tsc -b`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm test` (`vitest run`): **PASS** (4 test files, 9/9 unit tests passing)
- `npm run audit:data`: **PASS** — 211/211 UI-verified trackables (0 orphans), 18 stops (Prologue–Ch. 10), 5 Fan Clubs, 6 Wutai Spies, 7 Wonders, 12 Wagon Parts, 300 Missions (10 categories + 16 Midgar missable unlocks), 18 DMW Images, 5 Genji/Heike pieces, 25 Bestiary entries (100% inline match), 16 Shops, 51 Trophies (1,000G Xbox sum), 0 inline `style={{}}`, 0 dropped Tailwind `var(--...)/opacity` classes.
- `npm run audit:missables`: **PASS** — All 11 story arcs ordered monotonically, 12 major cutoffs & Ch. 7 Midgar PONR verified.
- `npm run audit:search`: **PASS** — 287 deduplicated search docs (211 core + 176 lazy), all 16 veteran queries verified.
- `npm run build` + `scripts/postbuild.mjs` + `node scripts/audit-data.mjs --dist`: **PASS** — `dist/404.html` generated, pinned strict CSP (`style-src 'self'`, `font-src 'self'`, `object-src 'none'`, 0 `'unsafe-inline'`, 0 `*.firebaseapp.com`), all 5 lazy chunks isolated (`missions-data`, `fusion-dmw-data`, `trophies-data`, `encyclopedia-reference`, `firebase`).
- `npm audit --omit=dev`: **PASS** (0 production vulnerabilities, `firebase@^13.5.1`).

## 2. Real Headless Chromium QA (`vite preview` @ `127.0.0.1:4179`)
- **Cold-Load Network Audit:** Only `theme-init.js`, `index-*.js`, and `vendor-*.js` fetched — **0 B cold-load** across all 5 lazy chunks (including `firebase`).
- **Typography & Theme Audit:** Confirmed `getComputedStyle(h1).fontFamily` = `Oxanium, Inter, system-ui, sans-serif`; WCAG AA contrast >= 5.1:1 verified across Dark & Light themes.
- **Full 9-Tab & Search Spoiler Audit (`spoilerSafe: true`):** **0** raw `[[SPOILER:` tokens, **0** unredacted `Angeal Penance` / `Genesis Avatar` / `Genesis (Finale)` leaks across all 9 tabs, and searching `"Angeal Penance"` in Command Palette returns **0** results in spoiler-safe mode.
- **Interactive Workflows Verified:**
  - Desktop (`1440x900`) Dark & Light theme toggle, full nav fit (`navFits: true`), 0 horizontal overflow.
  - Non-trapping Walkthrough filter after clicking `Start Prologue` from Hub (`filterStuck: false`), inline Bestiary expansion (zero redirects), checkbox localStorage reload persistence.
  - Command Palette (`⌘K`) lazy sub-tab deep-links (`Genji Shield` → `#genji-shield`, `Barrier Piercing` → `#buster-sword-*`).
  - Auth modal offline notice + password-manager-safe `shellRef.inert`, Tablet (`768x1024` → `1280x800`) rotation drawer auto-close + inert unlock, Mobile (`390x844`) `Sync` button inside 390px + `Escape` drawer close + 0 overflow.
  - **0** console errors, **0** uncaught page errors, **0** failed requests.
- **Visual SVG Inspection (Screenshots Verified):**
  - `MidgarPonrTimelineSchematic`: Clean Row 2 title clear of connector drop, crisp cards, interactive keyboard focus highlight.
  - `MissionsUnlockTreeSchematic`: Clean 3-column arrows, zero border overflow.
  - `DmwGenjiProgressionSchematic`: Crisp 3-pillar layout, generous right margins on all labels.
