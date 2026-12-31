import type { ChapterId, EditionMode, NavTabId } from '../types/guide';

export const GUIDE_SLUG = 'ff7-cc';
export const GUIDE_TITLE = 'Crisis Core –Final Fantasy VII– Reunion';
export const GUIDE_SUBTITLE = 'SOLDIER 1st Class 100% Companion — Reunion HD & PSP 2007';

export const STORAGE_KEY = 'ff7ccGuide.state.v2';
export const THEME_STORAGE_KEY = 'ff7ccGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff7-cc';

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
  { id: 'ch7', order: 7, label: 'Ch. 7: I May Abandon Shinra', shortLabel: 'Ch. 7 (PONR)', pspNumber: 'PSP Ch. 8', location: 'Midgar — FINAL PONR!', ponrFlag: 'MIDGAR POINT OF NO RETURN' },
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
    busterSword: string;
    minervaHardHp: string;
    combatSummary: string;
  }
> = {
  'reunion-hd': {
    label: 'Reunion HD (2022)',
    shortLabel: 'Reunion HD',
    platforms: 'PC / Steam · PS5 / PS4 · Switch · Xbox',
    chapterLabeling: 'Prologue + Chapters 1–10',
    busterSword: 'Battle Stance & Proficiency (0%→95%): Break Damage Limit & Barrier Pierce',
    minervaHardHp: '10M Normal / 77,777,777 Hard (Steal reset on abort)',
    combatSummary: 'Stored Limit Breaks, skippable DMW, Boss Ability Power Gauge interrupt',
  },
  'psp-2007': {
    label: 'PSP Original (2007)',
    shortLabel: 'PSP 2007',
    platforms: 'PlayStation Portable (Original / Int’l)',
    chapterLabeling: 'Chapters 1–11 (Prologue = Ch. 1)',
    busterSword: 'Standard melee only (no Battle Stance or Proficiency)',
    minervaHardHp: '10M Normal / 20,000,000 Hard (Abort keeps 99× Phoenix Down)',
    combatSummary: 'Fullscreen unskippable DMW, auto-firing Limits, uninterruptible boss ultimates',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'SOLDIER Hub', shortLabel: 'Hub', description: 'Progress telemetry, Edition Lens & Ch. 7 PONR readiness' },
  { id: 'walkthrough', label: 'Ch. 1–10 Walkthrough', shortLabel: 'Walkthrough', description: 'Prologue through Ch. 10 with inline enemies, shops & boss tactics' },
  { id: 'missables', label: 'Missables & Clubs', shortLabel: 'Missables', description: 'Cutoffs, 5 Fan Clubs, 6 Wutai Spies, 7 Wonders, 3 Wagons & Mail' },
  { id: 'missions', label: '300 Missions', shortLabel: 'Missions', description: 'M1–M10 tracker, 16 Midgar missable unlocks & milestone missions' },
  { id: 'dmw-genji', label: 'DMW & Genji', shortLabel: 'DMW', description: '18 DMW images, 100% memory rules, 4 Genji pieces & Buster Sword' },
  { id: 'fusion-minerva', label: 'Fusion & Minerva', shortLabel: 'Minerva', description: 'Materia Fusion, +999% HP / 255 stat maxing & Minerva / Hard Mode' },
  { id: 'codex', label: 'Bestiary & Shops', shortLabel: 'Codex', description: 'Boss & rare enemy tactics + all 16 Shops & verified prices' },
  { id: 'trophies', label: '51 Trophies', shortLabel: 'Trophies', description: 'All 51 PS4/PS5 Trophies & Steam/Xbox 1,000G Achievements' },
  { id: 'notes', label: 'SOLDIER Log', shortLabel: 'Log', description: 'Personal notes, JSON backup & Firebase Cloud Sync' },
];
