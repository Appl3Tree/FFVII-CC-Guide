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
    unlockMethod: 'Satisfy a Magic Pot’s four requests. The easiest spot is M10-2-3: use Jump, Fira, Gravity, and standard Assault Twister (not Assault Twister+).',
    hundredPercentRule: 'Trigger Item Mugger once in battle to hit 100%. Boost with Item Mugger materia (Junon Souvenirs). Must unlock before M7-6-6 Genji Shield Magic Pot!',
  },
];

export const GENJI_PIECES: GenjiPieceEntry[] = [
  {
    id: 'genji-helm',
    name: 'Genji Helm',
    effects: '0 MP Cost, 0 AP Cost, Auto-Libra.',
    acquisition: 'Purchase for 1,000,000 Gil at Network Shop Shade (unlocked by clearing M9-5-4: Abnormal Power).',
    proTip: "Need more Gil? Equip Mog's Amulet and Jeweled Ring in M9-6-2, then use Mug on Holy Tonberry to steal four Gold Rolling Pins. They sell for 200,000 Gil total.",
  },
  {
    id: 'genji-armor',
    name: 'Genji Armor',
    effects: 'Break HP Limit (99,999), Auto-Endure, Auto-Regen.',
    acquisition: 'Achieve 100% progress on ALL 18 DMW images, then manually open the DMW menu to claim.',
    proTip: 'For quick character memories, enter M1-1-1 with 4–6 copies of that character’s DMW Materia (from QMC+ or Shade) and a Faerie Ring so you can let the reels spin safely. In Reunion, skipping flashbacks still counts as long as you finish the battle.',
  },
  {
    id: 'genji-shield',
    name: 'Genji Shield',
    effects: 'Auto-Barrier, Auto-MBarrier, Absorbs ALL elements, Nullifies ALL status ailments.',
    acquisition: 'Satisfy the Magic Pot in M7-6-6: The Determined Recruiter with Gil Toss, Costly Punch, a 99,999-damage hit, and Octaslash.',
    proTip: 'Unlock Magic Pot DMW in M10-2-3 first. Enter M7-6-6 with Break Damage Limit, Heavenly DMW state (use Lucky Stars), and 3–4 Octaslash materia so Octaslash rolls quickly.',
  },
  {
    id: 'genji-glove',
    name: 'Genji Glove',
    effects: 'Break Damage Limit (99,999), Auto-Critical on physical attacks.',
    acquisition: 'Treasure chest inside M9-6-4: Biomechanical Threats.',
    proTip: 'Check the side paths in M9-6-4 before beating the mission boss. Once you have Genji Glove, you no longer need Brutal to raise your damage limit.',
  },
  {
    id: 'genji-heike-soul',
    name: 'Heike Soul',
    effects: 'Break HP/MP/AP/Damage Limits, Dualcast, Libra, Smart Consumer Lv.1, SP Master Lv.1, Absorb all elements, 100% ailment strikes, Auto-Potion, 2x Gil/drops, 100% Rare Steal — inflicts Permanent Curse while equipped.',
    acquisition: 'Complete 100% of all 300 Missions (M1–M10), then manually reopen the Missions menu to claim.',
    proTip: 'You don’t need Heike Soul for Genji Equipment; only the four Genji pieces count. Its Curse stops the DMW reels while you wear it.',
  },
];

export const BUSTER_SWORD_MILESTONES: {
  threshold: string;
  unlock: string;
  note: string;
}[] = [
  {
    threshold: '0% (Ch. 6 Unlock)',
    unlock: 'Battle Stance, Enhanced Guard (80% reduction), Strong Attack, and Necrosmose',
    note: 'Reunion exclusive. Press Square + Cross on PlayStation (X + A on Xbox, Y + B on Switch) for 10 AP to enter Battle Stance without flinching. Necrosmose restores MP and AP whenever Zack defeats an enemy.',
  },
  {
    threshold: 'Per-Battle Cap: +0.57%',
    unlock: '+0.25% Strong Attack KO, +0.25% Command Materia KO, and +0.07% Guard',
    note: 'Grind quickly in M1-1-1: block a hit in Battle Stance (0.07–0.08%), defeat one trooper with a Strong Attack (+0.25%), and defeat another with a Battle Stance Command Materia like Assault Twister+ (+0.25%). Each action category caps around 26% lifetime (reported).',
  },
  {
    threshold: 'Damage Limit Break (Action-Triggered)',
    unlock: '99,999 Damage in Battle Stance (+10% Proficiency bonus)',
    note: 'Action-triggered rather than a fixed percentage milestone (commonly pops around 14–23% Proficiency after dealing enough Battle Stance damage). Once unlocked, you can deal up to 99,999 in stance without Brutal or Genji Glove.',
  },
  {
    threshold: 'Buster Sword: Barrier Piercing & Barrier Break (Action-Triggered)',
    unlock: 'Ignore, then Break Enemy Physical Barriers (+5% bonus each)',
    note: 'Both unlocks are action-triggered rather than fixed percentage milestones: defeat Barrier-bearing enemies with Battle Stance Strong Attacks or Command Materia to trigger Buster Sword: Barrier Piercing (+5%, ignores enemy Barrier effects when dealing damage), then keep defeating Barrier enemies in stance to trigger Buster Sword: Barrier Break (+5%, breaks enemy Barrier effects). Neither removes MBarrier or Null Magic.',
  },
  {
    threshold: '100% True Cap',
    unlock: 'Full Mastery (No 95% Wall)',
    note: 'Buster Sword Proficiency caps at 100%, not 95% (unlocking a red Battle Stance aura at 100%). The apparent 95% wall happens when Buster Sword: Barrier Break is still locked — defeat Barrier-bearing enemies (such as in M9-6-5) in Battle Stance after unlocking Barrier Piercing to earn the final +5%.',
  },
  {
    threshold: 'New Game+',
    unlock: 'Keep Your Sword Skills',
    note: 'Your Proficiency carries over up to the 100% cap. You can train it again once Zack gets the Buster Sword back.',
  },
];

export const FUSION_RECIPES: FusionRecipeEntry[] = [
  {
    id: 'fus-costly-punch',
    targetMateria: 'Costly Punch',
    recipe: 'Any Punch Materia (e.g. Goblin Punch from Ch. 9 Waterfall) + Any DMW Materia (e.g. Octaslash)',
    altSource: 'Treasure chest in M9-5-4: Abnormal Power',
    role: 'Deals up to 99,999 damage while ignoring enemy defense (VIT). Costs 15.625% of your current HP in Reunion (the PSP bug that dealt 0 damage when overhealed is fixed).',
  },
  {
    id: 'fus-aerial-drain',
    targetMateria: 'Aerial Drain',
    recipe: 'Drainga (Gongaga Trading) + ATK Up (Sector 5 Materia Shop)',
    altSource: 'Wutai Secret Shop (18,000 Gil, M4-2-6)',
    role: 'Heals Zack and lets him avoid Minerva’s Ultima, Krysta, and Photon Feather while he’s in the air.',
  },
  {
    id: 'fus-curaga',
    targetMateria: 'Curaga',
    recipe: 'Cura (Master) + Cure (Master)',
    altSource: 'Chests in M1-3-6, M9-5-6 & M9-6-1',
    role: 'Pair it with Dualcast to heal up to 99,999 HP in one action. Use Materia Fusion to give Curaga an HP +999% bonus.',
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
    role: 'Use it to clear groups quickly in easier missions. Dualcast lets you cast it twice in one action.',
  },
  {
    id: 'fus-mug',
    targetMateria: 'Mug',
    recipe: 'Steal + Electrocute',
    altSource: 'Clear reward for M1-1-6: 1,000 Shinra Troopers',
    role: 'Deals damage while stealing. Use it to collect Gold Rolling Pins from Holy Tonberry, Dark Matter from Lesser Worms, or 99 Phoenix Downs from Minerva.',
  },
  {
    id: 'fus-dualcast',
    targetMateria: 'Dualcast',
    recipe: 'Buy it rather than fusing it. It comes with MP +60%.',
    altSource: 'Network Shop Shade (30,000 Gil, M9-5-4)',
    role: 'Doubles every Curaga, Quake, or -ga spell cast—essential to heal 99,999 HP in one action against Minerva.',
  },
  {
    id: 'fus-electrocute',
    targetMateria: 'Electrocute',
    recipe: 'Tri-Fire + Libra (Master)',
    altSource: 'Rewards from M3-4-1 & M8-6-3; chest in M9-5-6',
    role: 'This Thunder spell goes through MBarrier and works well against machines.',
  },
  {
    id: 'fus-sp-turbo',
    targetMateria: 'SP Turbo',
    recipe: 'SP Turbo Attack + Flare (where SP Turbo Attack = SP Turbo Magic + Electrocute)',
    altSource: 'Fusion chain only',
    role: 'Spends SP on every hit to boost your physical and magic damage while reducing the damage you take.',
  },
  {
    id: 'fus-sp-master',
    targetMateria: 'SP Master',
    recipe: 'SP Barrier + Libra (Master) (where SP Barrier = SP Turbo + Libra Master)',
    altSource: 'Clear reward for M9-6-5; steal from Abyss Worm (M9-6-1)',
    role: 'With 10–20 million SP or more from Three Stars in M9-5-3, this greatly increases the damage you deal and reduces the damage you take.',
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
    stat: 'VIT (+100 cap, 255 total)',
    fusionItem: 'Adamantite',
    bestFarm: 'M1-5-6 (5x reward), M10-4-3, and high-tier M9 mission chests.',
    shortcutMateria: 'Start from Moogle Power (VIT +60, 70% Missions) + Libra, then top off to VIT +100 (Ziedrich adds +100 more!).',
  },
  {
    id: 'stat-spr',
    stat: 'SPR (+100 cap, 255 total)',
    fusionItem: 'Mythril',
    bestFarm: 'Steal Mythril x2 from Mover EX (M6-5-5 / M7-6-5) or Holy Tonberry (M9-6-2); rewards in M1-5-5 & M10-4-2.',
    shortcutMateria: 'Fuse with Libra and press Left on the D-pad in the item picker to increment item count by 10 at a time.',
  },
  {
    id: 'stat-mag',
    stat: 'MAG (+100 cap, 255 total)',
    fusionItem: 'Dark Matter',
    bestFarm: "M6-6-3: Secret in the Caverns — Mug Lesser Worms with Mog's Amulet + Jeweled Ring.",
    shortcutMateria: 'Start from Rebirth Flame (MAG +80, M9-6-3) + Libra to reach MAG +100 in seconds.',
  },
  {
    id: 'stat-atk',
    stat: 'ATK (+100 cap, 255 total)',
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
      reunionHd: 'Cannot be guarded. Deals fixed 55,555+ damage on Normal or 99,999 on Hard. Dodge at the flash, leap through it with Aerial Drain, or interrupt it with a stored Limit Break.',
      psp2007: 'Can be guarded to reduce the damage.',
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
      summary: 'Consistent 99,999 hits that ignore Minerva’s VIT, paired with Dualcast Curaga and Aerial Drain’s airborne dodge.',
      materia: [
        'Costly Punch (VIT +100 or SPR +100)',
        'Curaga (HP +999%)',
        'Dualcast (default MP +60%)',
        'Mug (VIT/SPR +100 — steals 99x Phoenix Down on turn 1)',
        'Aerial Drain or High Jump (airborne invulnerability against Ultima, Krysta, and Photon Feather)',
        'SP Master (optional damage boost and damage reduction using M9-5-3 SP)',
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
        'Aerial Drain (airborne dodge plus emergency heal)',
      ],
    },
  ],
  combatChecklist: [
    'Use a Phoenix Down before entering M9-6-6 so you start with Raise.',
    'Open with Mug to steal 99 Phoenix Downs. If it misses (25% base success rate), try again when it’s safe.',
    'In Reunion, when Judgement Arrow starts charging, land two Costly Punch hits or use Assault Twister+ from Battle Stance. Get the gauge down to 75% or lower to cut its Hard mode damage from 99,999 to 75,000. Heal above 75,000 HP before it fires, then use an Elixir and a Phoenix Down.',
    'In Reunion, you can’t guard Ultima. Dodge sideways, leap through it with Aerial Drain, or use a stored Limit Break to cancel it.',
    'On Reunion Hard, dodge Flash Slash so you don’t lose Raise.',
  ],
  hardModeTrophyNote:
    'Divine Rule Broken unlocks on Normal Mode (10,000,000 HP), so you do not need to beat 77,777,777 HP Hard Minerva for the Platinum. Clear Minerva on Normal, finish all 300 missions, save before the Chapter 10 Final Door, and switch Options > Gameplay Settings > Difficulty to Hard right before [[SPOILER:the Ch. 10 Final Boss|Genesis Avatar]] to earn SOLDIER of Legend.',
};
