# Crisis Core –Final Fantasy VII– Reunion (`FFVII-CC-Guide`) — Bespoke Specification

## 1. Visual Identity & Atmosphere
- **Theme Pair:**
  - **Dark (`dark`, default):** *SOLDIER 1st Class Mako Steel & Buster Sword Obsidian* — deep Shinra obsidian slate (`#060b10`), gunmetal HUD panels (`#0e1720`), luminous Mako cyan (`#22d3ee`), Lifestream emerald (`#34d399`), Buster Limit amber (`#fbbf24`), and Shinra crimson alert (`#fda4af`).
  - **Light (`light`):** *Shinra Building Daylight & Sector 5 Church Parchment* — crisp steel-ivory (`#edf3f7`), white dossier cards (`#ffffff`), Mako teal (`#0e7490`), Lifestream emerald (`#047857`), forged brass (`#b45309`), and Shinra crimson (`#b91c1c`).
- **Typography:** Self-hosted `@fontsource/oxanium` (tactical SOLDIER / DMW HUD headings), `@fontsource/inter` (body), `@fontsource/jetbrains-mono` (HP, Gil, Mission codes, DMW %, Trophy GS). Zero external font CDNs (`font-src 'self'`).
- **Custom Inline SVGs (All 3 Verified & 100% Spoiler-Safe when `spoilerSafe: true`):**
  1. `MidgarPonrTimelineSchematic` — Interactive Prologue–Ch. 10 progression & hard cutoff bar highlighting the **End of Chapter 7 Midgar Point of No Return** (Fan Clubs, 6 Wutai Spies, 16 Missable Mission Unlocks, 3 Flower Wagons, Reporter Mail) and **Ch. 8–10** cutoffs (Phoenix DMW, QMC+ Gongaga chest, Final Door save for Hard Mode & Minerva).
  2. `MissionsUnlockTreeSchematic` — Verified M1–M10 300-Mission convergence schematic tracing the 6 Midgar NPC missable chains + Kactuar/Tonberry secrets → Accessory Slots (`M7-2-2/5`) → `M7-6-6` Genji Shield → `M9-5-4` Shade Shop → `M9-6-4` Genji Glove → `M9-6-6` Minerva (`Divine Slayer`) → 100% **Heike Soul**.
  3. `DmwGenjiProgressionSchematic` — Verified DMW 18-Image / Genji 4-Piece / Buster Sword Proficiency (0%→95%) endgame readiness matrix.

## 2. Live Edition Lens & Spoiler Safety
- **Editions:** `reunion-hd` (2022 PC/PS5/PS4/Switch/Xbox — Prologue + Ch. 1–10, Buster Sword Battle Stance & Proficiency, Ability Gauge interrupts, 77,777,777 HP Hard Minerva, Ch. 10 Hard switch for `SOLDIER of Legend`) vs `psp-2007` (Original PSP — Ch. 1–11 numbering, 20M Hard Minerva, Phoenix Down abort gil farm, unskippable DMW).
- **Spoiler-Safe Mode (Default ON):** Redacts Angeal's Ch. 5 fate (`[[SPOILER:Ch. 5 Boss|Angeal Penance]]`), Project G / Project S Jenova origins, Sephiroth's Nibelheim fall, and Zack's Ch. 10 final stand while NEVER hiding missable cutoffs, quiz answers, spy locations, or mission unlock NPCs.

## 3. Security, Sync & Performance Contract
- Strict 1:1 `firestore.rules` ↔ `saveCloudState()` (`/users/{uid}/guides/ff7-cc`), lazy dynamic Firebase SDK imports (**0 B cold-load**), pinned CSP (`style-src 'self'`, `font-src 'self'`, `object-src 'none'`, zero `*.firebaseapp.com` wildcards), password-manager-safe `shellRef.inert` + tablet rotation drawer close + `Escape` close + ARIA 1.2 combobox Command Palette + 5 lazy chunks (`0 B` cold-load).
