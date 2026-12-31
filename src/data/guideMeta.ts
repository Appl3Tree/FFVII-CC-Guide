import type { ChapterId, EditionMode, NavTabId, SyncStatus } from '../types/guide';

export const GUIDE_SLUG = 'ff7-cc';
export const GUIDE_TITLE = 'Crisis Core –Final Fantasy VII– Reunion';
export const GUIDE_SUBTITLE = 'SOLDIER 1st Class 100% Companion — Reunion HD & PSP 2007';

export const STORAGE_KEY = 'ff7ccGuide.state.v2';
export const THEME_STORAGE_KEY = 'ff7ccGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff7-cc';

export const SYNC_STATUS_LABELS: Record<SyncStatus, string> = {
  'local-only': 'Saved on this device',
  idle: 'Waiting to sync',
  syncing: 'Saving to your cloud account…',
  synced: 'Saved to your cloud account',
  conflict: 'Choose which progress to keep',
  error: 'Could not save to your cloud account',
};

export const CHAPTER_META: {
  id: ChapterId;
  order: number;
  label: string;
  shortLabel: string;
  pspNumber: string;
  location: string;
  ponrFlag?: string;
}[] = [
  { id: 'prologue', order: 0, label: 'Prologue: Embrace Your Dreams', shortLabel: 'Prologue', pspNumber: 'PSP Ch. 1', location: 'Midgar Training Simulation' },
  { id: 'ch1', order: 1, label: "Ch. 1: He Wouldn't Betray Us", shortLabel: 'Ch. 1', pspNumber: 'PSP Ch. 2', location: 'Wutai · Fort Tamblin' },
  { id: 'ch2', order: 2, label: "Ch. 2: We're Not Monsters", shortLabel: 'Ch. 2', pspNumber: 'PSP Ch. 3', location: 'Midgar → Banora Village' },
  { id: 'ch3', order: 3, label: 'Ch. 3: Angels Dream of One Thing', shortLabel: 'Ch. 3', pspNumber: 'PSP Ch. 4', location: 'Shinra HQ · LOVELESS Ave · Mako Reactor 5' },
  { id: 'ch4', order: 4, label: 'Ch. 4: Where Did Everyone Go?', shortLabel: 'Ch. 4', pspNumber: 'PSP Ch. 5', location: 'Sector 5 Slums → Hojo Lab' },
  { id: 'ch5', order: 5, label: 'Ch. 5: Protect Your SOLDIER Honor', shortLabel: 'Ch. 5', pspNumber: 'PSP Ch. 6', location: 'Midgar → Modeoheim' },
  { id: 'ch6', order: 6, label: 'Ch. 6: Did Genesis Really Die?', shortLabel: 'Ch. 6', pspNumber: 'PSP Ch. 7', location: 'Junon Perimeter & Airport' },
  { id: 'ch7', order: 7, label: 'Ch. 7: I May Abandon Shinra', shortLabel: 'Ch. 7', pspNumber: 'PSP Ch. 8', location: 'Last Visit to Midgar', ponrFlag: 'Midgar Point of No Return' },
  { id: 'ch8', order: 8, label: "Ch. 8: I'll Come Visit", shortLabel: 'Ch. 8', pspNumber: 'PSP Ch. 9', location: 'Nibelheim & Mt. Nibel' },
  { id: 'ch9', order: 9, label: "Ch. 9: We'll All Be Heroes", shortLabel: 'Ch. 9', pspNumber: 'PSP Ch. 10', location: 'Shinra Manor → Gongaga' },
  { id: 'ch10', order: 10, label: 'Ch. 10: Thanks to You, Zack', shortLabel: 'Ch. 10', pspNumber: 'PSP Ch. 11', location: 'Banora Underground & Finale', ponrFlag: 'FINAL DOOR SAVE POINT' },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    chapterLabeling: string;
  }
> = {
  'reunion-hd': {
    label: 'Reunion HD (2022)',
    shortLabel: 'Reunion HD',
    platforms: 'PC / Steam · PS5 / PS4 · Switch · Xbox',
    chapterLabeling: 'Prologue + Chapters 1–10',
  },
  'psp-2007': {
    label: 'PSP Original (2007)',
    shortLabel: 'PSP 2007',
    platforms: 'PlayStation Portable (Original / Int’l)',
    chapterLabeling: 'Chapters 1–11 (Prologue = Ch. 1)',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'SOLDIER Hub', shortLabel: 'Hub', description: 'Pick your edition, see your progress, and check what to finish before leaving Midgar' },
  { id: 'walkthrough', label: 'Walkthrough', shortLabel: 'Walkthrough', description: 'Follow the story with boss tips, shops, and missable rewards in order' },
  { id: 'missables', label: 'Missables & Clubs', shortLabel: 'Missables', description: 'Cutoffs, 5 Fan Clubs, 6 Wutai Spies, 7 Wonders, 3 Wagons & Mail' },
  { id: 'missions', label: '300 Missions', shortLabel: 'Missions', description: 'M1–M10 tracker, 16 Midgar missable unlocks & milestone missions' },
  { id: 'dmw-genji', label: 'Battle Reels & Gear', shortLabel: 'Battle Reels', description: 'Find all 18 Digital Mind Wave images, learn how memories work, and get all four Genji pieces' },
  { id: 'fusion-minerva', label: 'Fusion & Boss Prep', shortLabel: 'Fusion', description: 'Materia Fusion recipes, gear and stat tips, and a guide to Minerva' },
  { id: 'codex', label: 'Bestiary & Shops', shortLabel: 'Bestiary', description: 'Boss and rare enemy tips, plus all 16 shops and their prices' },
  { id: 'trophies', label: '51 Trophies', shortLabel: 'Trophies', description: 'All 51 PS4/PS5 Trophies & Steam/Xbox 1,000G Achievements' },
  { id: 'notes', label: 'Notes', shortLabel: 'Notes', description: 'Write notes, save or load a backup file, and manage your cloud account' },
];
