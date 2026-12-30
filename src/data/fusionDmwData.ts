import type {
  DmwImageEntry,
  FusionRecipeEntry,
  GenjiPieceEntry,
  StatTransferItem,
} from '../types/guide';

export const DMW_IMAGES: DmwImageEntry[] = [
  {
    id: 'dmw-sephiroth',
    name: 'Sephiroth',
    category: 'Character',
    limitBreak: 'Octaslash',
    unlockMethod: 'Unlocked automatically from the start of the game.',
    hundredPercentRule: 'Starts at 10%. View 6 unique flashback memories (4x 10% + 2x 25%). Boost with Octaslash materia from Research Dept. QMC+.',
  },
  {
    id: 'dmw-angeal',
    name: 'Angeal',
    category: 'Character',
    limitBreak: 'Rush Assault',
    unlockMethod: 'Unlocked automatically from the start of the game.',
    hundredPercentRule: 'Starts at 10%. View 6 unique flashback memories (4x 10% + 2x 25%). Boost with Rush Assault materia from Research Dept. QMC+.',
  },
  {
    id: 'dmw-tseng',
    name: 'Tseng',
    category: 'Character',
    limitBreak: 'Air Strike',
    unlockMethod: 'Automatic story unlock (early Ch. 2).',
    hundredPercentRule: 'Starts at 10%. View 6 unique flashback memories (4x 10% + 2x 25%). Boost with Air Strike materia from Research Dept. QMC+.',
  },
  {
    id: 'dmw-cissnei',
    name: 'Cissnei',
    category: 'Character',
    limitBreak: 'Lucky Stars',
    unlockMethod: 'Automatic story unlock (meet Cissnei in Ch. 3).',
    hundredPercentRule: 'Starts at 10%. View 6 unique flashback memories (4x 10% + 2x 25%). Boost with Lucky Stars materia from Research Dept. QMC+.',
  },
  {
    id: 'dmw-aerith',
    name: 'Aerith',
    category: 'Character',
    limitBreak: 'Healing Wave',
    unlockMethod: 'Automatic story unlock (Ch. 4 Sector 5 Slums).',
    hundredPercentRule: 'Starts at 10%. View 6 unique flashback memories (4x 10% + 2x 25%). Boost with Healing Wave materia from Research Dept. QMC+.',
  },
  {
    id: 'dmw-cloud',
    name: 'Cloud',
    category: 'Character',
    limitBreak: 'Meteor Shots',
    unlockMethod: 'Automatic story unlock (Modeo Ravine, Ch. 5).',
    hundredPercentRule: 'Starts at 10%. View 6 unique flashback memories (4x 10% + 2x 25%). Boost with Meteor Shots materia from Research Dept. QMC+.',
  },
  {
    id: 'dmw-genesis',
    name: 'Genesis',
    category: 'Character',
    limitBreak: 'Apocalypse',
    unlockMethod: 'Automatic story unlock (defeat Genesis in Ch. 5).',
    hundredPercentRule: 'Starts at 10%. View 2 unique flashback memories (2x 45%), rolled ONLY while Genesis Mode is active. Boost with Apocalypse materia from Network Shop Shade (M9-5-4).',
  },
  {
    id: 'dmw-ifrit',
    name: 'Ifrit',
    category: 'Summon',
    limitBreak: 'Hellfire',
    unlockMethod: 'Clear Mission 8-1-1: Rematch with Ifrit.',
    hundredPercentRule: 'Trigger Hellfire once in battle to jump immediately to 100%. Boost with Hellfire materia (Bone Village Commerce).',
  },
  {
    id: 'dmw-bahamut',
    name: 'Bahamut',
    category: 'Summon',
    limitBreak: 'Megaflare',
    unlockMethod: 'Clear Mission 8-1-4: Rematch with Bahamut.',
    hundredPercentRule: 'Trigger Megaflare once in battle to jump immediately to 100%. Boost with Megaflare materia (Bone Village Commerce).',
  },
  {
    id: 'dmw-bahamut-fury',
    name: 'Bahamut Fury',
    category: 'Summon',
    limitBreak: 'Exaflare',
    unlockMethod: 'Clear Mission 8-5-6: Treasure Info 6.',
    hundredPercentRule: 'Trigger Exaflare once in battle to jump immediately to 100%. Boost with Exaflare materia (Bone Village Commerce).',
  },
  {
    id: 'dmw-odin',
    name: 'Odin',
    category: 'Summon',
    limitBreak: 'Zantetsuken',
    unlockMethod: 'Clear Mission 8-1-6: Mystery Materia.',
    hundredPercentRule: 'Trigger Zantetsuken once in battle to jump immediately to 100%. Boost with Zantetsuken materia (Bone Village Commerce).',
  },
  {
    id: 'dmw-phoenix',
    name: 'Phoenix',
    category: 'Summon',
    limitBreak: 'Rebirth Flame',
    unlockMethod: 'PERMANENTLY MISSABLE: Chapter 8 Nibelheim — talk to the boy in town square (Seven Wonders #1) and inspect the Water Tower.',
    hundredPercentRule: 'Trigger Rebirth Flame once in battle to jump immediately to 100%. Missing Phoenix locks BOTH Limit Break Collector and DMW Master (Genji Armor)!',
    missable: true,
  },
  {
    id: 'dmw-chocobo',
    name: 'Chocobo',
    category: 'Chocobo Mode',
    limitBreak: 'Chocobo Stomp',
    unlockMethod: 'Clear Mission 8-4-1: Suspicious Mail 1 (PSP: chest inside M8-4-1).',
    hundredPercentRule: 'Trigger Chocobo Stomp once in battle to hit 100%. Boost with Chocobo Stomp materia (Junon Souvenirs).',
  },
  {
    id: 'dmw-cactuar',
    name: 'Cactuar',
    category: 'Chocobo Mode',
    limitBreak: '1,000 Needles',
    unlockMethod: 'Clear Mission 10-1-3: Cactuar Found? (unlock M10-1-1 via optional SE Kactuar in M3-1-3).',
    hundredPercentRule: 'Trigger 1,000 Needles once in battle to hit 100%. Boost with 1000 Needles materia (Junon Souvenirs).',
  },
  {
    id: 'dmw-tonberry',
    name: 'Tonberry',
    category: 'Chocobo Mode',
    limitBreak: 'Murderous Thrust',
    unlockMethod: 'Clear Mission 10-2-3: Master Tonberry (unlock M10-2-1 via optional East Tonberry in M6-1-5).',
    hundredPercentRule: 'Trigger Murderous Thrust once in battle to hit 100%. Boost with Murderous Thrust materia (Junon Souvenirs).',
  },
  {
    id: 'dmw-cait-sith',
    name: 'Cait Sith',
    category: 'Chocobo Mode',
    limitBreak: 'Courage Boost!',
    unlockMethod: 'Clear Mission 8-4-3: Suspicious Mail 3 (PSP: chest inside M8-4-3).',
    hundredPercentRule: 'Trigger Courage Boost! once in battle to hit 100%. Boost with Courage Boost! materia (Junon Souvenirs).',
  },
  {
    id: 'dmw-moogle',
    name: 'Moogle',
    category: 'Chocobo Mode',
    limitBreak: 'Moogle Power',
    unlockMethod: 'Clear Mission 8-4-4: Suspicious Mail 4 (PSP: chest inside M8-4-4).',
    hundredPercentRule: 'Trigger Moogle Power once in battle to hit 100%. Boost with Moogle Power materia (Junon Souvenirs).',
  },
  {
    id: 'dmw-magic-pot',
    name: 'Magic Pot',
    category: 'Chocobo Mode',
    limitBreak: 'Item Mugger',
    unlockMethod: 'Appease a Magic Pot — easiest in M10-2-3: execute exact sequence Jump -> Fira -> Gravity -> Assault Twister (NOT Assault Twister+!).',
    hundredPercentRule: 'Trigger Item Mugger once in battle to hit 100%. Boost with Item Mugger materia (Junon Souvenirs). Must unlock before M7-6-6 Genji Shield Magic Pot!',
  },
];

export const GENJI_PIECES: GenjiPieceEntry[] = [
  {
    id: 'genji-helm',
    name: 'Genji Helm',
    effects: '0 MP Cost, 0 AP Cost, Auto-Libra.',
    acquisition: 'Purchase for 1,000,000 Gil at Network Shop Shade (unlocked by clearing M9-5-4: Abnormal Power).',
    proTip: "Farm Gil rapidly in M9-6-2 by equipping Mog's Amulet, Jeweled Ring & Mug to steal Gold Rolling Pin x4 from Holy Tonberry.",
  },
  {
    id: 'genji-armor',
    name: 'Genji Armor',
    effects: 'Break HP Limit (99,999), Auto-Endure, Auto-Regen.',
    acquisition: 'Achieve 100% progress on ALL 18 DMW images, then manually open the DMW menu to claim.',
    proTip: 'AFK-farm character memories in M1-1-1 with 4–6 copies of that character DMW materia (QMC+ / Shade). Skipping flashbacks still counts if you finish the battle!',
  },
  {
    id: 'genji-shield',
    name: 'Genji Shield',
    effects: 'Auto-Barrier, Auto-MBarrier, Absorbs ALL elements, Nullifies ALL status ailments.',
    acquisition: 'Appease the Magic Pot in M7-6-6: The Determined Recruiter with exact 4-action sequence: Gil Toss -> Costly Punch -> 99,999 Damage -> Octaslash.',
    proTip: 'Unlock Magic Pot DMW in M10-2-3 first. Enter M7-6-6 with Break Damage Limit, Heavenly DMW state (use Lucky Stars), and 3–4 Octaslash materia so Octaslash rolls quickly.',
  },
  {
    id: 'genji-glove',
    name: 'Genji Glove',
    effects: 'Break Damage Limit (99,999), Auto-Critical on physical attacks.',
    acquisition: 'Treasure chest inside M9-6-4: Biomechanical Threats.',
    proTip: 'Explore every side branch in M9-6-4 before defeating the mission boss—replaces Brutal as your permanent offensive staple.',
  },
  {
    id: 'genji-heike-soul',
    name: 'Heike Soul',
    effects: 'Break HP/MP/AP/Damage Limits, Dualcast, Libra, Smart Consumer Lv.1, SP Master Lv.1, Absorb all elements, 100% ailment strikes, Auto-Potion, 2x Gil/drops, 100% Rare Steal — inflicts Permanent Curse while equipped.',
    acquisition: 'Complete 100% of all 300 Missions (M1–M10), then manually reopen the Missions menu to claim.',
    proTip: 'Bonus completionist crown jewel (not required for the Genji Equipment trophy, which only checks the 4 Genji pieces). Curse locks the DMW reels while equipped.',
  },
];

export const BUSTER_SWORD_MILESTONES: {
  threshold: string;
  unlock: string;
  note: string;
}[] = [
  {
    threshold: '0% (Ch. 6 Unlock)',
    unlock: 'Battle Stance, Buster Guard (80% reduction), Strong Attack & Necrosmose',
    note: 'Reunion HD exclusive! Press Square+Cross (X+A Xbox / Y+B Switch) for 10 AP to enter Battle Stance with super armor; Necrosmose restores MP/AP on Stance KOs.',
  },
  {
    threshold: 'Per-Battle Gain Cap: +0.57%',
    unlock: '+0.25% Strong Attack KO + 0.25% Command Materia KO + 0.07% Buster Guard Hit',
    note: 'Farm quickly in M1-1-1: guard one hit in Battle Stance, defeat one trooper with Strong Attack, and defeat another with a Battle Stance Command Materia (e.g. Assault Twister+).',
  },
  {
    threshold: '~14%–25% Proficiency',
    unlock: 'Damage Limit Break (99,999 in Battle Stance)',
    note: 'Allows Battle Stance Strong Attacks and Command Materia to exceed 9,999 damage without equipping Brutal or Genji Glove. Carries over into NG+.',
  },
  {
    threshold: '~47% Proficiency',
    unlock: 'Barrier Piercing (Ignores Barrier & MBarrier)',
    note: 'Battle Stance strikes and Command Materia ignore enemy Barrier and MBarrier outright—massive boost across M8–M9 endgame missions.',
  },
  {
    threshold: '95% Hard Cap',
    unlock: 'Maximum Buster Sword Stance Multiplier',
    note: 'Proficiency caps cleanly at 95% in Reunion HD (not 100%) and persists across New Game+ saves.',
  },
];

export const FUSION_RECIPES: FusionRecipeEntry[] = [
  {
    id: 'fus-costly-punch',
    targetMateria: 'Costly Punch',
    recipe: 'Any Punch Materia (e.g. Goblin Punch from Ch. 9 Waterfall) + Any DMW Materia (e.g. Octaslash)',
    altSource: 'Treasure chest in M9-5-4: Abnormal Power',
    role: 'Unrivaled 99,999 fixed-damage nuke ignoring enemy VIT. Costs 15.625% current HP in Reunion HD (PSP 0-damage HP bug fixed).',
  },
  {
    id: 'fus-aerial-drain',
    targetMateria: 'Aerial Drain',
    recipe: 'Drainga (Gongaga Trading) + ATK Up (Sector 5 Materia Shop)',
    altSource: 'Wutai Secret Shop (18,000 Gil, M4-2-6)',
    role: 'Leaps airborne for invincibility frames (dodges Minerva Ultima, Krysta & Photon Feather) while healing Zack for massive HP.',
  },
  {
    id: 'fus-curaga',
    targetMateria: 'Curaga',
    recipe: 'Cura (Master) + Cure (Master)',
    altSource: 'Chests in M1-3-6, M9-5-6 & M9-6-1',
    role: 'Primary healing anchor—pair with Dualcast and fuse to HP +999% for full 99,999 HP top-offs.',
  },
  {
    id: 'fus-darkness',
    targetMateria: 'Darkness',
    recipe: 'Graviga (Master) + Libra',
    altSource: 'Clear reward for M8-4-6',
    role: 'Heavy physical AoE wave clearer that pierces enemy Barrier and VIT at a small HP cost.',
  },
  {
    id: 'fus-quake',
    targetMateria: 'Quake',
    recipe: 'Gravity + Octaslash (or any DMW Materia)',
    altSource: 'M2-2-6 reward or Wutai Secret Shop (18,000 Gil)',
    role: 'Fastest room-wide magic sweeper for low- and mid-tier mission grinding (especially paired with Dualcast).',
  },
  {
    id: 'fus-mug',
    targetMateria: 'Mug',
    recipe: 'Steal + Electrocute',
    altSource: 'Clear reward for M1-1-6: 1,000 Shinra Troopers',
    role: 'Deals damage while stealing—mandatory for Holy Tonberry Gil farming, Dark Matter farming, and Minerva 99x Phoenix Down.',
  },
  {
    id: 'fus-dualcast',
    targetMateria: 'Dualcast',
    recipe: 'CANNOT BE FUSED — Shop purchase only (comes with default MP +60%)',
    altSource: 'Network Shop Shade (30,000 Gil, M9-5-4)',
    role: 'Doubles every Curaga, Quake, or -ga spell cast—essential to heal 99,999 HP in one action against Minerva.',
  },
  {
    id: 'fus-electrocute',
    targetMateria: 'Electrocute',
    recipe: 'Tri-Fire + Libra (Master)',
    altSource: 'Rewards from M3-4-1 & M8-6-3; chest in M9-5-6',
    role: 'High-impact Thunder nuke that pierces enemy MBarrier and melts mechanical bosses and mobs.',
  },
  {
    id: 'fus-sp-turbo',
    targetMateria: 'SP Turbo',
    recipe: 'SP Turbo Attack + Flare (where SP Turbo Attack = SP Turbo Magic + Electrocute)',
    altSource: 'Fusion chain only',
    role: 'Consumes SP on every hit to supercharge physical and magic damage while mitigating incoming damage.',
  },
  {
    id: 'fus-sp-master',
    targetMateria: 'SP Master',
    recipe: 'SP Barrier + Libra (Master) (where SP Barrier = SP Turbo + Libra Master)',
    altSource: 'Clear reward for M9-6-5; steal from Abyss Worm (M9-6-1)',
    role: 'Top endgame passive when backed by 10–20M+ SP (farmed from Three Stars in M9-5-3): huge damage boost and reduction.',
  },
];

export const STAT_TRANSFER_ITEMS: StatTransferItem[] = [
  {
    id: 'stat-hp',
    stat: 'HP (+999% cap)',
    fusionItem: 'Fat Chocobo Feather (converts/boosts HP%) & Phoenix Down (bulk top-off)',
    bestFarm: '30x Fat Chocobo Feather at 65% Missions + 10x in M9-5-1 chest; buy Phoenix Downs or steal 99x from Minerva.',
    shortcutMateria: 'Start from Drainga (HP +500%, M6-5-5) or Full Cure (HP +200%, 80% Missions) + Libra to save millions of SP!',
  },
  {
    id: 'stat-vit',
    stat: 'VIT (+100 cap -> 255 total)',
    fusionItem: 'Adamantite',
    bestFarm: 'M1-5-6 (5x reward), M10-4-3, and high-tier M9 mission chests.',
    shortcutMateria: 'Start from Moogle Power (VIT +60, 70% Missions) + Libra, then top off to VIT +100 (Ziedrich adds +100 more!).',
  },
  {
    id: 'stat-spr',
    stat: 'SPR (+100 cap -> 255 total)',
    fusionItem: 'Mythril',
    bestFarm: 'Steal Mythril x2 from Mover EX (M6-5-5 / M7-6-5) or Holy Tonberry (M9-6-2); rewards in M1-5-5 & M10-4-2.',
    shortcutMateria: 'Fuse with Libra and press Left on the D-pad in the item picker to increment item count by 10 at a time.',
  },
  {
    id: 'stat-mag',
    stat: 'MAG (+100 cap -> 255 total)',
    fusionItem: 'Dark Matter',
    bestFarm: "M6-6-3: Secret in the Caverns — Mug Lesser Worms with Mog's Amulet + Jeweled Ring.",
    shortcutMateria: 'Start from Rebirth Flame (MAG +80, M9-6-3) + Libra to reach MAG +100 in seconds.',
  },
  {
    id: 'stat-atk',
    stat: 'ATK (+100 cap -> 255 total)',
    fusionItem: 'Hero Drink',
    bestFarm: 'Rewards and chests across M1-1-2, M1-1-3, M9-5-2, M9-6-1 & M10-3-3.',
    shortcutMateria: 'Note: Costly Punch ignores ATK, and Ziedrich supplies +100 ATK/VIT/MAG/SPR automatically—prioritize HP, VIT & SPR first!',
  },
];

export interface MinervaGuide {
  missionCode: string;
  level: number;
  hpNormal: string;
  hpHardReunion: string;
  hpHardPsp: string;
  statsSummary: string;
  stealNote: string;
  reward: string;
  versionDeltas: { topic: string; reunionHd: string; psp2007: string }[];
  recommendedAccessories: { name: string; role: string }[];
  targetStats: string[];
  loadouts: { name: string; summary: string; materia: string[] }[];
  combatChecklist: string[];
  hardModeTrophyNote: string;
}

export const MINERVA_GUIDE: MinervaGuide = {
  missionCode: 'M9-6-6: The Reigning Deity',
  level: 100,
  hpNormal: '10,000,000',
  hpHardReunion: '77,777,777',
  hpHardPsp: '20,000,000',
  statsSummary: 'MP 999,999 · ATK 255 · MAG 255 · VIT 201 · SPR 255 · LCK 255',
  stealNote:
    'Steal / Mug yields 99x Phoenix Down (25% base, 100% with Brigand Gloves). CRITICAL REUNION CHANGE: aborting or losing resets all spoils, so you can NO LONGER farm infinite Gil by stealing and forfeiting like on PSP.',
  reward: 'Divine Slayer accessory (all Limit Breaks +50 all stats +100% HP/MP/AP + Auto-Libra) + Divine Rule Broken (Gold Trophy / 100G).',
  versionDeltas: [
    {
      topic: 'Hard Mode HP',
      reunionHd: '77,777,777 HP (nearly 4x PSP Hard; Normal stays 10,000,000 HP)',
      psp2007: '20,000,000 HP on Hard (10,000,000 HP on Normal)',
    },
    {
      topic: 'Ultima',
      reunionHd: 'UNGUARDABLE! Deals fixed 55,555+ (Normal) or 99,999 (Hard). Dodge, Aerial Drain i-frame, or cancel with a stored Limit Break.',
      psp2007: 'Could be guarded directly to reduce incoming damage.',
    },
    {
      topic: 'Judgement Arrow',
      reunionHd: 'Uses an Ability Gauge: Normal = 75,000; Hard = 99,999 UNLESS pushed to 75% or lower (drops to 75,000). Still drains MP/AP and strips Raise!',
      psp2007: 'Fired uninterruptibly with no Ability Gauge; stripped all buffs including Raise.',
    },
    {
      topic: 'Flash Slash (Hard)',
      reunionHd: 'On Hard Mode, Flash Slash dispels all non-permanent buffs INCLUDING Raise! Dodge or block strictly.',
      psp2007: 'Standard twofold physical slash without Raise dispel.',
    },
    {
      topic: 'Costly Punch & Steal Reset',
      reunionHd: 'Costly Punch costs 15.625% current HP (0-damage HP bug fixed). Aborting M9-6-6 discards stolen 99x Phoenix Downs.',
      psp2007: 'Costly Punch cost 1.5625% HP (bugged above 1.11x max HP). Forfeiting kept stolen 99x Phoenix Downs for Gil farming.',
    },
  ],
  recommendedAccessories: [
    { name: 'Genji Shield', role: 'Auto-Barrier, Auto-MBarrier, absorbs all elemental spells, nulls all status ailments.' },
    { name: 'Genji Armor', role: 'Break HP Limit (99,999), Auto-Endure (prevents stagger), Auto-Regen.' },
    { name: 'Genji Glove', role: 'Break Damage Limit (99,999), Auto-Critical.' },
    { name: 'Ziedrich (M9-5-6 chest)', role: '+100 ATK, VIT, MAG & SPR — instantly eases 255 VIT/SPR stat capping.' },
  ],
  targetStats: [
    '99,999 Max HP (Genji Armor + one HP +999% materia)',
    '255 VIT and 255 SPR (Ziedrich +100 combined with stat-fused materia)',
    'At least 10–20M+ SP if running SP Master, or 10–60M+ Gil if running Hard Mode Gil Toss',
  ],
  loadouts: [
    {
      name: 'Costly Punch Reliable Build (Normal & Hard)',
      summary: 'Consistent 99,999 hits that ignore Minerva VIT, paired with Dualcast Curaga and Aerial Drain i-frames.',
      materia: [
        'Costly Punch (VIT +100 or SPR +100)',
        'Curaga (HP +999%)',
        'Dualcast (default MP +60%)',
        'Mug (VIT/SPR +100 — steals 99x Phoenix Down on turn 1)',
        'Aerial Drain or High Jump (i-frames vs Ultima, Krysta & Photon Feather)',
        'SP Master (optional damage boost & mitigation using M9-5-3 SP)',
      ],
    },
    {
      name: 'Gil Toss Speed Build (Fastest for 77,777,777 HP Hard)',
      summary: 'Mastered Gil Toss hits 5x per cast—exceeding 99,999 total damage per action to melt Hard Minerva far faster than single-hit punches.',
      materia: [
        'Gil Toss (Master — farm 10–60M+ Gil via M9-6-2 Holy Tonberry Gold Rolling Pin x4)',
        'Costly Punch (backup gauge breaker for Judgement Arrow)',
        'Curaga (HP +999%)',
        'Dualcast (MP +60%)',
        'Mug (turn-1 99x Phoenix Down)',
        'Aerial Drain (i-frame evade + emergency heal)',
      ],
    },
  ],
  combatChecklist: [
    'Pop a Phoenix Down BEFORE entering M9-6-6 so Raise is active from frame 1.',
    'Cast Mug immediately on turn 1 to pocket 99x Phoenix Down (repeat if base 25% misses).',
    'Whenever Judgement Arrow begins charging, land 2x Costly Punch (or Battle Stance Assault Twister+) to drop the Ability Gauge to 75% or lower (reduces Hard damage from 99,999 to 75,000), heal above 75,000 HP, then immediately pop Phoenix Down + Elixir afterward.',
    'NEVER try to guard Ultima in Reunion HD—dodge sideways, jump with Aerial Drain, or fire a stored Limit Break to cancel/i-frame through it.',
    'On Hard Mode, dodge or block Flash Slash because taking a hit strips your active Phoenix Down Raise.',
  ],
  hardModeTrophyNote:
    'Trophy Efficiency Tip: Divine Rule Broken unlocks on NORMAL Mode (10,000,000 HP)! You do NOT have to beat 77,777,777 HP Hard Minerva for Platinum—clear Minerva on Normal, finish all 300 missions, save before the Ch. 10 Final Door, then switch Options -> Gameplay Settings -> Difficulty = Hard right before [[SPOILER:the Ch. 10 Final Boss|Genesis Avatar]] to earn SOLDIER of Legend!',
};
