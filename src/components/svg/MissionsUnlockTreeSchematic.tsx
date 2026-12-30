export function MissionsUnlockTreeSchematic() {
  return (
    <div className="cc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
            Verified 300-Mission Dependency Schematic
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Midgar Missable Unlocks → Genji Gear → Minerva → Heike Soul (100%)
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Reopen Missions Menu at 100% to Claim Heike Soul
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
      <svg
        viewBox="0 0 960 326"
        className="h-auto min-w-[680px] w-full"
        role="img"
        aria-label="Crisis Core 300 Missions unlock schematic showing Midgar Ch. 2-7 missable NPC chains, Kactuar and Tonberry secret unlocks, Genji milestones, Minerva M9-6-6, and Heike Soul"
      >
        <defs>
          <marker id="cc-m-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-mako)" />
          </marker>
        </defs>

        <text x="18" y="26" className="svg-title" fontSize="11.5">
          1. MISSABLE MIDGAR NPC UNLOCKS (BY END OF CH. 7)
        </text>
        <text x="348" y="26" className="svg-title" fontSize="11.5">
          2. KEY POWER &amp; ACCESSORY MILESTONES
        </text>
        <text x="668" y="26" className="svg-title" fontSize="11.5">
          3. M9–M10 ENDGAME &amp; 100% REWARD
        </text>

        {/* Col 1: Missable NPC Chains */}
        {[
          { y: 42, code: 'M1-2-1..6 · M7-1-1..6', sub: 'LOVELESS Capt. & Briefing 3rd → Cute Parts', col: 'var(--accent-shinra)' },
          { y: 108, code: 'M2-1-1..6 · M8-2-1..6', sub: '6 Monster NPCs + Materia Room 6 Stones', col: 'var(--accent-shinra)' },
          { y: 174, code: 'M4-3-1..6 (6 Wutai Spies)', sub: 'Sequential ×3 talks → Walnut Wood + 2 Shops', col: 'var(--accent-shinra)' },
          { y: 240, code: 'M6-2-1..6 (City Exec)', sub: 'Shinra Lobby → Sector 8/5/6 Shops (3 Shops!)', col: 'var(--accent-shinra)' },
        ].map((box, i) => (
          <g key={i}>
            <rect x="18" y={box.y} width="292" height="54" rx="10" className="svg-node-bg" strokeWidth="1.3" />
            <rect x="18" y={box.y} width="5" height="54" rx="2.5" fill={box.col} />
            <text x="32" y={box.y + 22} className="svg-label" fontSize="11.5" fontWeight="700">
              {box.code}
            </text>
            <text x="32" y={box.y + 40} className="svg-sub" fontSize="10.2">
              {box.sub}
            </text>
            <path d={`M 310 ${box.y + 27} L 342 ${box.y + 27}`} className="svg-mako-stroke" strokeWidth="1.5" markerEnd="url(#cc-m-arrow)" />
          </g>
        ))}

        {/* Col 2: Power Milestones */}
        {[
          { y: 42, code: 'M7-2-2 & M7-2-5 · Slots 3 & 4', sub: 'Unlock 3rd & 4th Accessory Slots early!', col: 'var(--accent-mako)' },
          { y: 108, code: 'M7-3-6 & M7-4-6 · Limit Breaks', sub: 'Adaman Bangle (BHPL) & Brutal (BDL)', col: 'var(--accent-mako)' },
          { y: 174, code: 'M3-1-3 / M6-1-5 → M10 Secrets', sub: 'Kactuar & Tonberry → M10-1/10-2 DMW', col: 'var(--accent-buster)' },
          { y: 240, code: 'M7-6-6 · Magic Pot (Genji Shield)', sub: 'Gil Toss → Costly Punch → 99,999 → Octaslash', col: 'var(--accent-buster)' },
        ].map((box, i) => (
          <g key={i}>
            <rect x="348" y={box.y} width="286" height="54" rx="10" className="svg-node-bg" strokeWidth="1.3" />
            <rect x="348" y={box.y} width="5" height="54" rx="2.5" fill={box.col} />
            <text x="362" y={box.y + 22} className="svg-label" fontSize="11.5" fontWeight="700">
              {box.code}
            </text>
            <text x="362" y={box.y + 40} className="svg-sub" fontSize="10.2">
              {box.sub}
            </text>
            <path d={`M 634 ${box.y + 27} L 662 ${box.y + 27}`} className="svg-mako-stroke" strokeWidth="1.5" markerEnd="url(#cc-m-arrow)" />
          </g>
        ))}

        {/* Col 3: M9-M10 Endgame */}
        {[
          { y: 42, code: 'M9-5-4 · Network Shop Shade', sub: 'Genji Helm (1M) · Dualcast · Costly Punch', col: 'var(--accent-lifestream)' },
          { y: 108, code: 'M9-6-2 & M9-6-4 · BiS Loot', sub: 'Super Ribbon · Holy Tonberry · Genji Glove', col: 'var(--accent-lifestream)' },
          { y: 174, code: 'M9-6-6 · Minerva Superboss', sub: '10M Normal / 77.7M Hard → Divine Slayer', col: 'var(--accent-shinra)' },
          { y: 240, code: '300/300 Missions → Heike Soul', sub: 'Reopen Missions Menu → Trophy + Heike Soul', col: 'var(--accent-buster)' },
        ].map((box, i) => (
          <g key={i}>
            <rect x="668" y={box.y} width="274" height="54" rx="10" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="668" y={box.y} width="5" height="54" rx="2.5" fill={box.col} />
            <text x="682" y={box.y + 22} className="svg-label" fontSize="11.5" fontWeight="700">
              {box.code}
            </text>
            <text x="682" y={box.y + 40} className="svg-sub" fontSize="10.2">
              {box.sub}
            </text>
          </g>
        ))}
      </svg>
      </div>
    </div>
  );
}
