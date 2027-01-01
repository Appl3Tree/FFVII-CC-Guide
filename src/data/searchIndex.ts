import type { NavTabId } from '../types/guide';
import { resolveSpoilerString } from '../lib/spoilerText';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import {
  FAN_CLUBS,
  FLOWER_WAGON_PARTS,
  MISSABLE_CUTOFFS,
  MISSABLE_MAIL_SENDERS,
  SEVEN_WONDERS,
  WUTAI_SPIES,
} from './missablesData';
import { TRACKABLE_ITEMS } from './trackables';

export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  tab: NavTabId;
  targetId?: string;
  keywords: string;
  badge: string;
  spoilerSafeTitle?: string;
  spoilerSafeSubtitle?: string;
  _titleLower: string;
  _subtitleLower: string;
  _keywordsLower: string;
  _safeTitleLower: string;
  _safeSubtitleLower: string;
  _safeKeywordsLower: string;
}

function makeDoc(input: {
  id: string;
  title: string;
  subtitle: string;
  tab: NavTabId;
  targetId?: string;
  keywords: string;
  badge: string;
  explicitSafeTitle?: string;
  explicitSafeSubtitle?: string;
}): SearchDoc {
  const title = resolveSpoilerString(input.title, false);
  const subtitle = resolveSpoilerString(input.subtitle, false);
  const spoilerSafeTitle = input.explicitSafeTitle
    ? resolveSpoilerString(input.explicitSafeTitle, true)
    : resolveSpoilerString(input.title, true);
  const spoilerSafeSubtitle = input.explicitSafeSubtitle
    ? resolveSpoilerString(input.explicitSafeSubtitle, true)
    : resolveSpoilerString(input.subtitle, true);
  const cleanKeywords = resolveSpoilerString(input.keywords, false);
  const safeKeywords = resolveSpoilerString(input.keywords, true);
  const combinedKeywords =
    safeKeywords !== cleanKeywords ? cleanKeywords + ' ' + safeKeywords : cleanKeywords;

  return {
    id: input.id,
    title,
    subtitle,
    tab: input.tab,
    targetId: input.targetId,
    keywords: combinedKeywords,
    badge: input.badge,
    spoilerSafeTitle: spoilerSafeTitle !== title ? spoilerSafeTitle : undefined,
    spoilerSafeSubtitle: spoilerSafeSubtitle !== subtitle ? spoilerSafeSubtitle : undefined,
    _titleLower: title.toLowerCase(),
    _subtitleLower: subtitle.toLowerCase(),
    _keywordsLower: combinedKeywords.toLowerCase(),
    _safeTitleLower: spoilerSafeTitle.toLowerCase(),
    _safeSubtitleLower: spoilerSafeSubtitle.toLowerCase(),
    _safeKeywordsLower: safeKeywords.toLowerCase(),
  };
}

const LAZY_TRACKABLE_TAB_MAP: Partial<
  Record<
    (typeof TRACKABLE_ITEMS)[number]['category'],
    { tab: NavTabId; badge: string }
  >
> = {
  'mission-cat': { tab: 'missions', badge: 'Missions' },
  'missable-mission': { tab: 'missions', badge: 'Missable Mission' },
  dmw: { tab: 'dmw-genji', badge: 'DMW' },
  genji: { tab: 'dmw-genji', badge: 'Genji' },
  trophy: { tab: 'trophies', badge: 'Trophy' },
};

export const CORE_SEARCH_DOCS: SearchDoc[] = [
  ...WALKTHROUGH_STOPS.flatMap((stop) => {
    const bossSpoilerAlias = stop.boss?.spoilerAlias;
    const bossNameLower = stop.boss?.name.toLowerCase();
    const stopDoc = makeDoc({
      id: 'wt:' + stop.id,
      title: stop.title,
      explicitSafeTitle: stop.spoilerTitle,
      subtitle: stop.chapterLabel + ' · ' + stop.area,
      tab: 'walkthrough',
      targetId: stop.id,
      keywords: [
        stop.chapterLabel,
        stop.area,
        stop.summary,
        ...stop.tags,
        ...stop.inlineEnemies.map((enemy) => {
          if (
            bossSpoilerAlias &&
            (enemy.toLowerCase() === bossNameLower || enemy.startsWith('Genesis ('))
          ) {
            return `[[SPOILER:${bossSpoilerAlias}|${enemy}]]`;
          }
          return enemy;
        }),
        ...(stop.boss
          ? [
              bossSpoilerAlias
                ? `[[SPOILER:${bossSpoilerAlias}|${stop.boss.name}]]`
                : stop.boss.name,
            ]
          : []),
      ].join(' '),
      badge: 'Walkthrough',
    });

    const pickupDocs = stop.pickups.map((p) =>
      makeDoc({
        id: 'pk:' + p.id,
        title: p.name,
        subtitle: stop.chapterLabel + ' · ' + p.location,
        tab: 'walkthrough',
        targetId: p.id,
        keywords:
          (stop.spoilerTitle ? `[[SPOILER:${stop.spoilerTitle}|${stop.title}]]` : stop.title) +
          ' ' +
          p.location +
          ' ' +
          p.category +
          ' ' +
          (p.missable ? 'missable' : ''),
        badge: p.missable ? 'Missable Pickup' : 'Pickup',
      }),
    );

    return [stopDoc, ...pickupDocs];
  }),

  ...MISSABLE_CUTOFFS.map((c) =>
    makeDoc({
      id: 'cut:' + c.id,
      title: c.title,
      subtitle: c.chapterLabel + ' · ' + c.cutoffPoint,
      tab: 'missables',
      targetId: c.id,
      keywords: c.consequence + ' ' + c.howToSecure.join(' ') + ' missable cutoff ponr',
      badge: 'Cutoff',
    }),
  ),

  ...FAN_CLUBS.map((fc) =>
    makeDoc({
      id: 'club:' + fc.id,
      title: fc.name,
      subtitle: fc.subject + ' · ' + fc.joinWindow,
      tab: 'missables',
      targetId: fc.id,
      keywords: fc.location + ' ' + fc.requirement + ' ' + (fc.saviorStep ?? '') + ' fan club savior aficionado',
      badge: 'Fan Club',
    }),
  ),

  ...WUTAI_SPIES.map((spy) =>
    makeDoc({
      id: 'spy:' + spy.id,
      title: 'Wutai Spy #' + spy.order + ' (' + spy.missionCode + ')',
      subtitle: spy.location,
      tab: 'missables',
      targetId: spy.id,
      keywords: spy.disguise + ' wutai spy nemesis walnut wood',
      badge: 'Wutai Spy',
    }),
  ),

  ...SEVEN_WONDERS.map((w) =>
    makeDoc({
      id: 'wonder:' + w.id,
      title: 'Seven Wonders #' + w.number + ' — ' + w.location,
      subtitle: w.chapterLabel + ' · Reward: ' + w.reward,
      tab: 'missables',
      targetId: w.id,
      keywords: w.puzzleAndSolution + ' ' + w.reward + ' seven wonders nibelheim',
      badge: 'Wonder',
    }),
  ),

  ...FLOWER_WAGON_PARTS.map((p) =>
    makeDoc({
      id: 'wagon:' + p.id,
      title: p.partName,
      subtitle: p.wagonType + ' · ' + p.earliestChapter,
      tab: 'missables',
      targetId: p.id,
      keywords: p.acquisition + ' flower wagon aerith midgar full of flowers',
      badge: 'Wagon Part',
    }),
  ),

  ...MISSABLE_MAIL_SENDERS.map((m) =>
    makeDoc({
      id: 'mail:' + m.id,
      title: 'Mail: ' + m.sender,
      subtitle: m.window,
      tab: 'missables',
      targetId: m.id,
      keywords: m.howToUnlock + ' mail completionist sender',
      badge: 'Mail',
    }),
  ),

  // Lightweight stubs for lazy datasets so instant search works before lazy chunks load;
  // mergeSearchDocs replaces them seamlessly with richer extended docs once loaded.
  ...TRACKABLE_ITEMS.flatMap((item) => {
    const meta = LAZY_TRACKABLE_TAB_MAP[item.category];
    if (!meta) return [];
    return [
      makeDoc({
        id: 'stub:' + item.id,
        title: item.label,
        subtitle: meta.badge + (item.missable ? ' · Missable' : ''),
        tab: meta.tab,
        targetId: item.id,
        keywords: item.label + ' ' + item.category + (item.missable ? ' missable' : ''),
        badge: meta.badge,
      }),
    ];
  }),
];

let cachedExtendedPromise: Promise<SearchDoc[]> | null = null;

export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (!cachedExtendedPromise) {
    cachedExtendedPromise = (async () => {
      const [missionsMod, missionsCatalogMod, fusionMod, trophiesMod, codexMod, bestiaryCatalogMod] =
        await Promise.all([
          import('./missionsData'),
          import('./missionsCatalog'),
          import('./fusionDmwData'),
          import('./trophiesData'),
          import('./encyclopediaData'),
          import('./bestiaryCatalog'),
        ]);

      const docs: SearchDoc[] = [
    ...missionsMod.MISSION_CATEGORIES.map((cat) =>
      makeDoc({
        id: 'mcat:' + cat.id,
        title: cat.code + ': ' + cat.name,
        subtitle: cat.count + ' Missions · ' + cat.subcategories,
        tab: 'missions',
        targetId: cat.id,
        keywords: cat.highlights + ' 300 missions heike soul',
        badge: 'Missions',
      }),
    ),

    ...missionsMod.MISSABLE_MISSION_UNLOCKS.map((m) =>
      makeDoc({
        id: 'mmiss:' + m.id,
        title: m.missionCode + ': ' + m.name,
        subtitle: m.firstAvailable + ' · ' + m.npcAndLocation,
        tab: 'missions',
        targetId: m.id,
        keywords: m.cutoff + ' ' + m.rewardNote + ' missable mission midgar ponr',
        badge: 'Missable Mission',
      }),
    ),

    ...missionsMod.MILESTONE_MISSIONS.map((m) =>
      makeDoc({
        id: 'mile:' + m.id,
        title: m.missionCode + ': ' + m.name,
        subtitle: m.keyReward,
        tab: 'missions',
        targetId: m.id,
        keywords: m.unlockRequirement + ' ' + m.tip + ' milestone mission',
        badge: 'Milestone',
      }),
    ),

    ...missionsCatalogMod.ALL_300_MISSIONS.map((m) =>
      makeDoc({
        id: 'm300:' + m.id,
        title: m.code + ': ' + m.title,
        subtitle: `${m.stars}★ · Reward: ${m.reward} · ${m.chestCount} chest${m.chestCount === 1 ? '' : 's'}`,
        tab: 'missions',
        targetId: m.id,
        keywords: [
          m.code,
          m.category,
          m.subcategory,
          m.pspTitle ?? '',
          m.unlock,
          m.target,
          m.chests.join(' '),
          m.reward,
          m.reunionNote ?? '',
          m.missable ? 'missable' : '',
        ].join(' '),
        badge: `${m.stars}★ Mission`,
      }),
    ),

    ...fusionMod.DMW_IMAGES.map((d) =>
      makeDoc({
        id: 'dmw:' + d.id,
        title: d.name + ' (' + d.limitBreak + ')',
        subtitle: d.category + ' DMW · ' + d.unlockMethod,
        tab: 'dmw-genji',
        targetId: d.id,
        keywords: d.hundredPercentRule + ' dmw limit break collector master' + (d.missable ? ' missable' : ''),
        badge: 'DMW',
      }),
    ),

    ...fusionMod.GENJI_PIECES.map((g) =>
      makeDoc({
        id: 'genji:' + g.id,
        title: g.name,
        subtitle: g.effects,
        tab: 'dmw-genji',
        targetId: g.id,
        keywords: g.acquisition + ' ' + g.proTip + ' genji equipment heike soul',
        badge: 'Genji',
      }),
    ),

    ...fusionMod.BUSTER_SWORD_MILESTONES.map((b, idx) =>
      makeDoc({
        id: 'buster:' + idx,
        title: 'Buster Sword Proficiency — ' + b.threshold,
        subtitle: b.unlock,
        tab: 'dmw-genji',
        targetId: 'buster-sword-' + idx,
        keywords: b.note + ' buster sword stance proficiency damage limit break barrier piercing barrier break',
        badge: 'Buster Sword',
      }),
    ),

    ...fusionMod.FUSION_RECIPES.map((r) =>
      makeDoc({
        id: 'fus:' + r.id,
        title: 'Fuse: ' + r.targetMateria,
        subtitle: r.recipe,
        tab: 'fusion-minerva',
        targetId: r.id,
        keywords: r.altSource + ' ' + r.role + ' materia fusion recipe',
        badge: 'Fusion',
      }),
    ),

    ...fusionMod.STAT_TRANSFER_ITEMS.map((s) =>
      makeDoc({
        id: 'stat:' + s.id,
        title: 'Stat Maxing: ' + s.stat,
        subtitle: s.fusionItem,
        tab: 'fusion-minerva',
        targetId: s.id,
        keywords: s.bestFarm + ' ' + s.shortcutMateria + ' stat transfer 255 999',
        badge: 'Stat Fusion',
      }),
    ),

    makeDoc({
      id: 'minerva:guide',
      title: 'Minerva Superboss Guide (' + fusionMod.MINERVA_GUIDE.missionCode + ')',
      subtitle: 'Normal ' + fusionMod.MINERVA_GUIDE.hpNormal + ' HP · Reunion Hard ' + fusionMod.MINERVA_GUIDE.hpHardReunion + ' HP',
      tab: 'fusion-minerva',
      targetId: 'minerva-guide',
      keywords:
        fusionMod.MINERVA_GUIDE.stealNote +
        ' ' +
        fusionMod.MINERVA_GUIDE.reward +
        ' ' +
        fusionMod.MINERVA_GUIDE.hardModeTrophyNote +
        ' minerva divine slayer judgement arrow ultima phoenix down gil toss costly punch',
      badge: 'Superboss',
    }),

    ...trophiesMod.TROPHIES.map((t) =>
      makeDoc({
        id: 'trophy:' + t.id,
        title: '#' + t.number + ' ' + t.name,
        subtitle: t.grade + ' (' + t.gamerscore + 'G) · ' + t.description,
        tab: 'trophies',
        targetId: t.id,
        keywords: t.cutoff + ' ' + t.tip + ' trophy achievement' + (t.missable ? ' missable' : ''),
        badge: t.grade,
      }),
    ),

    ...[...codexMod.BESTIARY_ENTRIES, ...bestiaryCatalogMod.EXTENDED_BESTIARY_ENTRIES].map((b) =>
      makeDoc({
        id: 'bestiary:' + b.id,
        title: b.name,
        explicitSafeTitle: b.spoilerAlias ? b.spoilerAlias + ' (' + b.category + ')' : undefined,
        subtitle: b.category + ' · HP ' + b.hpNormal + ' · ' + b.location,
        tab: 'codex',
        targetId: b.id,
        keywords:
          (b.spoilerAlias ? `[[SPOILER:${b.spoilerAlias}|${b.name}]] ` : '') +
          b.location +
          ' ' +
          b.weaknesses +
          ' ' +
          b.stealAndDrop +
          ' ' +
          b.tactics +
          ' ' +
          (b.editionNote ?? '') +
          ' bestiary enemy boss',
        badge: b.category,
      }),
    ),

    ...codexMod.SHOPS_CATALOG.map((s) =>
      makeDoc({
        id: 'shop:' + s.id,
        title: 'Shop #' + s.number + ': ' + s.name,
        subtitle: s.unlockCondition,
        tab: 'codex',
        targetId: s.id,
        keywords:
          (s.pspAltName ?? '') +
          ' ' +
          s.keyStock.map((i) => i.name + ' ' + i.price + ' ' + (i.note ?? '')).join(' ') +
          ' shop completionist' +
          (s.missable ? ' missable' : ''),
        badge: s.missable ? 'Missable Shop' : 'Shop',
      }),
    ),
  ];

      return docs;
    })();
  }
  return cachedExtendedPromise;
}

export function mergeSearchDocs(core: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  const map = new Map<string, SearchDoc>();
  for (const doc of core) {
    const key = doc.tab + ':' + (doc.targetId ?? doc.id);
    map.set(key, doc);
  }
  for (const doc of extended) {
    const key = doc.tab + ':' + (doc.targetId ?? doc.id);
    map.set(key, doc);
  }
  return Array.from(map.values());
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  limit = 20,
  spoilerSafe = false,
): SearchDoc[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { doc: SearchDoc; score: number }[] = [];

  for (const doc of docs) {
    const titleLower = spoilerSafe ? doc._safeTitleLower : doc._titleLower;
    const subtitleLower = spoilerSafe ? doc._safeSubtitleLower : doc._subtitleLower;
    const keywordsLower = spoilerSafe ? doc._safeKeywordsLower : doc._keywordsLower;

    let score = 0;
    let matchedAll = true;

    for (const token of tokens) {
      let tokenScore = 0;
      if (titleLower === token) tokenScore = 120;
      else if (titleLower.startsWith(token)) tokenScore = 80;
      else if (titleLower.includes(token)) tokenScore = 50;
      else if (subtitleLower.includes(token)) tokenScore = 25;
      else if (keywordsLower.includes(token)) tokenScore = 10;

      if (tokenScore === 0) {
        matchedAll = false;
        break;
      }
      score += tokenScore;
    }

    if (matchedAll) {
      if (titleLower.includes(normalized)) score += 60;
      scored.push({ doc, score });
    }
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      (spoilerSafe
        ? a.doc._safeTitleLower.localeCompare(b.doc._safeTitleLower)
        : a.doc.title.localeCompare(b.doc.title)),
  );
  return scored.slice(0, limit).map((entry) => entry.doc);
}
