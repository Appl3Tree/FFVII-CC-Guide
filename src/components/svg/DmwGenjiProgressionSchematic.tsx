import type { EditionMode } from '../../types/guide';

interface DmwGenjiProgressionSchematicProps {
  editionMode: EditionMode;
}

export function DmwGenjiProgressionSchematic({
  editionMode,
}: DmwGenjiProgressionSchematicProps) {
  const isReunion = editionMode === 'reunion-hd';

  return (
    <div className="cc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
            Endgame Overview
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            {isReunion ? '18 DMW Images, 4 Genji Pieces, and Buster Sword' : '18 DMW Images and 4 Genji Pieces'}
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          {isReunion ? 'Reunion: Skippable DMW and Battle Stance' : 'PSP: Fullscreen DMW and No Battle Stance'}
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
      <svg
        viewBox="0 0 960 250"
        className="h-auto min-w-[680px] w-full"
        role="img"
        aria-label="Crisis Core endgame readiness schematic showing DMW 18 images, all 4 Genji equipment pieces, and Reunion Buster Sword Proficiency milestones"
      >
        {/* Pillar 1: DMW 18 Images */}
        <rect x="18" y="18" width="296" height="214" rx="12" className="svg-node-bg" strokeWidth="1.4" />
        <rect x="18" y="18" width="296" height="6" rx="3" fill="var(--accent-mako)" />
        <text x="34" y="46" className="svg-title" fontSize="13">
          1. DMW 100% (18 IMAGES)
        </text>
        <text x="34" y="70" className="svg-label" fontSize="11" fontWeight="600">
          • 7 Characters (Story Unlocks)
        </text>
        <text x="34" y="88" className="svg-sub" fontSize="10.2">
          6 main: 10% + 4×10% + 2×25% memories
        </text>
        <text x="34" y="104" className="svg-sub" fontSize="10.2">
          Genesis: 10% + 2×45% (Genesis Mode)
        </text>
        <text x="34" y="128" className="svg-label" fontSize="11" fontWeight="600">
          • 5 Summons + 6 Chocobo Mode
        </text>
        <text x="34" y="146" className="svg-sub" fontSize="10.2">
          Trigger Limit ONCE → instant 100%!
        </text>
        <text x="34" y="164" fill="var(--accent-shinra)" fontSize="10.2" fontWeight="700">
          MISSABLE: Phoenix (Ch. 8 Water Tower)
        </text>
        <text x="34" y="182" fill="var(--accent-shinra)" fontSize="10.2" fontWeight="700">
          MISSABLE: QMC+ DMW Shop (Ch. 9 Gongaga)
        </text>
        <text x="34" y="212" fill="var(--accent-lifestream)" fontSize="9.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          18 Images → Fury Ring · 100% → Genji Armor
        </text>

        {/* Pillar 2: 4 Genji Pieces */}
        <rect x="332" y="18" width="296" height="214" rx="12" className="svg-node-bg" strokeWidth="1.4" />
        <rect x="332" y="18" width="296" height="6" rx="3" fill="var(--accent-buster)" />
        <text x="348" y="46" className="svg-title" fontSize="13">
          2. ALL 4 GENJI PIECES
        </text>
        <text x="348" y="72" className="svg-label" fontSize="11" fontWeight="700">
          Genji Helm (0 MP/AP · Auto-Libra)
        </text>
        <text x="348" y="88" className="svg-sub" fontSize="10.2">
          Network Shop Shade (M9-5-4) · 1,000,000 Gil
        </text>
        <text x="348" y="112" className="svg-label" fontSize="11" fontWeight="700">
          Genji Armor (99,999 HP · Endure · Regen)
        </text>
        <text x="348" y="128" className="svg-sub" fontSize="10.2">
          100% on all 18 DMW → open DMW menu
        </text>
        <text x="348" y="152" className="svg-label" fontSize="11" fontWeight="700">
          Genji Shield (Barrier · Absorb All · Null)
        </text>
        <text x="348" y="168" className="svg-sub" fontSize="10.2">
          M7-6-6 Magic Pot: Gil Toss, Costly, 99,999, Octaslash
        </text>
        <text x="348" y="192" className="svg-label" fontSize="11" fontWeight="700">
          Genji Glove (99,999 DMG · Auto-Crit)
        </text>
        <text x="348" y="208" className="svg-sub" fontSize="10.2">
          Treasure chest in M9-6-4: Biomechanical
        </text>

        {/* Pillar 3: Buster Sword Proficiency */}
        <rect x="646" y="18" width="296" height="214" rx="12" className="svg-node-bg" strokeWidth="1.4" />
        <rect x="646" y="18" width="296" height="6" rx="3" fill="var(--accent-lifestream)" />
        <text x="662" y="46" className="svg-title" fontSize="13">
          3. BUSTER SWORD ({isReunion ? 'REUNION' : 'PSP NOTE'})
        </text>
        {isReunion ? (
          <>
            <text x="662" y="72" className="svg-label" fontSize="11" fontWeight="700">
              Unlocks Ch. 6 · Max +0.57% / Battle
            </text>
            <text x="662" y="90" className="svg-sub" fontSize="9.6">
              +0.25% Strong · +0.25% Command · +0.07% Guard
            </text>
            <text x="662" y="118" fill="var(--accent-mako)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              Start: Guard, Strong Attack, Necrosmose
            </text>
            <text x="662" y="144" fill="var(--accent-buster)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              Damage Limit Break: Up to 99,999
            </text>
            <text x="662" y="170" fill="var(--accent-lifestream)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              Barrier Piercing &amp; Removal (+5% each)
            </text>
            <text x="662" y="206" className="svg-sub" fontSize="9.4">
              100% true cap · Carries over to New Game+.
            </text>
          </>
        ) : (
          <>
            <text x="662" y="78" className="svg-label" fontSize="11" fontWeight="700">
              Absent in PSP Original (2007)
            </text>
            <text x="662" y="100" className="svg-sub" fontSize="10.4">
              PSP Zack uses standard melee attacks only.
            </text>
            <text x="662" y="124" className="svg-sub" fontSize="10.4">
              Break Damage Limit requires Brutal (M7-4-6)
            </text>
            <text x="662" y="142" className="svg-sub" fontSize="10.4">
              or Genji Glove (M9-6-4).
            </text>
            <text x="662" y="174" fill="var(--accent-buster)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              PSP Tip: Minerva Hard = 20M HP (vs 77.7M HD)
            </text>
          </>
        )}
      </svg>
      </div>
    </div>
  );
}
