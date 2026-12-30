import type { ChapterId } from '../types/guide';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import {
  FAN_CLUBS,
  FLOWER_WAGON_PARTS,
  MISSABLE_CUTOFFS,
  MISSABLE_MAIL_SENDERS,
  SEVEN_WONDERS,
  WUTAI_SPIES,
} from './missablesData';

export type TrackableCategory =
  | 'walkthrough'
  | 'missable'
  | 'fan-club'
  | 'spy'
  | 'wonder'
  | 'wagon'
  | 'mail'
  | 'mission-cat'
  | 'missable-mission'
  | 'dmw'
  | 'genji'
  | 'trophy';

export interface TrackableItem {
  id: string;
  label: string;
  category: TrackableCategory;
  chapterId?: ChapterId;
  missable?: boolean;
}

const WALKTHROUGH_TRACKABLES: TrackableItem[] = WALKTHROUGH_STOPS.flatMap((stop) => [
  {
    id: stop.id,
    label: stop.chapterLabel + ' — ' + (stop.spoilerTitle ?? stop.title),
    category: 'walkthrough' as const,
    chapterId: stop.chapterId,
    missable: stop.tags.includes('Permanent Missable'),
  },
  ...stop.pickups.map((pickup) => ({
    id: pickup.id,
    label: pickup.name,
    category: 'walkthrough' as const,
    chapterId: stop.chapterId,
    missable: pickup.missable === true,
  })),
]);

const MISSABLE_CUTOFF_TRACKABLES: TrackableItem[] = MISSABLE_CUTOFFS.map((c) => ({
  id: c.id,
  label: c.title,
  category: 'missable',
  chapterId: c.chapterId,
  missable: true,
}));

const FAN_CLUB_CHAPTER: Record<string, ChapterId> = {
  'club-red-leather': 'ch2',
  'club-keepers-of-honor': 'ch2',
  'club-loveless-study-group': 'ch2',
  'club-silver-elite': 'ch5',
  'club-zack': 'ch7',
};

const FAN_CLUB_TRACKABLES: TrackableItem[] = FAN_CLUBS.map((fc) => ({
  id: fc.id,
  label: fc.name + ' (' + fc.subject + ')',
  category: 'fan-club',
  chapterId: FAN_CLUB_CHAPTER[fc.id] ?? 'ch7',
  missable: true,
}));

const SPY_TRACKABLES: TrackableItem[] = WUTAI_SPIES.map((spy) => ({
  id: spy.id,
  label: 'Wutai Spy #' + spy.order + ' (' + spy.missionCode + ')',
  category: 'spy',
  chapterId: 'ch5',
  missable: true,
}));

const WONDER_TRACKABLES: TrackableItem[] = SEVEN_WONDERS.map((w) => ({
  id: w.id,
  label: 'Seven Wonders #' + w.number + ' — ' + w.location,
  category: 'wonder',
  chapterId: w.number === 7 ? 'ch9' : 'ch8',
  missable: true,
}));

const WAGON_CHAPTER: Record<string, ChapterId> = {
  'Ch. 2': 'ch2',
  'Ch. 3': 'ch3',
  'Ch. 5': 'ch5',
  'Ch. 7': 'ch7',
};

const WAGON_TRACKABLES: TrackableItem[] = FLOWER_WAGON_PARTS.map((p) => ({
  id: p.id,
  label: p.partName + ' (' + p.wagonType + ')',
  category: 'wagon',
  chapterId: WAGON_CHAPTER[p.earliestChapter] ?? 'ch7',
  missable: true,
}));

const MAIL_CHAPTER: Record<string, ChapterId> = {
  'mail-red-leather': 'ch2',
  'mail-keepers-of-honor': 'ch2',
  'mail-study-group': 'ch2',
  'mail-reporter': 'ch5',
  'mail-silver-elite': 'ch5',
  'mail-shop-news': 'ch5',
  'mail-zack-fan-club': 'ch7',
  'mail-wonder-hunter': 'ch8',
};

const MAIL_TRACKABLES: TrackableItem[] = MISSABLE_MAIL_SENDERS.map((m) => ({
  id: m.id,
  label: 'Mail Sender: ' + m.sender,
  category: 'mail',
  chapterId: MAIL_CHAPTER[m.id] ?? 'ch7',
  missable: true,
}));

// Lazy-chunk isolated registries (ZERO static imports from missionsData, fusionDmwData, trophiesData, encyclopediaData!)
const MISSION_CATEGORY_TRACKABLES: TrackableItem[] = [
  { id: 'mcat-m1', label: 'M1: Shinra Electric Power Company (30)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m2', label: 'M2: Monster Research Project (30)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m3', label: "M3: Genesis's Forces (30)", category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m4', label: 'M4: To End the War with Wutai (30)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m5', label: "M5: Hojo's Laboratory (24)", category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m6', label: 'M6: Seeking Precious Items (36)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m7', label: 'M7: Seeking Priceless Items (36)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m8', label: 'M8: Zack, the Materia Hunter (36)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m9', label: 'M9: Great Cavern of Wonders (36)', category: 'mission-cat', chapterId: 'ch10' },
  { id: 'mcat-m10', label: 'M10: Mysteries of the World (12)', category: 'mission-cat', chapterId: 'ch10' },
];

const MISSABLE_MISSION_TRACKABLES: TrackableItem[] = [
  { id: 'mmiss-1-2-1', label: 'M1-2-1: Challenge from Security (LOVELESS Ave Captain)', category: 'missable-mission', chapterId: 'ch2', missable: true },
  { id: 'mmiss-8-2-1', label: 'M8-2-1: SPR Mako Stone (Materia Room Researcher)', category: 'missable-mission', chapterId: 'ch2', missable: true },
  { id: 'mmiss-7-1-1', label: 'M7-1-1: Freight Recall (Briefing Room SOLDIER 3rd)', category: 'missable-mission', chapterId: 'ch3', missable: true },
  { id: 'mmiss-2-1-1', label: 'M2-1-1: Beginnings (Sector 8 Fountain 2F Man)', category: 'missable-mission', chapterId: 'ch3', missable: true },
  { id: 'mmiss-2-1-2', label: 'M2-1-2: Approaching the Outskirts (LOVELESS Ave Lady)', category: 'missable-mission', chapterId: 'ch3', missable: true },
  { id: 'mmiss-2-1-3', label: 'M2-1-3: Sightings in Sector 5 (Sector 5 Market Girl)', category: 'missable-mission', chapterId: 'ch4', missable: true },
  { id: 'mmiss-2-1-4', label: 'M2-1-4: Defend the Slums (Sector 5 Street Girl)', category: 'missable-mission', chapterId: 'ch4', missable: true },
  { id: 'mmiss-2-1-5', label: 'M2-1-5: Highway Closed (Shinra Entrance 2F Trooper)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-2-1-6', label: 'M2-1-6: Truth in the Wasteland (Exhibit Room Researcher)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-6-2-1', label: 'M6-2-1: Slum Development Plan 1 (City Planning Exec)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-4-3-1', label: 'M4-3-1: Defeat the Scout Units (Wutai Spy #1)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-4-3-2', label: 'M4-3-2: Obliterate Advance Elements (Wutai Spy #2)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-4-3-3', label: 'M4-3-3: Foes in the Wutai Base (Wutai Spy #3)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-4-3-4', label: 'M4-3-4: Mobile Units (Wutai Spy #4)', category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-4-3-5', label: "M4-3-5: The Enemy's Stronghold (Wutai Spy #5)", category: 'missable-mission', chapterId: 'ch5', missable: true },
  { id: 'mmiss-4-3-6', label: 'M4-3-6: Stop the Assailants (Wutai Spy #6)', category: 'missable-mission', chapterId: 'ch5', missable: true },
];

const DMW_TRACKABLES: TrackableItem[] = [
  { id: 'dmw-sephiroth', label: 'DMW 100%: Sephiroth (Octaslash)', category: 'dmw', chapterId: 'prologue' },
  { id: 'dmw-angeal', label: 'DMW 100%: Angeal (Rush Assault)', category: 'dmw', chapterId: 'prologue' },
  { id: 'dmw-tseng', label: 'DMW 100%: Tseng (Air Strike)', category: 'dmw', chapterId: 'ch2' },
  { id: 'dmw-cissnei', label: 'DMW 100%: Cissnei (Lucky Stars)', category: 'dmw', chapterId: 'ch3' },
  { id: 'dmw-aerith', label: 'DMW 100%: Aerith (Healing Wave)', category: 'dmw', chapterId: 'ch4' },
  { id: 'dmw-cloud', label: 'DMW 100%: Cloud (Meteor Shots)', category: 'dmw', chapterId: 'ch5' },
  { id: 'dmw-genesis', label: 'DMW 100%: Genesis (Apocalypse)', category: 'dmw', chapterId: 'ch5' },
  { id: 'dmw-ifrit', label: 'DMW 100%: Ifrit (Hellfire — M8-1-1)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-bahamut', label: 'DMW 100%: Bahamut (Megaflare — M8-1-4)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-bahamut-fury', label: 'DMW 100%: Bahamut Fury (Exaflare — M8-5-6)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-odin', label: 'DMW 100%: Odin (Zantetsuken — M8-1-6)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-phoenix', label: 'DMW 100%: Phoenix (Rebirth Flame — Ch. 8 Wonder #1)', category: 'dmw', chapterId: 'ch8', missable: true },
  { id: 'dmw-chocobo', label: 'DMW 100%: Chocobo (Chocobo Stomp — M8-4-1)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-cactuar', label: 'DMW 100%: Cactuar (1,000 Needles — M10-1-3)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-tonberry', label: 'DMW 100%: Tonberry (Murderous Thrust — M10-2-3)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-cait-sith', label: 'DMW 100%: Cait Sith (Courage Boost! — M8-4-3)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-moogle', label: 'DMW 100%: Moogle (Moogle Power — M8-4-4)', category: 'dmw', chapterId: 'ch10' },
  { id: 'dmw-magic-pot', label: 'DMW 100%: Magic Pot (Item Mugger — M10-2-3)', category: 'dmw', chapterId: 'ch10' },
];

const GENJI_TRACKABLES: TrackableItem[] = [
  { id: 'genji-helm', label: 'Genji Helm (1,000,000 Gil — Network Shop Shade)', category: 'genji', chapterId: 'ch10' },
  { id: 'genji-armor', label: 'Genji Armor (100% All 18 DMW Images)', category: 'genji', chapterId: 'ch10', missable: true },
  { id: 'genji-shield', label: 'Genji Shield (M7-6-6 Magic Pot Sequence)', category: 'genji', chapterId: 'ch10' },
  { id: 'genji-glove', label: 'Genji Glove (M9-6-4 Chest)', category: 'genji', chapterId: 'ch10' },
  { id: 'genji-heike-soul', label: 'Heike Soul (100% All 300 Missions)', category: 'genji', chapterId: 'ch10', missable: true },
];

const TROPHY_TRACKABLES: TrackableItem[] = [
  { id: 'trophy-01-my-living-legacy', label: '#1 My Living Legacy (Platinum)', category: 'trophy' },
  { id: 'trophy-02-embrace-your-dreams', label: '#2 Embrace Your Dreams', category: 'trophy', chapterId: 'prologue' },
  { id: 'trophy-03-he-wouldnt-betray-us', label: "#3 He Wouldn't Betray Us", category: 'trophy', chapterId: 'ch1' },
  { id: 'trophy-04-were-not-monsters', label: "#4 We're Not Monsters", category: 'trophy', chapterId: 'ch2' },
  { id: 'trophy-05-angels-dream-of-one-thing', label: '#5 Angels Dream of One Thing', category: 'trophy', chapterId: 'ch3' },
  { id: 'trophy-06-where-did-everyone-go', label: '#6 Where Did Everyone Go?', category: 'trophy', chapterId: 'ch4' },
  { id: 'trophy-07-protect-your-soldier-honor', label: '#7 Protect Your SOLDIER Honor', category: 'trophy', chapterId: 'ch5' },
  { id: 'trophy-08-did-genesis-really-die', label: '#8 Did Genesis Really Die?', category: 'trophy', chapterId: 'ch6' },
  { id: 'trophy-09-i-may-abandon-shinra', label: '#9 I May Abandon Shinra', category: 'trophy', chapterId: 'ch7' },
  { id: 'trophy-10-ill-come-visit', label: "#10 I'll Come Visit", category: 'trophy', chapterId: 'ch8' },
  { id: 'trophy-11-well-all-be-heroes', label: "#11 We'll All Be Heroes", category: 'trophy', chapterId: 'ch9' },
  { id: 'trophy-12-thanks-to-you-zack', label: '#12 Thanks to You, Zack', category: 'trophy', chapterId: 'ch10' },
  { id: 'trophy-13-come-and-get-it', label: '#13 Come and Get It', category: 'trophy', chapterId: 'prologue' },
  { id: 'trophy-14-prove-your-honor-to-me', label: '#14 Prove Your Honor to Me', category: 'trophy', chapterId: 'prologue' },
  { id: 'trophy-15-got-materia-fusion-down', label: '#15 Got Materia Fusion Down', category: 'trophy', chapterId: 'ch3' },
  { id: 'trophy-16-overpowered', label: '#16 Overpowered', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-17-limit-break-collector', label: '#17 Limit Break Collector', category: 'trophy', chapterId: 'ch8', missable: true },
  { id: 'trophy-18-dmw-master', label: '#18 DMW Master', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-19-missions-25', label: '#19 Missions Completed: 25%', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-20-missions-50', label: '#20 Missions Completed: 50%', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-21-missions-75', label: '#21 Missions Completed: 75%', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-22-mission-completionist', label: '#22 Mission Completionist', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-23-shop-completionist', label: '#23 Shop Completionist', category: 'trophy', chapterId: 'ch9', missable: true },
  { id: 'trophy-24-mail-completionist', label: '#24 Mail Completionist', category: 'trophy', chapterId: 'ch9', missable: true },
  { id: 'trophy-25-genji-equipment', label: '#25 Genji Equipment', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-26-hero-of-the-wutai-war', label: '#26 Hero of the Wutai War?', category: 'trophy', chapterId: 'ch1', missable: true },
  { id: 'trophy-27-fan-club-aficionado', label: '#27 Fan Club Aficionado', category: 'trophy', chapterId: 'ch7', missable: true },
  { id: 'trophy-28-master-mako-stone-miner', label: '#28 Master Mako Stone Miner', category: 'trophy', chapterId: 'ch7', missable: true },
  { id: 'trophy-29-banora-treasures', label: '#29 Banora Treasures', category: 'trophy', chapterId: 'ch2', missable: true },
  { id: 'trophy-30-everyones-hero', label: "#30 Everyone's Hero", category: 'trophy', chapterId: 'ch3', missable: true },
  { id: 'trophy-31-first-rate-soldier', label: '#31 First-Rate SOLDIER', category: 'trophy', chapterId: 'ch3', missable: true },
  { id: 'trophy-32-precise-restoration', label: '#32 Precise Restoration', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-33-of-significant-worth', label: '#33 Of Significant Worth', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-34-cell-raider', label: '#34 Cell Raider', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-35-wutais-nemesis', label: "#35 Wutai's Nemesis", category: 'trophy', chapterId: 'ch5', missable: true },
  { id: 'trophy-36-fan-club-savior', label: '#36 Fan Club Savior', category: 'trophy', chapterId: 'ch7', missable: true },
  { id: 'trophy-37-midgar-full-of-flowers', label: '#37 Midgar Full of Flowers', category: 'trophy', chapterId: 'ch7', missable: true },
  { id: 'trophy-38-seven-wonders-expert', label: '#38 Seven Wonders Expert', category: 'trophy', chapterId: 'ch9', missable: true },
  { id: 'trophy-39-cage-opener', label: '#39 Cage Opener', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-40-slicin-soldier', label: "#40 Slicin' SOLDIER", category: 'trophy', chapterId: 'ch2', missable: true },
  { id: 'trophy-41-master-blender', label: '#41 Master Blender', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-42-bingo', label: '#42 Bingo!', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-43-godlike', label: '#43 Godlike', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-44-shinras-squats-champion', label: "#44 Shinra's Squats Champion", category: 'trophy', chapterId: 'ch5', missable: true },
  { id: 'trophy-45-master-infiltrator', label: '#45 Master Infiltrator', category: 'trophy', chapterId: 'ch5', missable: true },
  { id: 'trophy-46-immovable-object', label: '#46 Immovable Object', category: 'trophy', chapterId: 'ch6', missable: true },
  { id: 'trophy-47-zack-the-sniper', label: '#47 Zack the Sniper', category: 'trophy', chapterId: 'ch9', missable: true },
  { id: 'trophy-48-waterfall-chaser', label: '#48 Waterfall Chaser', category: 'trophy', chapterId: 'ch9', missable: true },
  { id: 'trophy-49-good-match-for-aerith', label: '#49 Good Match For Aerith', category: 'trophy', chapterId: 'ch4', missable: true },
  { id: 'trophy-50-divine-rule-broken', label: '#50 Divine Rule Broken', category: 'trophy', chapterId: 'ch10', missable: true },
  { id: 'trophy-51-soldier-of-legend', label: '#51 SOLDIER of Legend', category: 'trophy', chapterId: 'ch10' },
];

export const TRACKABLE_ITEMS: TrackableItem[] = [
  ...WALKTHROUGH_TRACKABLES,
  ...MISSABLE_CUTOFF_TRACKABLES,
  ...FAN_CLUB_TRACKABLES,
  ...SPY_TRACKABLES,
  ...WONDER_TRACKABLES,
  ...WAGON_TRACKABLES,
  ...MAIL_TRACKABLES,
  ...MISSION_CATEGORY_TRACKABLES,
  ...MISSABLE_MISSION_TRACKABLES,
  ...DMW_TRACKABLES,
  ...GENJI_TRACKABLES,
  ...TROPHY_TRACKABLES,
];

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: string[] = TRACKABLE_ITEMS.map((item) => item.id);
