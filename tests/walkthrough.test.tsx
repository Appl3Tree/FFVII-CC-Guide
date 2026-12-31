import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WalkthroughView } from '../src/components/views/WalkthroughView';
import type { ChapterId, EditionMode } from '../src/types/guide';

function renderChapter(chapter: ChapterId, edition: EditionMode) {
  return renderToStaticMarkup(
    <WalkthroughView
      checked={{}}
      onToggle={() => {}}
      editionMode={edition}
      guideMode="completionist"
      spoilerSafe
      activeChapterFilter={chapter}
      showOnlyMissables={false}
      onSetChapterFilter={() => {}}
      onSetShowOnlyMissables={() => {}}
      onVisitStop={() => {}}
    />,
  );
}

describe('first-time walkthrough', () => {
  it.each(['reunion-hd', 'psp-2007'] as const)('introduces each shared system when available (%s)', (edition) => {
    const prologue = renderChapter('prologue', edition);
    expect(prologue).toContain('Digital Mind Wave (DMW)');
    expect(prologue).not.toMatch(/Ability Gauge|\bmissions?\b|Materia Fusion/i);

    const wutai = renderChapter('ch1', edition);
    expect(wutai).toContain('M1-1-1');
    expect(wutai).not.toContain('Materia Fusion');
    expect(renderChapter('ch2', edition)).not.toContain('Materia Fusion');
    expect(renderChapter('ch3', edition)).toContain('Open Materia Fusion in the main menu');
  });

  it('only teaches Battle Stance and Proficiency after the beach fight in Reunion', () => {
    expect(renderChapter('ch5', 'reunion-hd')).not.toMatch(/Battle Stance|Proficiency/);
    const junon = renderChapter('ch6', 'reunion-hd');
    expect(junon).toMatch(/Costa del Sol beach ambush[\s\S]*Buster Sword Battle Stance and Proficiency/);
    expect(junon).toContain('10 AP');

    const pspJunon = renderChapter('ch6', 'psp-2007');
    expect(pspJunon).not.toMatch(/Battle Stance|Proficiency|Ability Gauge/);
    expect(pspJunon).toContain('26,860 HP');
  });
});
