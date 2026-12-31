import type { ChapterId, EditionMode } from '../../types/guide';

interface MidgarPonrTimelineSchematicProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  onSelectChapter?: (ch: ChapterId) => void;
}

export function MidgarPonrTimelineSchematic({
  editionMode,
  spoilerSafe,
  onSelectChapter,
}: MidgarPonrTimelineSchematicProps) {
  const isPsp = editionMode === 'psp-2007';
  const ch5Tag = spoilerSafe ? 'Modeoheim · Stealth' : 'Modeoheim · Angeal';
  const ch8Tag = spoilerSafe ? '7 Wonders #1–6 · Phoenix' : 'Nibelheim · Sephiroth';

  const stages: {
    id: ChapterId;
    title: string;
    sub: string;
    badge: string;
    x: number;
    y: number;
    w: number;
    accent: string;
  }[] = [
    { id: 'ch1', title: isPsp ? 'Ch. 1–2 (PSP)' : 'Prologue & Ch. 1', sub: 'Fort Tamblin (16 Groups)', badge: 'Hero of Wutai War?', x: 18, y: 50, w: 205, accent: 'var(--accent-mako)' },
    { id: 'ch2', title: isPsp ? 'Ch. 3 (PSP)' : 'Ch. 2 · Banora', sub: '3 Fan Clubs · M1-2 / M8-2', badge: '10 Shells · 5 Items', x: 245, y: 50, w: 205, accent: 'var(--accent-mako)' },
    { id: 'ch3', title: isPsp ? 'Ch. 4–5 (PSP)' : 'Ch. 3–4 · Slums', sub: '5 Rescues · Perfume · Lab', badge: '6 Cell Keys · Godlike', x: 472, y: 50, w: 205, accent: 'var(--accent-lifestream)' },
    { id: 'ch5', title: isPsp ? 'Ch. 6–7 (PSP)' : 'Ch. 5–6 · Junon', sub: ch5Tag, badge: '6 Spies · Cissnei (!)', x: 699, y: 50, w: 243, accent: 'var(--accent-buster)' },
    { id: 'ch7', title: isPsp ? 'Ch. 8 · Midgar Cutoff' : 'Ch. 7 · Midgar Cutoff', sub: 'Zack Club · Fan Club Savior · 3 Wagons', badge: 'ALL 16 MIDGAR MISSIONS!', x: 18, y: 176, w: 300, accent: 'var(--accent-shinra)' },
    { id: 'ch8', title: isPsp ? 'Ch. 9–10 (PSP)' : 'Ch. 8–9 · Nibel & Gongaga', sub: ch8Tag, badge: 'Phoenix DMW · QMC+ Shop', x: 342, y: 176, w: 288, accent: 'var(--accent-buster)' },
    { id: 'ch10', title: isPsp ? 'Ch. 11 · Final Door' : 'Ch. 10 · Final Door Save', sub: '300 Missions · 100% DMW · Minerva', badge: isPsp ? 'No Chapter Select' : 'Set Hard for SOLDIER of Legend', x: 654, y: 176, w: 288, accent: 'var(--accent-lifestream)' },
  ];

  return (
    <div className="cc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
            Story Cutoffs
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            {isPsp ? 'Chapter 8 Midgar Cutoff to the Final Save Point' : 'Chapter 7 Midgar Cutoff to the Final Save Point'}
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          No Chapter Select · New Game+ Resets Mission Progress
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
      <svg
        viewBox="0 0 960 282"
        className="h-auto min-w-[680px] w-full"
        role="group"
        aria-label="Story cutoff timeline, from early Midgar to the final save point"
      >
        <defs>
          <marker id="cc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-mako)" />
          </marker>
        </defs>

        <text x="18" y="28" className="svg-title" fontSize="12">
          EARLY CHAPTERS: CHECK EACH AREA’S CUTOFF BEFORE YOU LEAVE
        </text>
        <text x="190" y="160" className="svg-title" fontSize="12">
          {isPsp ? 'ROW 2: CUTOFFS — CH. 8 MIDGAR DEPARTURE → NIBELHEIM / GONGAGA → CH. 11 FINAL SAVE' : 'ROW 2: CUTOFFS — CH. 7 MIDGAR DEPARTURE → NIBELHEIM / GONGAGA → CH. 10 FINAL SAVE'}
        </text>

        {/* Row 1 connectors */}
        <path d="M 223 86 L 241 86" className="svg-mako-stroke" strokeWidth="1.8" markerEnd="url(#cc-arrow)" />
        <path d="M 450 86 L 468 86" className="svg-mako-stroke" strokeWidth="1.8" markerEnd="url(#cc-arrow)" />
        <path d="M 677 86 L 695 86" className="svg-mako-stroke" strokeWidth="1.8" markerEnd="url(#cc-arrow)" />

        {/* Row 1 -> Row 2 wrap connector */}
        <path
          d="M 820 122 L 820 138 L 168 138 L 168 172"
          fill="none"
          className="svg-buster-stroke"
          strokeWidth="1.8"
          strokeDasharray="5 3"
          markerEnd="url(#cc-arrow)"
        />

        {/* Row 2 connectors */}
        <path d="M 318 214 L 338 214" className="svg-mako-stroke" strokeWidth="1.8" markerEnd="url(#cc-arrow)" />
        <path d="M 630 214 L 650 214" className="svg-mako-stroke" strokeWidth="1.8" markerEnd="url(#cc-arrow)" />

        {stages.map((st) => (
          <g
            key={st.id}
            onClick={() => onSelectChapter?.(st.id)}
            onKeyDown={(e) => {
              if (onSelectChapter && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelectChapter(st.id);
              }
            }}
            role={onSelectChapter ? 'button' : undefined}
            tabIndex={onSelectChapter ? 0 : undefined}
            aria-label={onSelectChapter ? `Open walkthrough for ${st.title}` : undefined}
            className={onSelectChapter ? 'svg-interactive-node cursor-pointer' : undefined}
          >
            <rect
              x={st.x}
              y={st.y}
              width={st.w}
              height="74"
              rx="10"
              className="svg-node-bg"
              strokeWidth={st.id === 'ch7' ? '2' : '1.3'}
            />
            <rect x={st.x} y={st.y} width={st.w} height="5" rx="2.5" fill={st.accent} />
            <text x={st.x + 12} y={st.y + 26} className="svg-label" fontSize="12" fontWeight="700">
              {st.title}
            </text>
            <text x={st.x + 12} y={st.y + 45} className="svg-sub" fontSize="10.5">
              {st.sub}
            </text>
            <text
              x={st.x + 12}
              y={st.y + 63}
              fill={st.accent}
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              {st.badge}
            </text>
          </g>
        ))}
      </svg>
      </div>
    </div>
  );
}
