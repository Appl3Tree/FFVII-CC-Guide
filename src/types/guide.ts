export type EditionMode = 'reunion-hd' | 'psp-2007';
export type GuideMode = 'completionist' | 'story';
export type ThemeMode = 'dark' | 'light';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'missables'
  | 'missions'
  | 'dmw-genji'
  | 'fusion-minerva'
  | 'codex'
  | 'trophies'
  | 'notes';

export type ChapterId =
  | 'prologue'
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ch5'
  | 'ch6'
  | 'ch7'
  | 'ch8'
  | 'ch9'
  | 'ch10';

export type ContentTag =
  | 'Base Story'
  | 'Permanent Missable'
  | 'Midgar Cutoff (Ch. 7)'
  | 'Missions / Postgame'
  | 'Hard Mode'
  | 'Reunion HD';

export interface RichTextSegment {
  text: string;
  spoiler?: boolean;
  alias?: string;
}

export interface WalkthroughPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  editionNote?: string;
  category:
    | 'trophy-minigame'
    | 'fan-club'
    | 'mission-unlock'
    | 'shop-unlock'
    | 'dmw'
    | 'wagon-part'
    | 'wonder'
    | 'mail'
    | 'chest';
}

export interface InlineBossGuide {
  name: string;
  spoilerAlias?: string;
  hpNote?: string;
  pspHpNote?: string;
  weaknesses: string;
  abilityGaugeTip?: string;
  strategy: string[];
  rewards: string;
  editionNote?: string;
}

export interface InlineShopEntry {
  shopName: string;
  unlockNote: string;
  missable?: boolean;
  items: { name: string; price: string; note?: string }[];
}

export interface WalkthroughStop {
  id: string;
  order: number;
  chapterId: ChapterId;
  chapterLabel: string;
  title: string;
  spoilerTitle?: string;
  area: string;
  cutoffWarning?: string;
  editionDelta?: {
    reunionHd: string;
    psp2007: string;
  };
  tags: ContentTag[];
  summary: string;
  steps: (string | { reunionHd: string; psp2007?: string })[];
  pickups: WalkthroughPickup[];
  inlineEnemies: string[];
  inlineShops?: InlineShopEntry[];
  boss?: InlineBossGuide;
  storyModeEssential?: boolean;
}

export interface MissableCutoff {
  id: string;
  title: string;
  chapterId: ChapterId;
  chapterLabel: string;
  severity: 'critical' | 'high' | 'medium';
  cutoffPoint: string;
  consequence: string;
  howToSecure: string[];
}

export interface FanClubEntry {
  id: string;
  name: string;
  subject: string;
  joinWindow: string;
  location: string;
  requirement: string;
  saviorStep?: string;
}

export interface WutaiSpyEntry {
  id: string;
  order: number;
  missionCode: string;
  location: string;
  disguise: string;
}

export interface SevenWonderEntry {
  id: string;
  number: number;
  chapterLabel: string;
  location: string;
  puzzleAndSolution: string;
  reward: string;
}

export interface FlowerWagonPartEntry {
  id: string;
  wagonType: 'Basic (Story)' | 'Cute (Optional)' | 'Cool (Optional)';
  partName: string;
  earliestChapter: string;
  acquisition: string;
}

export interface MissableMailEntry {
  id: string;
  sender: string;
  window: string;
  howToUnlock: string;
}

export interface MissionCategoryEntry {
  id: string;
  code: string;
  name: string;
  subcategories: string;
  count: number;
  highlights: string;
}

export interface MissableMissionUnlock {
  id: string;
  missionCode: string;
  name: string;
  npcAndLocation: string;
  firstAvailable: string;
  cutoff: string;
  rewardNote: string;
}

export interface MilestoneMissionEntry {
  id: string;
  missionCode: string;
  name: string;
  unlockRequirement: string;
  keyReward: string;
  tip: string;
}

export interface IndividualMissionEntry {
  id: string;
  code: string;
  category: string;
  subcategory: string;
  title: string;
  pspTitle?: string;
  stars: number;
  unlock: string;
  target: string;
  chestCount: number;
  chests: string[];
  reward: string;
  missable?: boolean;
  reunionNote?: string;
}

export interface DmwImageEntry {
  id: string;
  name: string;
  category: 'Character' | 'Summon' | 'Chocobo Mode';
  limitBreak: string;
  unlockMethod: string;
  hundredPercentRule: string;
  missable?: boolean;
}

export interface GenjiPieceEntry {
  id: string;
  name: string;
  effects: string;
  acquisition: string;
  proTip: string;
}

export interface FusionRecipeEntry {
  id: string;
  targetMateria: string;
  recipe: string;
  altSource: string;
  role: string;
}

export interface StatTransferItem {
  id: string;
  stat: string;
  fusionItem: string;
  bestFarm: string;
  shortcutMateria: string;
}

export type BestiaryCategory =
  | 'Story Boss'
  | 'Rare Mission Enemy'
  | 'Superboss'
  | 'Shinra & Wutai'
  | 'Genesis Forces'
  | 'Machines'
  | 'Monsters & Wildlife'
  | 'Mission Boss & Variants';

export interface BestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: BestiaryCategory;
  location: string;
  hpNormal: string;
  hpHard?: string;
  weaknesses: string;
  stealAndDrop: string;
  tactics: string;
  editionNote?: string;
}

export interface ShopCatalogEntry {
  id: string;
  number: number;
  name: string;
  pspAltName?: string;
  unlockCondition: string;
  missable: boolean;
  keyStock: { name: string; price: string; note?: string }[];
}

export interface TrophyEntry {
  id: string;
  number: number;
  name: string;
  description: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  gamerscore: number;
  secret: boolean;
  missable: boolean;
  cutoff: string;
  tip: string;
}

export interface GuidePreferences {
  theme: ThemeMode;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  guideMode: GuideMode;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeChapterFilter: ChapterId | 'all';
  showOnlyMissables: boolean;
}

export type SyncStatus = 'local-only' | 'idle' | 'syncing' | 'synced' | 'conflict' | 'error';

export interface SyncConflict {
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}
