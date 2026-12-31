import type { WalkthroughStop } from '../types/guide';

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: 'wt-01-prologue',
    order: 1,
    chapterId: 'prologue',
    chapterLabel: 'Prologue: Embrace Your Dreams',
    title: 'Midgar Train Simulation & Behemoth Tutorial',
    area: 'Midgar Sector 8 Training Simulation',
    editionDelta: {
      reunionHd:
        'Numbered as Prologue (shifting PSP Ch. 2–11 to Reunion Ch. 1–10). Dedicated Materia shortcuts, 0-AP dodge/guard, stored DMW Limit Breaks, skippable FMVs, 30 manual save slots + autosave.',
      psp2007:
        'Numbered as Chapter 1 (11 chapters total). Materia shares the L/R command bar with Attack, dodge/guard cost 1 AP each, and DMW reels interrupt combat fullscreen.',
    },
    tags: ['Base Story', 'Reunion HD'],
    summary:
      'Clear the 16 disguised Wutai troops on the Sector 8 train platform, practice the temporary high-tier tutorial Materia loadout, unlock the Shinra Building Shop automatically, and defeat Behemoth in the simulation.',
    steps: [
      'Entry & Opening Wave (16× Sentries, 210 HP each): After the opening train FMV, fight 16 Wutai soldiers disguised in Shinra uniforms. Their attacks barely scratch you on Normal (on a fresh Hard run, keep distance and cast spells so they cannot chain-stagger you) -> unlocks Come and Get It.',
      'Tutorial loadout: Try Firaga, Thundaga, Blizzaga, Assault Twister and Potions from your starting command set. These are temporary training commands, not pickups; your loadout changes after the Prologue.',
      'Behemoth: The next scene takes you directly into its arena. Attack from behind for two or three critical hits, then roll away when it starts its tail sweep or Gyro Tail. Guard or roll when it lunges with Heave. At range, use Blizzaga or Firaga; both land well on its large hitbox.',
      'DMW and exit: Use your first Limit Break when the DMW gives you one (Reunion lets you store it; PSP fires it automatically). Finish the fight, then keep the chapter-end save before continuing to the Shinra briefing.',
    ],
    pickups: [
      {
        id: 'pk-prologue-shinra-shop',
        name: 'Shinra Building Shop (Auto-Unlocked)',
        location: 'Available immediately in Shops menu (accessible anytime outside battle)',
        category: 'shop-unlock',
      },
    ],
    inlineEnemies: ['Behemoth'],
    inlineShops: [
      {
        shopName: 'Shinra Building Shop',
        unlockNote: 'Unlocked automatically from the Prologue; usable anytime from the main menu.',
        items: [
          { name: 'Potion', price: '50 Gil' },
          { name: 'Ether', price: '200 Gil' },
          { name: 'Soma', price: '200 Gil' },
          { name: 'Remedy', price: '200 Gil' },
        ],
      },
    ],
    boss: {
      name: 'Behemoth',
      hpNote: '7,870 HP on Normal',
      weaknesses: 'None; Blizzaga and Firaga work well because of its large hitbox.',
      abilityGaugeTip: 'Watch its physical windups rather than waiting for an interrupt prompt.',
      strategy: [
        'Use the opening after the front claw swipes to move behind it, then disengage before the tail swings.',
        'If you are low on HP, create distance and use a Potion. Use the No MP Cost DMW bonus to cast your strongest spells.',
      ],
      rewards: 'Embrace Your Dreams (Bronze) · Advances to Chapter 1 (PSP Ch. 2)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-02-ch1-tamblin',
    order: 2,
    chapterId: 'ch1',
    chapterLabel: "Ch. 1: He Wouldn't Betray Us",
    title: 'Briefing Room Locker, Mt. Tamblin & 16-Group Fort Tamblin Assault',
    area: 'Shinra HQ Briefing Room · Wutai — Mt. Tamblin & Fort Tamblin',
    cutoffWarning:
      'PERMANENT MISSABLE: Defeat ALL 16 enemy groups inside Fort Tamblin Corridor (11 visible + 3 rotating walls + 2 watchtowers) BEFORE crossing the north exit door, or Hero of the Wutai War? and the Fire Armlet are lost forever!',
    editionDelta: {
      reunionHd:
        'Chapter 1 (PSP Ch. 2). Map marks watchtowers & revolving walls once introduced; Boss Ability Gauge lets you weaken or cancel Ifrit Hellfire directly.',
      psp2007:
        'Chapter 2. Ifrit casts Hellfire uninterruptibly (~400 dmg)—earning the 16-star Fire Armlet is vital protection.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Clear mandatory Mission 1-1-1, grab Bronze Bangle + hidden Cursed Ring from Supply Pod/Locker #6, storm Mt. Tamblin, follow the exact 16-group Fort Tamblin corridor & chest ledger for Lazard top evaluation (Fire Armlet), defeat Vajradhara Wu & Tai, and overcome Ifrit.',
    steps: [
      'Shinra HQ Briefing Room Setup: Read your tutorial mail, speak to Kunsel ("I read it all!"), inspect the Mission terminal in the next room, and clear mandatory M1-1-1: Shinra\'s Basic Training (8 Sentries -> Elixir).',
      'Supply Pod / Locker #6 Secret: Open Locker #6 near Kunsel once for Bronze Bangle (equip it!), then inspect the same locker 20 MORE times for the hidden Cursed Ring (+10 all stats, +10% HP/MP/AP, but locks DMW leveling/Limits—keep unequipped unless doing a low-level challenge). Return to the Briefing Room and tell Angeal "I\'m all set!" to deploy.',
      'Mt. Tamblin: Defeat the 3 Privates and follow Mountain Path to the save point. At the fort gate, fall back from the upper gunners while you cut through the ground troops, then cast Fire or Blizzard on the 3 Privates on top of the wall. Heal before the next fight.',
      'Corridor, groups 1–4: The first Sergeant and two Privates count towards your evaluation. Go west past the entry tower to fight group 2, open the Soma chest, then follow the corridor through group 3 (Foulander and two Privates) and group 4 around the corner. Use Blizzard against Foulanders or interrupt their Fire casts.',
      'Corridor, groups 5–8: After the wall ambush, turn back and interact with that same rotating wall to reveal a second fight. Open the Potion chest and the empty chest right after it; the second chest triggers a Sergeant and three Privates. Follow the passage to the next pair of Foulanders.',
      'Corridor, groups 9–13: Pass under the arch for two Foulanders and two Privates. Enter the northwest dead end for a fight and the Ether chest, then examine the rotating wall beside the chest for another fight. Check the southern tower (two Foulanders and two Sergeants). After the call, backtrack to the tower near the entry and examine it to fight three Sergeants.',
      'Corridor, groups 14–16: Return to the southern tower and open the Hi-Potion chest behind it. Continue east to the riflemen and choose "Charge!" or take the alternate route around the last rotating wall. Once through, interact with that wall again to fight three Foulanders. The last group of three Foulanders guards the north door; take the Ether in its corner before leaving.',
      'Confirm all 16 checks before crossing into the courtyard. If the exit prompt appears while any groups remain, choose to take out the remaining enemies first. Lazard pays after the arena: 16 = Fire Armlet; 14–15 = Phoenix Down; 11–13 = Bulletproof Vest; 10 or fewer = Elixir.',
      'Fort Tamblin Courtyard & Arena Bosses: Take the west path for chest Hi-Potion, backtrack and take the east path for chest Earrings (+5 MAG — equip!), then SAVE! Inspect the central shrine/fountain to fight 3 Crescent Unit Lux (1,055 HP each). Walk north for a Yuffie cutscene, re-save (stock Ethers & Blizzard), and enter the Arena to defeat Vajradhara Wu & Tai (2,900 HP each; high 27–28 VIT but only 1 SPR—spam Blizzard and focus one twin down first!).',
      'Lazard Evaluation & Ifrit Finale: Watch the Buster Sword cutscene and collect your 16-group Fire Armlet + Hero of the Wutai War? from Lazard. Clear 3 Genesis Copies (720 HP each), SAVE at Animal Trail, EQUIP Fire Armlet + Blizzard, and defeat Ifrit (6,720 HP) to close Chapter 1.',
    ],
    pickups: [
      {
        id: 'pk-ch1-hero-wutai',
        name: 'Hero of the Wutai War? (16/16 Fort Tamblin Squads -> Fire Armlet)',
        location: 'Fort Tamblin Corridor — 11 open + 3 rotating walls + 2 watchtowers (BEFORE north door!)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Vajradhara Wu & Tai', 'Ifrit'],
    boss: {
      name: 'Ifrit',
      hpNote: '6,720 HP Normal · Preceded by Vajradhara Wu & Tai (2,900 HP each)',
      weaknesses: 'Weak: Ice (200%) · Absorbs: Fire',
      abilityGaugeTip:
        'Spam Blizzard/Blizzara during Hellfire charge to drain the Ability Gauge and cut or cancel Hellfire outright (Reunion).',
      strategy: [
        'Use Blizzard on one of the Vajradhara twins until it falls. That removes the threat of their joint attack. Roll to a flank when either twin draws its weapon back.',
        'Before Ifrit, equip the Fire Armlet to halve fire damage and Earrings to boost magic. Hit with Blizzard or short rear combos, and sidestep Flame Shot when it fires from range.',
        'Keep HP topped up for Hellfire on PSP; on Reunion, save a strong Ice spell or Limit Break to reduce the charge.',
      ],
      rewards: "He Wouldn't Betray Us (Bronze) · Unlocks M8-1-1 rematch later",
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-03-ch2-midgar',
    order: 3,
    chapterId: 'ch2',
    chapterLabel: "Ch. 2: We're Not Monsters",
    title: 'Midgar Pre-Banora Sweep: Locker #6, 3 Fan Clubs & Mako Stones',
    area: 'Shinra HQ (49F & Entrance) · Sector 8 Fountain Plaza · LOVELESS Avenue',
    cutoffWarning:
      'All Midgar NPCs introduced here stay available until the End of Chapter 7 PONR (PSP Ch. 8), but unlocking M1-2-1, M8-2-1..6, and the first 3 Fan Clubs right now prevents Ch. 7 backlogs and earns early utility Materia.',
    editionDelta: {
      reunionHd:
        'Chapter 2 (PSP Ch. 3). Tseng Air Strike DMW unlocks automatically; Save Points fully heal HP/MP/AP and mission unlock notifications pop immediately.',
      psp2007:
        'Chapter 3. Free full heal + Raise comes from the female employee near the Shinra Building Entrance stairs (note: removes temporary Break HP/MP/AP).',
    },
    tags: ['Base Story', 'Midgar PONR (Ch. 7)'],
    summary:
      'Grab Thunder from Locker #6, sweep Sector 8 Fountain & LOVELESS Avenue to join the first 3 Fan Clubs and unlock M1-2-1, then return to Shinra HQ 49F Materia Room to accept and turn in all 6 Mako Stones (M8-2-1..6).',
    steps: [
      'Briefing Room Locker #6 (DO NOT talk to Tseng yet!): Before leaving 49F, open Supply Pod / Locker #6 for Thunder Materia, then exit the Briefing Room door—Kunsel escorts you out to Sector 8 Fountain Plaza.',
      'Sector 8 Fountain Plaza — First 2 Fan Clubs: Walk south of the central fountain to the three women. Speak to the Genesis Fan to join Red Leather and the Angeal Fan directly beside her to join Keepers of Honor (the Sephiroth Fan club cannot be joined until Ch. 5).',
      'LOVELESS Avenue: Take the north exit from Fountain Plaza. Go straight into the north alley beside Goblins Bar and accept the Genesis Fan’s invitation to the LOVELESS Study Group. Then speak to the Security Officer in the southeast corner to unlock M1-2-1: Challenge from Security.',
      'Craftsman Monthly: Clear M1-2-1 through M1-2-6 from a save point and report back to the same officer before leaving Midgar in Chapter 7. For the Guard Spider in the last mission, use Thunder or attack from behind and roll away when it charges EM Field.',
      'Shinra Building Entrance & 49F Materia Room: Return west into Shinra HQ Entrance. Optional: talk to the woman near the stairs (1st option) for a free full HP/MP/AP heal + Raise status. Go through the north doors, ride the elevator to 49F SOLDIER Floor, and enter the MATERIA ROOM on the west side (left of the Save Point). Speak to the Researcher inside to unlock M8-2-1..6.',
      'Exact M8-2 Mako Stone Turn-In Ledger (Pick 1st option EVERY time or you forfeit the reward!): Clear M8-2-1 through M8-2-6 and hand each stone back to the Materia Room Researcher -> SPR Mako Stone = Esuna · VIT Mako Stone = Poison · MAG Mako Stone = Silence · HP Mako Stone = Silence Blade · ATK Mako Stone = Gravity · LCK Mako Stone = Regen -> unlocks Master Mako Stone Miner! (Tip: M8-2-6 Bee Swarm has huge VIT—use Fire/Fira and Barrier, or finish M8-2-5..6 once stronger before Ch. 7 ends.)',
      'Recommended Optional Prep & Departure: Clearing M1-2-1 awards Shinra Alpha (+40 VIT), M4-1-5 holds Barrier Materia, and M6-3-4 holds Crystal Gloves (+20 ATK/MAG + ailment protection). When ready to deploy to Banora, return to 49F Briefing Room and tell Tseng "I\'m ready."',
    ],
    pickups: [
      {
        id: 'pk-ch2-three-clubs',
        name: 'Join Red Leather, Keepers of Honor & LOVELESS Study Group',
        location: 'Sector 8 Fountain Plaza (south) & LOVELESS Avenue (north alley)',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch2-m1-2-1',
        name: 'Unlock M1-2-1 (Craftsman Monthly chain — clear M1-2-1..6 & report back)',
        location: 'Shinra Captain — SE Sector 8 LOVELESS Avenue',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch2-m8-2-1',
        name: 'Unlock M8-2-1..6 -> Turn in 6 Stones (Esuna/Poison/Silence/Silence Blade/Gravity/Regen)',
        location: 'Researcher — Shinra HQ 49F Materia Room (Master Mako Stone Miner)',
        missable: true,
        category: 'mission-unlock',
      },
    ],
    inlineEnemies: [],
    storyModeEssential: false,
  },
  {
    id: 'wt-04-ch2-banora',
    order: 4,
    chapterId: 'ch2',
    chapterLabel: "Ch. 2: We're Not Monsters",
    title: 'Banora Village, 5 Lifestream Spots, 10 Shells & Bahamut',
    area: 'Banora Apple Orchard · Banora Village · Banora Factory',
    cutoffWarning:
      "PERMANENT MISSABLE: Examine ALL 5 glowing Lifestream spots BEFORE entering Banora Factory (otherwise they will not spawn during the escape!), slice 10/10 shells (Slicin' SOLDIER) for the max 45s Reunion timer (60s PSP), and collect all 5 items before entering Angeal's house (Banora Treasures)!",
    editionDelta: {
      reunionHd:
        'Chapter 2 (PSP Ch. 3). Perfect 10/10 shell slicing grants a 45-second escape countdown (fewer cuts reduce both time & Gil), blue lock-on reticles mark slash timing, and Bahamut HP is 11,740 with an interruptible Megaflare Ability Gauge.',
      psp2007:
        'Chapter 3. Perfect 10/10 shell slicing grants 60 seconds (scales 20s..60s from 0..10 cuts; 0..1,500 Gil); Save Points do not auto-heal, and Bahamut has 8,740 HP.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Defeat Guard Spider in Banora Apple Orchard, preregister all 5 Lifestream spots across the village and cliff, clear Heli Gunner inside Banora Factory, slice 10/10 incoming shells, sprint the optimal 5-spot collection loop, and defeat Bahamut.',
    steps: [
      'Apple Orchard & Guard Spider: Defeat the opening 2 G Assassins (720 HP), follow the orchard path to the Save Point, equip Thunder, and defeat Guard Spider (7,225 HP; Weak Thunder; dodge piercing Robot Claw, EM Field, and Stop-inflicting Spider Web while flanking its slow chassis). Loot chest X-Potion near the gate and join Tseng.',
      'Banora Village — Preregister Lifestream Spots #1–#3 & Village Chests: Immediately left of Tseng at village entry, loot chest Hi-Potion. Enter the square (chest Remedy sits behind the left house; skip knocking on random doors unless you want Blood Taste 914 HP fights). EXAMINE all 3 village glowing spots now: Spot #1 by the house opposite/left of Angeal\'s house (Phoenix Down) · Spot #2 beside the village well (Ether) · Spot #3 right outside Angeal\'s southern house (Elixir).',
      'Angeal\'s House & Cliffside Spots #4–#5: Enter Angeal\'s house for the cutscene with Gillian, loot the indoor chest for 5 Gil, and exit to defeat 3 G Assassins. Advance to the fork and EXAMINE Spot #4 next to the crates at the intersection (Soma). Do NOT take the left shortcut straight to the factory yet (Tseng scolds you)—take the EAST cliff path instead! Loot chests Hi-Potion and MP Up (hug left wall), EXAMINE Spot #5 on the cliff rock left of Tseng (X-Potion), then speak to Tseng to enter the factory.',
      'Banora Factory Route & Heli Gunner (No Map!): Defeat 3 G Assassins upon entry. Rotate camera and take the narrow walkway to chest 500 Gil, then equip Thunder before descending the stairs into Heli Gunner (1,850 HP, Weak Thunder—nuke it first!) + 7 G Assassins. After the fight, grab chest Elixir in the upper-left corner under the stairs and chest Remedy along Tseng\'s path. Watch the Genesis cutscene, then MAKE A MANUAL SAVE at the Factory Save Point BEFORE exiting!',
      "Factory Exit & 10-Shell Minigame (Slicin' SOLDIER): Outside the factory door, rotate right for chest Bronze Armlet and left for chest X-Potion, then run down the valley to trigger the bombardment. Slash each shell as it flashes red / the blue lock-on reticle appears (Reunion) or the fuse pings (PSP). 10TH SHELL TWIST: the camera shifts behind the final missile—wait for the blue reticle (Reunion) or watch its ground shadow slow near Zack's feet (~1.5s after launch sound)! 10/10 awards 1,500 Gil + maximum 45s countdown in Reunion (60s in PSP); every missed shell cuts BOTH time and Gil—reload immediately if you miss one!",
      "Timed Return Sprint (Banora Treasures): When the countdown starts after shell #10, collect the Soma at the crate junction (Spot #4). Take the eastern uphill branch toward Tseng’s lookout for the X-Potion (Spot #5), then return to the crates and continue to the village. Collect the Phoenix Down by the opposite house (Spot #1), the Ether by the well (Spot #2), and the Elixir outside Angeal’s house (Spot #3), in that order. Enter Angeal’s house only after collecting all five and before time runs out.",
      'Cliffside Finale — Bahamut: Save outside/before triggering the final house scene, equip Barrier + Thunder/Blizzard, and defeat Bahamut (11,740 HP Reunion / 8,740 PSP) to conclude Chapter 2.',
    ],
    pickups: [
      {
        id: 'pk-ch2-slicin-soldier',
        name: "Slicin' SOLDIER (10/10 Incoming Shells -> 1,500 Gil & Max Timer)",
        location: 'Banora Factory Exit Airstrike (reload Factory Save if even 1 misses!)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch2-banora-treasures',
        name: 'Banora Treasures (5 Lifestream Spots: Soma/X-Potion/Ether/Elixir/Phoenix Down)',
        location: 'Preregister BEFORE factory -> collect ALL 5 in 45s Reunion (60s PSP) after 10/10 shells',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Guard Spider', 'Bahamut'],
    boss: {
      name: 'Bahamut',
      hpNote: '11,740 HP Reunion Normal (8,740 HP PSP Normal)',
      weaknesses: 'None',
      abilityGaugeTip:
        'Dump Thunder/Blizzard spells and stored Limit Breaks into its Megaflare Ability Gauge to slash damage (Reunion).',
      strategy: [
        'Activate Barrier early. Dodge or guard its airborne Jump shockwave, land 3 slashes, dodge the left-arm counter to its rear for 3 back-crits, and repeat.',
        'Keep Thunder or Blizzard ready to punish Bahamut whenever it perches on the outer cliff ledges to cast Lightning Bolt.',
        'Megaflare is Gravity-based (~62.5% current HP, cannot KO outright)—break its Ability Gauge in Reunion and heal immediately afterward.',
      ],
      rewards: "We're Not Monsters (Bronze) · Force Bracelet (rare) · 280 Gil",
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-05-ch3-shinra-hq',
    order: 5,
    chapterId: 'ch3',
    chapterLabel: 'Ch. 3: Angels Dream of One Thing',
    title: 'SOLDIER 1st Class, Shinra Assault (5 Rescues) & Mako Reactor 5',
    area: 'Shinra HQ 49F · Sector 8 · LOVELESS Avenue · Mako Reactor 5',
    cutoffWarning:
      "PERMANENT MISSABLE: During the elevator stop, choose 'Get off and look around' and save ALL 5 NPC groups (3 on 49F SOLDIER Floor + 2 on LOVELESS Ave) for Everyone's Hero! Mako Reactor 5 closes Chapter 3—bring Poison/Silence protection!",
    editionDelta: {
      reunionHd:
        'Chapter 3 (PSP Ch. 4). Materia Fusion unlocks upon promotion; G Eraser HP is 11,900 (PSP 8,400); Pile/Cutter/Shot Machine HP is 11,253 / 10,780 / 9,658.',
      psp2007:
        'Chapter 4. Same full Shinra HQ Assault -> LOVELESS Ave -> Mako Reactor 5 sequence. G Eraser has 8,400 HP and drops Barrier; Pile/Cutter/Shot have 10,230 / 9,800 / 8,780 HP.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar PONR (Ch. 7)'],
    summary:
      'Loot Locker #6, clear Hojo 4 VR trials, unlock M7-1-1 & M2-1-1/2, earn SOLDIER 1st Class promotion + Materia Fusion, rescue all 5 NPC groups during the Shinra HQ assault, defeat G Eraser for Research Dept. QMC, and navigate Mako Reactor 5 to beat Pile, Cutter & Shot Machine.',
    steps: [
      'Pre-Promotion Sweep (49F & Sector 8): Open Briefing Room Locker #6 for Star Pendant, and talk to the SOLDIER 3rd Class inside the Briefing Room to unlock M7-1-1 (clear M7-1-1..6 & report back before end of Ch. 7 for Premium Tires). Walk past the Infantryman outside the Training Room and complete all 4 VR Data trials for Hojo (1: 2 Wutai Privates + 1 Foulander · 2: 3 Guard Hounds · 3: 2 Blood Tastes · 4: Experiment No. 88, 9,999 HP, Weak 200% Thunder—spam Thundara from rear!) -> First-Rate SOLDIER.',
      'Sector 8 & LOVELESS Ave Unlocks: Head out to Fountain Plaza, talk to the Genesis & Angeal Fans (newsletters), then climb the SE stairs to the upper platform man for M2-1-1. Walk north onto LOVELESS Avenue and speak to the lady in gray near the entrance for M2-1-2 (plus alley Genesis Fan for newsletter).',
      'Promotion & Materia Fusion: Ride the elevator to the Director\'s Office to become SOLDIER 1st Class (+2 Materia slots = 6 total, Materia Fusion, SP Convert, free Fire & Blizzard). Fuse any two Materia immediately for Got Materia Fusion Down, then return to the Director\'s Office to trigger the Genesis assault.',
      'Shinra HQ Assault — 49F Rescues #1–#3 (CRITICAL): On the elevator down, select "Get off and look around"! Rescue #1: clear 3 Red Saucer Is right outside the elevator (Researcher). Rescue #2: go west hallway to save the injured SOLDIER 3rd Class from 4 Red Saucer Is -> Ether. Rescue #3: enter Training Room, defeat 6 Red Saucer Is (keep your back against a wall), and pick "I won\'t tell anyone" with the 2 employees -> 5,000 Gil!',
      'Shinra Entrance Gauntlet & LOVELESS Ave Rescues #4–#5: Save on 49F, equip Barrier + Gravity, and take the elevator to Entrance: clear 1 Sweeper + 1 G Avenger, then 4 back-to-back waves (2 Sweepers + 2 G Avengers -> 5 Red Saucer Is -> 3 G Avengers + 2 Red Saucer Is -> 4 Sweepers; keep HP full). Cissnei DMW unlocks at Fountain Plaza! Save, enter LOVELESS Avenue, and finish Rescue #4 (left civilian man: 1 Sweeper + 1 G Avenger -> Earrings) and Rescue #5 (right mother & child: 1 Sweeper + 2 Red Saucer Is -> Amulet) -> Everyone\'s Hero!',
      'LOVELESS Avenue, G Eraser: Bring Barrier and Poison. Attack from behind to stagger him; get clear of his Combo Attack to avoid Stun. Heal before Scorcher. On PSP he drops Barrier; Cissnei gives you the Research Dept. QMC address after the fight. Stock up here if needed before the reactor.',
      'Mako Reactor 5, lower walkway: Save, advance into the A-Sahagin fight (roll when it lands Jump), then turn back after the cutscene. Approaching the ladder left of the save point delivers the Treasure Princess mail and opens M8-4-1. Descend the ladder and take the right passage down a second ladder. Open the Hi-Potion and Shinra Alpha chests on either side of the generator and turn its valve to open the far door.',
      'Mako Reactor 5, upper walkway: Climb back up one ladder. Take the other catwalk, turn the valve that lowers a ladder and climb it. Continue past Sephiroth to the far valve to lower the bridge back to the save point. Go down the ladder beside this valve and follow the long walkway to Sephiroth and the opened door. Use ranged magic on A-Ahrimans if they hover off the catwalk.',
      'Secret Facility: Examine the three files at the cot near Sephiroth, the control panel left of the save point, and the floodlight by the stairs. Save, then speak to Sephiroth to start the chase.',
      'Plate Interior: Chase Hollander into the first room to the north and check behind the door. Step back into the corridor and turn left to fight three G Avengers. At the next fork, check the right dead end for Hi-Potion ×2. Follow the main path and open MAG Up beside the boxes on the right before the two A-Sahagins at the north bottleneck.',
      'Outer Section: Turn left for the Circlet chest, then head south to save. Equip Barrier, ranged magic and Poison/Silence protection before going past the save point to the Pile, Cutter and Shot Machine fight.',
    ],
    pickups: [
      {
        id: 'pk-ch3-first-rate',
        name: 'First-Rate SOLDIER (4 VR Trials incl. Experiment No. 88)',
        location: 'Shinra HQ 49F Training Room — Hojo (avail. Ch. 3–7)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch3-m7-1-1',
        name: 'Unlock M7-1-1 (Premium Tires chain — clear M7-1-1..6 & report back)',
        location: 'SOLDIER 3rd Class — Shinra HQ 49F Briefing Room',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch3-m2-1-1-2',
        name: 'Unlock M2-1-1 & M2-1-2 (Monster Research chain)',
        location: 'Sector 8 Fountain SE upper stairs man & LOVELESS Ave gray-dress lady',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch3-qmc-shop',
        name: 'Research Dept. QMC Shop',
        location: 'Given by Cissnei on LOVELESS Avenue after G Eraser',
        category: 'shop-unlock',
      },
      {
        id: 'pk-ch3-everyones-hero',
        name: "Everyone's Hero (Rescue All 5 NPC Groups)",
        location: 'Elevator -> "Get off and look around": 3 on 49F SOLDIER Floor + 2 on LOVELESS Ave',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Experiment No. 88', 'G Eraser', 'Pile, Cutter & Shot Machine'],
    inlineShops: [
      {
        shopName: 'Research Dept. QMC',
        unlockNote: 'Story unlock from Cissnei on LOVELESS Avenue after defeating G Eraser.',
        items: [
          { name: 'Fire / Blizzard / Thunder / Cure / Libra', price: '1,000 Gil', note: 'Buy Libra for stat fusion' },
          { name: 'Esuna', price: '3,000 Gil' },
          { name: 'Star Pendant / White Cape / Headband', price: '3,000 Gil' },
        ],
      },
    ],
    boss: {
      name: 'Pile, Cutter & Shot Machine',
      hpNote: 'Pile 11,253 · Cutter 10,780 · Shot 9,658 Reunion (PSP: 10,230 / 9,800 / 8,780)',
      weaknesses: 'Pile: Ice (Reunion) · Cutter: Thunder (Reunion) · All immune: Gravity & ailments',
      abilityGaugeTip:
        'Stay behind one machine at a time and interrupt charges with Thunder/Ice spells or stored Limit Breaks.',
      strategy: [
        'Cast Barrier immediately and equip Poison + Silence protection (Star Pendant + White Cape, or Crystal Gloves from M6-3-4).',
        'Kill Shot Machine FIRST to eliminate VIT-piercing Missiles and Silence Gas, which cause the highest chip pressure.',
        'Burn down blue Pile Machine second (dodging its linear Gravity Partisan charge), then flank yellow Cutter Machine last (watch Stun Chainsaw and Poison Gas).',
      ],
      rewards: 'Angels Dream of One Thing (Bronze) · Power Wrist, Shinra Alpha & Chocobo Armlet',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-06-ch4-slums',
    order: 6,
    chapterId: 'ch4',
    chapterLabel: 'Ch. 4: Where Did Everyone Go?',
    title: 'Sector 5 Slums, Aerith Affection Ledger & Market Minigames',
    area: 'Sector 5 Slums Church · Street · Market · Sector 6 Park',
    cutoffWarning:
      'Good Match For Aerith is decided when you exit Sector 5 Market toward the highway in Chapter 4. Build affection before leaving: the wallet route gives 60, and three perfect blends give another 15. The three standalone Market minigames remain available until the Chapter 7 departure.',
    editionDelta: {
      reunionHd:
        'Chapter 4 (PSP Ch. 5). Godlike (Bronze) requires collecting 20 materia in under 14 seconds (<=13s) here—NOT the Hard Mode trophy! M7-2-1/2/5 unlock Item Fusion + 3rd & 4th Accessory slots right here.',
      psp2007:
        'Chapter 5. Materia Collector top tier is <=23 seconds (100 Gil +5 affection) on PSP.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar PONR (Ch. 7)'],
    summary:
      'Wake in Sector 5 Church, unlock Item Fusion & Accessory Slots 3–4 (M7-2), execute the exact +60 Aerith affection wallet-hunt ledger, clear all three Market minigames (Master Blender, Bingo!, counter-clockwise Godlike), secure Bruno approval + Steal Materia, and unlock M2-1-3 & M2-1-4.',
    steps: [
      'Sector 5 Church Setup & Huge Mission Power Spike: Aerith Healing Wave DMW unlocks! Rotate camera clockwise for corner chest Ether ×2, then Save. Recommended detours unlocked right now: M7-2-1 (Item Fusion Tome — lets you fuse items for stat boosts!), M7-2-2 (Keychain — 3rd Accessory Slot!), and M7-2-5 (Backpack — 4th Accessory Slot!).',
      'Church Entrance -> Sector 5 Street: Exit with Aerith, defeat 2 Hedgehog Pies (1,512 HP, Immune Fire), then on Sector 5 Street speak to the girl near the eastern wall hole to unlock M2-1-4. Enter the south Market gate—a boy steals Zack\'s wallet!',
      'Wallet hunt, shops (+30): Try the south gate first. Then speak to all three clerks: the accessory shop in the southwest, Item World on the west side, and Shopping Paradise in the northeast. Each adds 10 affection and contributes a thank-you item after you recover the wallet.',
      'Wallet hunt, residents (+20): Choose "Wait a little longer" ten times with the girl in the southeast (+1 each). Give the boy in the northwest five Potions (+2 each); this also cuts his game entry fee from 100 to 50 Gil.',
      'Wallet hunt, Aerith (+10): She appears in the north after you talk to three people, but finish all the interactions above first. Speak to her and make a loop around the market. When you corner the thief, choose the second option, "I\'ll go buy the medicine for you." The first option gives only +5.',
      'Recover Wallet & Unlock M2-1-3: Exit north to Slum Street, head to the eastern hole, and defeat 3 Worms (3,300 HP; Stop-inflicting Thread—use Gravity/crits). Back in Market (60 affection locked in!), speak to the SE girl to unlock M2-1-3, then SAVE!',
      'Perfume, Shopping Paradise: Note the requested total. Drip = 1, DripDrip = 2, Splash! = 10. Stop on the cue that brings the total to the requested number; do not wait for another sound. One exact blend earns Master Blender and +5 affection. Errors of 1–2 drops give +3, 3–4 give +1 and 5 or more cost 1. Aim for three exact blends to add 15 points, or two plus the top materia-collection result.',
      'Bingo!, northwest boy: Pay the entry fee (50 Gil after giving five Potions). Ask Aerith for her guesses: the 60-point route above is over 50 and narrows her list to two. Pay another 50 Gil for the boy’s three-number hint. Pick the number on both lists. If the lists overlap in more than one place, try again or raise affection first. Bingo! gives a prize, not affection; an incorrect guess gives a Tissue.',
      'Materia pickup, Item World: Sprint and tap Interact repeatedly. From the west start, zigzag along the southern edge past the station exit, run north past the save point, then zigzag west across the north side. Grab the last orb near the northwest corner and return to the clerk to stop the clock. Reunion Godlike needs under 14s; the equivalent top PSP reward needs 23s or less. The top tier gives 100 Gil and +5 affection.',
      'Claim Market Rewards, Park Date & Bruno Approval: Speak to the SW Accessory Shop clerk to collect your promised Soma, Hi-Potion & Remedy -> proceed to Sector 6 Park date -> return to Market and exit SOUTH ("I\'m ready!"). Bruno declares you and Aerith "make a good couple" (Good Match For Aerith!) and hands you STEAL MATERIA—EQUIP STEAL IMMEDIATELY for Stop 07!',
    ],
    pickups: [
      {
        id: 'pk-ch4-master-blender',
        name: 'Master Blender (one perfect perfume; repeat for +5 affection per blend)',
        location: 'Sector 5 Slums Market — NE Shopping Paradise',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-bingo',
        name: 'Bingo! (51+ Affection -> Aerith 2-Number Hint + Boy 50-Gil Hint Overlap)',
        location: 'Sector 5 Slums Market — NW Boy (50 Gil fee after giving 5 Potions)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-godlike',
        name: 'Godlike (collect 20 materia and report back in under 14s in Reunion)',
        location: 'Sector 5 Slums Market — W Item World (+5 Affection)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-good-match',
        name: 'Good Match For Aerith (75+ Hidden Affection -> Bruno "Good Couple" Line)',
        location: 'Exit Sector 5 Market south to Bruno after wallet ledger + minigames (Ch. 4 ONLY!)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-m2-1-3-4',
        name: 'Unlock M2-1-3 & M2-1-4',
        location: 'SE Sector 5 Market girl (post-wallet) & Sector 5 Street hole girl',
        missable: true,
        category: 'mission-unlock',
      },
    ],
    inlineEnemies: [],
    storyModeEssential: true,
  },
  {
    id: 'wt-07-ch4-hojo',
    order: 7,
    chapterId: 'ch4',
    chapterLabel: 'Ch. 4: Where Did Everyone Go?',
    title: "Sector 0 Highway, Hojo's Lab, 67F 6-Cell Raid & Bahamut Fury",
    area: 'Sector 0 Highway · Shinra Building 67F Sample Storage & Fusion Chamber',
    cutoffWarning:
      'PERMANENT MISSABLE: EQUIP STEAL Materia BEFORE pressing the 67F switch for Cell Raider (steal 6 Jail Cell Keys & loot all 18 chests across 6 cells in 3 min), nail 100% on the east Mako Recovery Unit, and ace Hojo 3-question quiz BEFORE telling Hojo you are ready!',
    editionDelta: {
      reunionHd:
        'Chapter 4 (PSP Ch. 5). Bahamut Fury HP is 16,000 Normal / 24,000 Hard, halves Fire/Ice/Thunder, and features an Exaflare Ability Gauge you can damage to weaken its nuke.',
      psp2007:
        'Chapter 5. Bahamut Fury has 18,000 HP Normal and drops Thundara.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Fight through the 4-wave Sector 0 Highway ambush and semi-boss G Warrior, loot Sample Storage, clear all 4 Fusion Chamber devices (incl. Precise Restoration, Of Significant Worth & 18-chest 67F Cell Raider), and defeat Bahamut Fury.',
    steps: [
      'Sector 0 Highway (Aerith DMW ×5 — No Map): Save immediately! Equip Steal, Barrier, and Fire/Silence protection (Flame Armlet / White Cape / Crystal Gloves). Clear 4 continuous waves: 1) 3 G Assailants (2,040 HP; Knife Toss) -> 2) 2 Moth Slashers (3,500 HP; dodge piercing Drill) -> 3) 6 G Assailants (keep Barrier up) -> 4) Semi-boss G Warrior (8,290 HP; Steal Venom/Mute Shock; dodge Stun Twin Kick, Fira & Silence; strike 2–3× from behind).',
      'Shinra Building 67F -> Sample Storage -> Fusion Chamber: Save on 67F (all detention cells are locked for now). Clear the one-time fixed hallway encounters west into Sample Storage, loot BOTH chests for X-Potion and Remedy, and ride the elevator up to the Fusion Chamber. Speak to Hojo to unlock all 4 lab devices—if you speak to him again early, choose "Maybe not..." until all 4 are complete!',
      'Device #1 (West Computer — Experimental Materia Test): Choose "You have to touch!" to battle 3 Worms with a temporary unique loadout (Proto Spellblade, Cura, HP/MP/AP Turbo). Win or lose, you return fully healed!',
      'Device #2 (East Computer — Mako Recovery Unit -> Precise Restoration): Counts down 5 -> 4 -> 3, then hides the remaining numbers. Count steadily in your head and press confirm at EXACT 0s (5.0s elapsed) for 100% / 100 SP! (The ~2s press animation afterward does not penalize timing; retry freely on the spot without reloading if you get 60 SP or less.)',
      'Device #3 (Central Sample Tube — Hojo Quiz -> Of Significant Worth, 1,000 SP): Answer exact best options: 1) "A SOLDIER operative like Sephiroth" (300 SP) -> 2) "State-of-the-art science and technology" (400 SP) -> 3) "A person unafraid to challenge Shinra" (300 SP).',
      'Device #4 (Central Bridge Switch — 67F Cell Raider): SAVE FIRST and verify STEAL Materia is equipped! Press the switch ("Push a button.") to start a 3-minute countdown (timer PAUSES during combat and in menus—heal only from the menu!). Ride down to 67F, hunt all 6 roaming Experiment No. 97 (2,203 HP; 3 in east hall, 1 center, 2 inside north cellblock), and STEAL a Jail Cell Key from every single one BEFORE killing it!',
      '67F cells, west row from the entrance: Cell 1 has Ether, Silence and ATK Up. Cell 2 has Cure, 2,000 Gil and 500 Gil. Cell 3 at the far end has Potion, HP Up and Blizzard.',
      '67F cells, east row from the far end back toward the entrance: Cell 4 has Hi-Potion, 2 Gil and Remedy. Cell 5 has Fire, Potion and Hi-Potion. Cell 6 has Soma, Thunder and 3,000 Gil. After all 18 chests, exit west and return to Hojo before 0:00 for Cell Raider.',
      'Chapter 4 Finale — Bahamut Fury: Save, equip HP Up + Regen + Barrier + Cura/Ethers, then talk to Hojo ("Of course I am!") to face Bahamut Fury and close Chapter 4.',
    ],
    pickups: [
      {
        id: 'pk-ch4-precise-restoration',
        name: 'Precise Restoration (100% / 100 SP on East Mako Recovery Unit)',
        location: "Shinra HQ 67F Fusion Chamber — counts 5->4->3, press confirm at exact 0s (5.0s)",
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-significant-worth',
        name: 'Of Significant Worth (Hojo 3-Question Quiz — 1,000 SP)',
        location: 'Shinra HQ 67F Fusion Chamber Pod (Sephiroth / Science & Tech / Challenge Shinra)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-cell-raider',
        name: 'Cell Raider (Steal 6 Keys from Experiment No. 97 & Loot All 6 Cells / 18 Chests)',
        location: 'Shinra HQ 67F Sample Room — 3-Min Timer (EQUIP STEAL BEFORE SWITCH!)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['G Warrior', 'Bahamut Fury'],
    boss: {
      name: 'Bahamut Fury',
      hpNote: '16,000 HP Normal / 24,000 Hard Reunion (PSP Normal: 18,000 HP)',
      weaknesses: 'Halves: Fire, Ice, Thunder (Reunion) · Always faces Zack (no back-crits)',
      abilityGaugeTip:
        'Burst its Exaflare Ability Gauge with Assault Twister, physical combos, and stored Limit Breaks to cut blast damage (Reunion).',
      strategy: [
        'Cast Regen and Barrier immediately—Aerith DMW is at ×5 here, giving frequent Healing Wave procs.',
        'Do not chase its rear because Bahamut Fury continuously pivots to face Zack; dodge its telegraphed 2-second windup Claw swipes and long-charge Cluster Sphere.',
        'Hold Guard while it turns invincible during Hexafang, then heal HP/MP/AP with Cura/Potion + Ether immediately after Gravity-based Exaflare hits.',
      ],
      rewards: 'Where Did Everyone Go? (Bronze) · PSP story drop: Thundara',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-08-ch5-midgar',
    order: 8,
    chapterId: 'ch5',
    chapterLabel: 'Ch. 5: Protect Your SOLDIER Honor',
    title: 'Midgar Power Sweep: Squats, 6 Spies, Silver Elite & Reporter',
    area: 'Shinra HQ (49F, Entrance & Exhibit Room) · Sector 8 · Sector 5 · Sector 6 Park',
    cutoffWarning:
      'CRITICAL MAIL MISSABLE: Speak to the Reporter along the SE narrow path at Sector 8 Fountain and choose "Let him go." (NEVER report him!) or Mail Completionist is permanently broken!',
    editionDelta: {
      reunionHd:
        'Chapter 5 (PSP Ch. 6). Completing all Midgar unlocks right now keeps Ch. 7 PONR cleanup effortless; controller rumble helps time the Squat rhythm.',
      psp2007: 'Chapter 6.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar PONR (Ch. 7)'],
    summary:
      'Grab Fira from Locker #6, master the 4-tier Shinra Squats challenge for all 4 Cool Wagon parts, unlock M6-2-1 & M2-1-5/6, let the Sector 8 Reporter go, catch all 6 Wutai Spies in strict sequential order (with Spy #3 elevator spawn trick), and join The Silver Elite.',
    steps: [
      '49F Briefing Room: Open Supply Pod / Locker #6 for Fira Materia! If you already cleared M7-1-1..6, speak to the SOLDIER 3rd Class here to claim Premium Tires.',
      'Training Room, squats: Speak to the far-end researcher. Use the on-screen squat button (Triangle on Reunion PlayStation; X on PSP). Speed 1: hands line up with feet. Speed 2: hands line up with the sword. Speed 3: arms are furthest back. Speed 4: press as soon as Zack ducks. Every five consecutive squats speeds him up, and a mistimed input resets the rhythm.',
      'Squat prizes: Beat Infantryman with 21 (Shinra Lunch Cart Specs), Captain with 29 (Shinra Ceramic), SOLDIER 3rd Class with 41 (Shinra Treads), and SOLDIER 2nd Class with 52 (Shinra Solder and the trophy). All four parts go into the Cool Wagon.',
      'Shinra HQ Entrance: At 1F reception, speak to the City Planning Executive to unlock M6-2-1. The chain rewards the Sector 8, 5 and 6 shops at M6-2-1, M6-2-3 and M6-2-6 respectively, with Shop News mail. At the 2F elevators, speak to the trooper for M2-1-5.',
      'Exhibit Room: Once you have cleared M2-1-1 through M2-1-5, use the door by reception and speak to the researcher in front of the world map to unlock M2-1-6. Clear that mission and return to him for Mythril Tools before the Chapter 7 departure.',
      'Sector 8 Fountain Plaza — Reporter Mail (DO NOT REPORT!): Exit to Fountain Plaza, follow the SE narrow path / stairs to the hiding Reporter, and select 2nd option "Let him go." to secure the Reporter mail sender!',
      'Spy hunt, setup and spies 1–2: Take Fountain’s north exit, talk to the alley Genesis Fan for mail and accept the hunt from SOLDIER 2nd Class. Speak three times to each spy, in order. Spy 1 is the man pacing near the northwest LOVELESS theater (M4-3-1). For spy 2, go back through Fountain’s east stairs and Sector 1 Station to Sector 5 Market; look for the trooper by the save point (M4-3-2).',
      'Spies 3–4: Retrace the station route to Shinra HQ and go up the Entrance stairs. Approach the 2F elevators, then back away until you hear the chime and the employee walks out; talk to him three times (M4-3-3). If he does not appear, ride the lift up and back to Entrance, then walk toward the stairs. Spy 4 is the woman talking to a man at the top of the Fountain’s east stairs (M4-3-4).',
      'Spies 5–6: Return to the Shinra Exhibit Room and talk three times to the employee facing the rocket (M4-3-5). Go back through the station to Sector 5 Market, leave north to Slum Street and take the east wall opening into Sector 6 Park. Talk three times to the boy in the cap for M4-3-6 and Walnut Wood. The Happy Turtle comes from clearing M4-3-6, not catching the spy alone.',
      'Sector 6 Slums Park — Join The Silver Elite: Before leaving the Park, walk north to the Sephiroth Fan and answer: 1) Masamune · 2) Super Nova · 3) His left hand.',
      'Optional Midgar Prep & Modeoheim Departure: Grab free Raise from the Shinra Entrance employee if desired, then walk to Sector 5 Slums — Church Entrance to trigger Tseng\'s helicopter deployment to Modeoheim (you will still return to Midgar in Ch. 7 before the hard PONR).',
    ],
    pickups: [
      {
        id: 'pk-ch5-squats',
        name: "Shinra's Squats Champion (21 / 29 / 41 / 52 Squats -> 4 Cool Wagon Parts)",
        location: 'Shinra HQ 49F Training Room — far-end researcher (avail. Ch. 5–7)',
        missable: true,
        category: 'wagon-part',
      },
      {
        id: 'pk-ch5-wutai-spies',
        name: "Wutai's Nemesis (6 Spies Strict Order -> M4-3-1..6 & Walnut Wood)",
        location: 'Start: SOLDIER 2nd Class on LOVELESS Ave (Spy #3: approach 2F elevator & back away!)',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch5-silver-elite',
        name: 'Join The Silver Elite (Masamune / Super Nova / His left hand)',
        location: 'Sector 6 Slums Park — north side (avail. Ch. 5–7)',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch5-reporter',
        name: 'Reporter Mail Sender — Choose "Let him go."!',
        location: 'Sector 8 Fountain Plaza — SE narrow path / stairs',
        missable: true,
        category: 'mail',
      },
      {
        id: 'pk-ch5-m2-m6-unlocks',
        name: 'Unlock M2-1-5 (2F Trooper), M2-1-6 (Exhibit Researcher post-2-1-1..5) & M6-2-1 (City Planning Exec)',
        location: 'Shinra HQ Entrance 1F/2F & Exhibit Room',
        missable: true,
        category: 'mission-unlock',
      },
    ],
    inlineEnemies: [],
    storyModeEssential: false,
  },
  {
    id: 'wt-09-ch5-modeoheim',
    order: 9,
    chapterId: 'ch5',
    chapterLabel: 'Ch. 5: Protect Your SOLDIER Honor',
    title: 'Modeo Ravine Stealth, Bathhouse & Snowfield Showdown',
    spoilerTitle: 'Modeo Ravine Stealth, Bathhouse & Ch. 5 Boss',
    area: 'Modeo Ravine · Mako Excavation Facility · Modeoheim Bathhouse',
    cutoffWarning:
      'Save before entering the Mako Excavation Facility exterior. A detection voids Master Infiltrator; being caught, getting too cold or leaving the infiltration area costs a treasure container. Reload your manual save if the attempt goes wrong.',
    editionDelta: {
      reunionHd:
        'Chapter 5 (PSP Ch. 6). Cloud Meteor Shots DMW & Genesis Apocalypse DMW unlock here; L1 crouches in blue cover zones and Boss Ability Gauge lets you disrupt Black Flurry & Unleashed Wrath.',
      psp2007:
        'Chapter 6. Hold Circle to crouch and tap X to squat for warmth; Dispel can be fused from Barrier + Poison beforehand.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Meet Cloud in Modeo Ravine, clear the exact 5-chest zero-detection stealth path into Mako Excavation Facility, defeat Genesis, collect all Bathhouse secrets (23 voicemails -> Power Wrist, Boiler Handle -> Lightning Armlet & Dispel) past A-Griffon, and face [[SPOILER:Ch. 5 Boss|Angeal Penance]].',
    steps: [
      'Modeo Ravine (No Minimap) & Cloud DMW: Follow East Ravine into Southwest Ravine to meet Cloud Strife (unlocks Cloud Meteor Shots DMW + ×5 boost). IMMEDIATELY turn around and backtrack all the way down the long path behind you for chest Gris-Gris Bag (blocks Curse—great vs Genesis!). Advance to North Ravine, optionally talk to Cloud (1st option) to preview patrol loops, descend to the Save Point, and MAKE A MANUAL SAVE!',
      'Infiltration, Power Attack and Stop: At the start, squat to warm up while the left guard walks away. Run left to the first chest (Power Attack), then retreat behind the blue crates and crouch. When he moves away again, follow along the left wall to the far corner chest (Stop). Squat behind cover as needed to stay above 26.0°C.',
      'Infiltration, Death: Wait in cover at the intersection until one guard heads left and the other two are off to the right. Follow the lone guard, cut across to the junk beside the chest and crouch until he turns away. Take Death, then follow the path past Sprint Shoes and Pearl Necklace to the facility door.',
      'Excavation Facility Interior & Boss Genesis (14,800 HP): Take the left stairs to the very bottom for chest X-Potion, backtrack to the Save Point, and equip Gris-Gris Bag (blocks Curse) + Poison immunity + Dispel + both physical and magic attacks. Ride the elevator down to face Genesis (Steal Elixir / ×2 rare; drops MBarrier; unlocks Genesis DMW): cast Barrier, strip his Null Physical (Defense) / Null Magic (Magic Defense) / Regen with Dispel (or swap attack types / Poison him), guard homing Black Feathers, and dodge Dark Energy.',
      'Modeoheim Village -> Bathhouse Entrance Secrets (23 Voicemails & Boiler Handle): Exit through the ice opening, Save, and loot 3 village chests: 3,000 Gil, MP Up, and Blizzara. Inside Bathhouse Entrance: turn immediately right for chest Hi-Potion; go downstairs to the wall phone with the blinking red light on the west wall and select 1st option repeatedly to listen to ALL 23 VOICEMAILS! Loot chest Ether nearby, then grab the newly spawned glowing orb across from it by the crates for Power Wrist! Go back upstairs and inspect the rubble on the left side of the path to pick up the Boiler Handle!',
      'Bathhouse Interior & Semi-Boss A-Griffon (9,850 HP): Advance to fight A-Griffon (fast Feather Shots, piercing Maser, Stun Pressure, Fira, Drain & Wall—rush behind to interrupt Wall with back-crits or Dispel; PSP drops Cura). Loot nearby chest Ether (ignore the hot-spring chest for now) and climb the stairs to check on Cloud & Tseng.',
      '2F Boiler Room -> Steam Valve -> Lightning Armlet & Dispel: Go downstairs and U-turn northwest UNDER the far stairs for chest Force Bracelet. Climb those stairs and insert the Boiler Handle on the valve to vent the steam! Drop back below the stairs to loot Lightning Armlet, then BACKTRACK to Bathhouse Interior and wade into the now-cooled hot spring for chest Dispel!',
      'Bathhouse 2F Hall — [[SPOILER:Ch. 5 Boss|Angeal Penance]]: Return to Boiler Room, pass through the hole beside the valve to the Save Point, EQUIP Lightning Armlet (or Thunder/Bolt Armlet from M7-2-3) + Dispel, and confront [[SPOILER:Ch. 5 Boss|Angeal Penance]] to close Chapter 5 and witness [[SPOILER:the Modeoheim finale|Angeal entrusting the Buster Sword and SOLDIER honor to Zack]].',
    ],
    pickups: [
      {
        id: 'pk-ch5-master-infiltrator',
        name: 'Master Infiltrator (Zero Detections & All 5 Chests: Power Attack/Stop/Death/Sprint Shoes/Pearl Necklace)',
        location: 'Modeo Ravine — Mako Excavation Facility (keep temp >26.0°C; reload if caught!)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Genesis', 'A-Griffon', 'Angeal Penance'],
    boss: {
      name: 'Angeal Penance',
      spoilerAlias: 'Ch. 5 Boss',
      hpNote: '27,800 HP Normal (79,890 Hard PSP) · Preceded by Genesis (14,800 HP)',
      weaknesses: 'None (Dispel buffs; Lightning/Thunder/Bolt Armlet counters rear Thunder of Envy)',
      abilityGaugeTip:
        'Unload Thundara/Firaga, physical combos, and stored Limit Breaks whenever Unleashed Wrath charges to shatter its Ability Gauge (Reunion).',
      strategy: [
        'Against Genesis first, equip Gris-Gris Bag against Black Flurry Curse, Dispel Defense/Magic Defense/Regen, and swap between melee & spells.',
        'Against [[SPOILER:Ch. 5 Boss|Angeal Penance]], equip the Boiler Room Lightning Armlet (or Thunder/Bolt Armlet) and stay directly behind its flanks: it defaults to Thunder of Envy from behind, which your armlet halves/nulls/absorbs while you chain back-crits.',
        'Cast Dispel immediately whenever it uses Defense of Lust (Barrier + MBarrier), expect End of Gluttony (~2,400–3,000 HP self-heal), heal after VIT-piercing Charge of Greed, and keep 3,000+ HP (or break the gauge) for SPR-piercing Unleashed Wrath (~2,400 dmg).',
      ],
      rewards: 'Protect Your SOLDIER Honor (Bronze) · Lightning Armlet (Steal: Bronze Armlet)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-10-ch6-junon',
    order: 10,
    chapterId: 'ch6',
    chapterLabel: 'Ch. 6: Did Genesis Really Die?',
    title: 'Buster Sword Battle Stance, Lower Junon, Tank & 12-Wave Gate Defense',
    area: 'Costa del Sol · Lower Junon Lv. 3 & 6 · Upper Junon Lv. 6 Gate',
    cutoffWarning:
      'PERMANENT MISSABLE: Intercept and defeat ALL 12 waves (30 enemies total) during Defense of the Junon Perimeter BEFORE any slip past the purple safety line for Immovable Object and MAG Up+!',
    editionDelta: {
      reunionHd:
        'Chapter 6 (PSP Ch. 7). REUNION EXCLUSIVE: Unlocks Buster Sword Battle Stance (Square+Cross / 10 AP: 80% Buster Guard, super armor, Strong Attack, Necrosmose) & Proficiency (0%->95%, max +0.57%/battle)! General Tank HP lowered to 22,860.',
      psp2007:
        'Chapter 7. No Battle Stance or Proficiency on PSP. General’s Tank has 26,860 HP on Normal (22,860 in Reunion).',
    },
    tags: ['Base Story', 'Permanent Missable', 'Reunion HD'],
    summary:
      'Fend off the Costa del Sol ambush, practice the Reunion-exclusive Buster Sword Battle Stance through Lower Junon Levels 3 & 6, destroy General Tank without triggering Eject!, and clear all 12 exact enemy waves at the Upper Junon security gate.',
    steps: [
      'Costa del Sol Beach Ambush: Defeat 13 G Divers (3,440 HP each; 3 active at once; dodge delayed 3rd shot and 4-hit Fin Kick) -> deploys to Junon with the Buster Sword equipped!',
      'Reunion Battle Stance: Press Square + Cross on PlayStation (X + A on Xbox, Y + B on Switch) for 10 AP. From stance, guard a hit, finish one enemy with a Strong Attack and finish another with Command Materia to build all three proficiency categories. The per-battle maximum is +0.57% (0.07%, 0.25%, 0.25%). Necrosmose restores MP/AP on kills after acquiring the Buster Sword.',
      'Lower Junon Level 3 -> Level 6 Chest Route: Defeat 2 G Troopers (2,030 HP) -> Save -> 2 G Troopers -> open right-side chest for 5,000 Gil -> clear 14 G Troopers (3 at a time) -> open 2 chests for Hi-Potion and Bronze Armlet -> take the west elevator to Level 6. Defeat G Blader (9,780 HP; Steal Drainra; Poison works) -> loot chest Drain -> clear 2 more G Blader/Trooper ambushes -> loot chest Chocobo Armlet -> open east gate (1 G Blader + 2 G Troopers) -> SAVE!',
      'Boss — General\'s Tank & 5 Support Machines: Equip Thundara/Thundaga + MBarrier/Barrier and open the gate to fight General\'s Tank (22,860 HP Reunion / 26,860 PSP). KEY TRICK: destroy 3–4 Support Machines (1,470 HP; fast non-elemental magic shots) to slash incoming damage, but LEAVE 1 SUPPORT MACHINE ALIVE so the Tank NEVER casts Eject! to respawn all 5!',
      'Central Tunnel Level 6 (Optional Cloud Scene): Before opening the east gate, speak to the infantryman leaning against the wall opposite the Save Point for an optional Cloud cameo, then SAVE and equip wide AoE attacks (Assault Twister+, Darkness, or Quake) before stepping onto Upper Junon Level 6.',
      'Defense of the Junon Perimeter — Exact 12-Wave Composition (30 Enemies Total -> Immovable Object): Stand near the purple evacuation boundary and collide with every advancing machine to halt it! Waves 1–3: Crazy Saws (2 -> 1 -> 2) · Waves 4–7: Metal Saucer Is (2 -> 2 -> 2 -> 2) · Waves 8–9: Metal Saucer Is (4 -> 4) · Waves 10–12: Mixed — (1 Crazy Saw + 2 MS I) -> (1 Crazy Saw + 2 MS I) -> (2 Crazy Saws + 1 MS I).',
      'Gate Defense Reward Tiers (STOP AFTER WAVE 12!): All 30/30 defeated = MAG Up+ + Immovable Object · 20–29 = Phoenix Down · <20 = None. DO NOT advance east to the Airport yet—immediately follow Stop 11\'s backtrack route for Cissnei!',
    ],
    pickups: [
      {
        id: 'pk-ch6-immovable-object',
        name: 'Immovable Object (All 12 Waves / 30 Junon Gate Enemies -> MAG Up+)',
        location: 'Upper Junon Level 6 Perimeter Gate (20–29 = Phoenix Down only)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ["General's Tank"],
    boss: {
      name: "General's Tank",
      hpNote: '22,860 HP Reunion / 89,154 Hard (PSP: 26,860 Normal) + 5 Support Machines',
      weaknesses: 'None (Thunder spells shred high-VIT chassis & Support Machines)',
      abilityGaugeTip:
        'Use Battle Stance Strong Attacks and Thundara/Thundaga to shatter its cannon Ability Gauge (Reunion).',
      strategy: [
        'Cast MBarrier (cuts Support Machine electric magic shots) and Barrier right away.',
        'Destroy 3–4 Support Machines immediately, then leave 1 alive so General\'s Tank never triggers Eject! to summon 5 fresh machines.',
        'Stay behind the Tank chassis (it cannot hit behind it) or hold 80% Buster Guard against VIT-piercing 203mm Cannon and Gatling Gun volleys while hammering it with Thunder or Strong Attacks.',
      ],
      rewards: 'Bronze Bangle / Bulletproof Vest (rare; PSP: Shinra Beta) · Steal: HP Mako Stone / Power Attack (rare)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-11-ch6-airport',
    order: 11,
    chapterId: 'ch6',
    chapterLabel: 'Ch. 6: Did Genesis Really Die?',
    title: 'CRITICAL Gondola Detour to Cissnei (Lv. 8 Chests) & Guard Scorpion',
    area: 'Upper Junon Level 6 -> Side Gondola (!) -> Upper Junon Level 8 -> Junon Airport',
    cutoffWarning:
      'CRITICAL PERMANENT MISSABLE: BEFORE entering Junon Airport, turn around and backtrack west to the side gondola/elevator marked (!) to meet Cissnei on Upper Junon Level 8! Skipping her permanently locks Zack Fan Club, Fan Club Aficionado, AND Mail Completionist!',
    editionDelta: {
      reunionHd:
        'Chapter 6 (PSP Ch. 7). Guard Scorpion HP raised to 52,180 Normal / 182,630 Hard; Buster Guard slashes Tail Laser by 80% and Ability Gauge can cancel/weaken it.',
      psp2007: 'Chapter 7. Guard Scorpion has 49,180 HP Normal and drops Vital Slash.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Backtrack down Upper Junon Level 6 to ride the (!) gondola up to Cissnei for the mandatory Zack Fan Club prerequisite, loot all three Level 8 chests, then advance to Junon Airport to defeat Guard Scorpion.',
    steps: [
      'After the defense, turn around and follow Upper Junon Level 6 back toward the Central Tunnel at the start of the road. Do not take the airport gate yet.',
      'Ride the Side Gondola (!) to Upper Junon Level 8: Before reaching the Central Tunnel doorway, look on the left side of the road for the elevator/gondola marked with a yellow exclamation icon (!). Ride it up to trigger the mandatory Cissnei cutscene (she sends "I\'ll give you a hint" mail shortly after and unlocks Zack Fan Club in Ch. 7!).',
      'Upper Junon Level 8 Chest Sweep: Before leaving Level 8, rotate your camera near the large gate for chest X-Potion ×5, then walk to the opposite end of Level 8 for chests Iron Bangle and Fire Armlet (avoid or clear G Blader / Crazy Saw randoms).',
      'Return to Junon Airport & Save: Ride the gondola back down to Level 6, run all the way east through the gate onto Junon Airport tarmac (Highwind in background), and SAVE! If you reached Guard Scorpion without meeting Cissnei, reload immediately—you cannot backtrack past the boss.',
      'Boss — Guard Scorpion: Equip Steal (for Shinra Alpha / rare Shinra Beta), Thundara/Thundaga, Barrier, and MBarrier, then ride the elevator to face Guard Scorpion (52,180 HP Reunion / 49,180 PSP) and close Chapter 6.',
    ],
    pickups: [
      {
        id: 'pk-ch6-cissnei-elevator',
        name: 'Backtrack West -> Ride (!) Gondola to Cissnei on Level 8 (Zack Fan Club Prereq!)',
        location: 'Upper Junon Lv. 6 -> Lv. 8 (plus X-Potion x5, Iron Bangle, Fire Armlet chests) — BEFORE Airport!',
        missable: true,
        category: 'fan-club',
      },
    ],
    inlineEnemies: ['Guard Scorpion'],
    boss: {
      name: 'Guard Scorpion',
      hpNote: '52,180 HP Normal / 182,630 Hard Reunion (PSP Normal: 49,180 HP)',
      weaknesses: 'None (Thunder spells & rear back-crits excel)',
      abilityGaugeTip:
        'Whenever Target Search primes the Tail Laser Ability Gauge, dump Thundara/Thundaga and Battle Stance hits to cancel or weaken it (Reunion).',
      strategy: [
        'Steal Shinra Alpha (or rare Shinra Beta) early in the fight for a strong defensive accessory.',
        'Stay directly behind its legs for Buster Sword Battle Stance back-attack critical hits—flanking also disrupts its Target Search lock-on.',
        'Keep Barrier + MBarrier active against Type-98 Cannon and EM Field; if Tail Laser (~1,750 SPR-piercing dmg) fires before you break the gauge, hold 80% Buster Guard.',
      ],
      rewards: 'Did Genesis Really Die? (Bronze) · Bulletproof Vest / Shinra Alpha (rare; PSP: Vital Slash)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-12-ch7-ponr',
    order: 12,
    chapterId: 'ch7',
    chapterLabel: 'Ch. 7: I May Abandon Shinra',
    title: 'FINAL MIDGAR SWEEP — POINT OF NO RETURN (Ordered Route)',
    area: 'Sector 5 Church · Market · Sector 8 · Sector 1 Station · Sector 6 · Shinra HQ',
    cutoffWarning:
      'HARD POINT OF NO RETURN! Telling Kunsel "I have no regrets!" on 49F permanently locks ALL 16 Midgar Mission Unlocks, ALL 5 Fan Clubs & Fan Club Savior, ALL 3 Flower Wagons, 6 Spies, Squats, VR Trials, Mako Stones, Locker #6 & Reporter Mail! NO Chapter Select exists!',
    editionDelta: {
      reunionHd:
        'Chapter 7 (PSP Ch. 8). Choose “Wait, I need a little more time!” at the dispatch conversation until the two optional wagons are built and all Midgar work is done. Keep a separate save; Reunion has no Chapter Select.',
      psp2007:
        'Chapter 8. Same permanent Midgar Point of No Return (zero bosses in this chapter). Last chance for free Raise from the Shinra Entrance lobby employee.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar PONR (Ch. 7)'],
    summary:
      'Follow one clean ordered loop through Midgar (no bosses in Ch. 7!): collect all 4 Basic Wagon parts, loot Locker #6 Sprint Shoes, join Zack Fan Club, finish Fan Club Savior, build Cute & Cool Wagons via "Wait, I need a little more time!", and audit all 16 missable missions before departing.',
    steps: [
      'MAKE A DEDICATED BACKUP MANUAL SAVE at the start of Chapter 7! (Optional Easter egg: look up just east of the Church Save Point to see the protective Angeal Copy.) Exit the Church and defeat 3 Gun Bull Heads (4,740 HP; dodge piercing shield charge & Silence Shot).',
      'Basic wagon, Used Tools: Check the sparkle to the left outside the Church. The other glints are a camera, Shinra Army Mask and Banora White Juice. Remember the Army Mask for the last part.',
      'Basic wagon, Old Lumber and Worn Tires: Walk through Slum Street to the Market. Check the planks beside the green RV and propose "Seventh Heaven" for the carpenter’s bar. Leave through the south gate, cross Sector 1 Station to Fountain, and head north to LOVELESS Avenue. Talk to the man beside the light-blue truck for the tires.',
      'Basic wagon, instructions: Retrace the station/Market/Street route to the Church exterior. Recheck the Army Mask now that you have the other three parts to find How to Build a Wagon. Take all four to Aerith inside.',
      '49F Locker #6 & Shinra Entrance — Zack Fan Club (Fan Club Aficionado): In 49F Briefing Room, loot Locker #6 for Sprint Shoes (and verify Premium Tires from the SOLDIER 3rd Class after M7-1-6). Take the elevator down to Shinra Entrance 1F and speak to the LEFT Receptionist to join Zack Fan Club -> Fan Club Aficionado! (Requires Ch. 6 Cissnei gondola scene! Also grab free Raise from the lobby employee if tackling missions.)',
      'Sector 8 Fountain -> Sector 1 Station -> LOVELESS Ave (Fan Club Savior): 1) Speak to the boy running south of Sector 8 Fountain. 2) Go east to Sector 1 Train Station, talk to his Angeal-Fan mother, and pick "A mother without honor is nothing but a monster" (retryable) -> return to Fountain and speak to them together! 3) Speak to Red Leather (Genesis Fan at Fountain) and pick "Merge with a rich fan club!". 4) Walk north to LOVELESS Ave alley and convince LOVELESS Study Group to merge. 5) Return to Red Leather at Fountain to finalize the merger -> Fan Club Savior! (Also verify Craftsman Monthly from LOVELESS Ave Captain after M1-2-6, and Mythril Tools from Exhibit Room Researcher after M2-1-6.)',
      'Return to the Church via Sector 1 Station and the Market. Detour through the east hole on Slum Street to speak to the Silver Elite fan in the Park for her newsletter. Speak to Aerith in the Church to trigger the playground scene.',
      'Optional wagons: When Kunsel asks whether you are ready to go, choose "Wait, I need a little more time!" Go back to Aerith in the Church with Craftsman Monthly, Premium Tires, Mythril Tools and Walnut Wood for the Cute Wagon; talk to her again with the four squat rewards for the Shinra Lunch Cart (Cool Wagon). If prompted to depart again between turn-ins, choose to stay. Confirm Midgar Full of Flowers before going back to HQ.',
      'FINAL PRE-DEPARTURE AUDIT (16 Missable Missions + Trophies): Open your Missions menu and confirm ALL 16 Midgar unlocks exist: M1-2-1, M8-2-1, M7-1-1, M2-1-1..6, M6-2-1, and M4-3-1..6. Confirm trophies earned: Master Mako Stone Miner (6 stones handed in), First-Rate SOLDIER (4 VR trials), Shinra\'s Squats Champion (4 squats), Wutai\'s Nemesis (6 spies), Fan Club Aficionado, Fan Club Savior, Midgar Full of Flowers, and Reporter let go (Mail menu). Only then talk to Kunsel / the Officer on 49F SOLDIER Floor and pick "I have no regrets!" to depart for Nibelheim.',
    ],
    pickups: [
      {
        id: 'pk-ch7-zack-club',
        name: 'Join Zack Fan Club -> Fan Club Aficionado (+ Locker #6 Sprint Shoes)',
        location: 'Shinra HQ Entrance 1F Left Receptionist (requires Ch. 6 Cissnei!)',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch7-fan-club-savior',
        name: 'Fan Club Savior (Genesis Merge + Sector 1 Station Mother Reunion)',
        location: 'Sector 8 Fountain · LOVELESS Ave · Sector 1 Train Station',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch7-three-wagons',
        name: 'Midgar Full of Flowers (Build Basic, Cute & Cool Wagons!)',
        location: 'Sector 5 Church — choose “Wait, I need a little more time!” at dispatch to return for the optional wagons',
        missable: true,
        category: 'wagon-part',
      },
      {
        id: 'pk-ch7-midgar-audit',
        name: 'Verify All 16 Missable Midgar Missions & Reporter Mail Before "I have no regrets!"',
        location: 'Missions Menu & Mail Menu BEFORE departing 49F SOLDIER Floor for Nibelheim',
        missable: true,
        category: 'mission-unlock',
      },
    ],
    inlineEnemies: [],
    storyModeEssential: true,
  },
  {
    id: 'wt-13-ch8-nibelheim',
    order: 13,
    chapterId: 'ch8',
    chapterLabel: "Ch. 8: I'll Come Visit",
    title: 'Nibelheim Village & Seven Wonders #1–#4 (Phoenix DMW & Laughing Safe)',
    area: 'Nibelheim Town Square · Inn · Outskirts · Mt. Nibel Trail · Shinra Manor',
    cutoffWarning:
      'CRITICAL PERMANENT MISSABLE: Complete AND report Seven Wonders #1–#4 to the Wonder Boy BEFORE talking to Sephiroth upstairs in the Inn! Wonder #1 grants the ONLY Phoenix DMW image in the game (skipping it voids Limit Break Collector, DMW Master & Genji Armor)!',
    editionDelta: {
      reunionHd:
        'Chapter 8 (PSP Ch. 9). Make a dedicated Chapter 8 Manual Save before speaking to Sephiroth on Inn 2F—there is no Chapter Select if a Wonder is skipped.',
      psp2007: 'Chapter 9. Identical Seven Wonders #1–#4 sequence and randomized Safe code.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Arrive in Nibelheim with Sephiroth and Cloud, activate the Seven Wonders immediately, claim the missable Phoenix DMW atop the Water Tower, bust the Inn painting secret, clear the eastern Mt. Nibel chests & 3 Wonder Bombs, and crack Shinra Manor\'s randomized Laughing Safe.',
    steps: [
      'Town Square Entry (DO NOT talk to Sephiroth upstairs in the Inn yet!): Approach Sephiroth for the Tifa scene, speak to Sephiroth and Cloud outside, Save inside the Inn, then immediately speak to the Wonder Boy on the right/southeast side of Town Square ("Oh, definitely!") to begin the Seven Wonders. You MUST solve them in order and report back to him after EVERY Wonder!',
      'Wonder #1 — Water Tower (PERMANENTLY MISSABLE Phoenix DMW!): Climb/inspect the central Water Tower in Town Square to claim Phoenix Materia (Rebirth Flame DMW image!) -> report back to the boy!',
      'Wonder #2 — Nibelheim Inn 2F Painting (2,000 Gil + Repeatable Gil): Enter the Inn, go to the 2F bedroom, and examine the painting of a girl sitting in a chair (if you answered the boy "Of course! She was very cute." you skip the first check) -> report to boy -> return upstairs to see the girl vanished (empty chair!) -> walk up and down the Inn stairs until the Innkeeper in overalls walks upstairs -> follow him at a short distance (do NOT overtake him!) to catch him stashing cash behind the two-sided frame -> 2,000 Gil! (Bonus: re-examining the painting whenever the girl reappears yields repeatable 3–108 Gil.) Report back to the boy!',
      'Wonder #3 — Eastern Mt. Nibel Trail Chests & 3 Wonder Bombs (Gold Shard -> Safety Bit): Exit north to Nibelheim Outskirts and grab chest Ether near the houses, then go upstairs right into Mt. Nibel Trail (3 kids give the shrink hint). Take the EAST/RIGHT fork: loot chest Hi-Potion near the broken bridge, then chests Elixir and HP Stone further up. Trigger the random encounter with Remedy Bomb, Touchy Bomb & Gray Bomb (15,530 HP each): hitting an inflating bomb shrinks it back down—blast them with Blizzara/Blizzaga or Costly Punch in Right -> Left -> Middle order before ANY self-destructs (exit & re-enter screen to respawn infinitely if one explodes!) -> Gold Shard -> report back to the boy for Safety Bit!',
      'Wonder #4, Laughing Safe: Take the west branch from the Outskirts to Shinra Manor. The safe is in the northwest room on 2F. The four digits vary by playthrough; write them down in clue order, not the order you visit the doors.',
      'Digits 1 and 2: Through the northeast 2F keyhole, count books not shelved, including any on top of the bookcase, the floor and the chair at the right edge. Through the east 1F keyhole, count the floating Dorky Faces. Sweep the edges and wait for them to reappear before finalizing the count.',
      'Digits 3 and 4: Through the west 2F keyhole at the end of the hall, count Banora apples and juice cans together; green Potions do not count. Through the west 1F keyhole, count chairs, including any along the edge of the view.',
      'Open Safe, Report & Advance Story: Enter your 4-digit code into the 2F NW Safe -> a Cactuar bolts out and leaves Vital Slash (Master, ATK +15)! Report back to the boy so he assigns Wonder #5 (cannot enter Underground Cave yet), THEN speak to Sephiroth upstairs in the Inn to depart for Mt. Nibel Reactor.',
    ],
    pickups: [
      {
        id: 'pk-ch8-phoenix-dmw',
        name: 'Wonder #1: Phoenix DMW Image (PERMANENTLY MISSABLE!)',
        location: 'Nibelheim Town Square — Central Water Tower (report back to boy!)',
        missable: true,
        category: 'dmw',
      },
      {
        id: 'pk-ch8-wonders-2-4',
        name: 'Wonders #2 (Inn Painting 2,000 Gil), #3 (3 Wonder Bombs -> Safety Bit) & #4 (Manor Safe -> Vital Slash)',
        location: 'Nibelheim Inn · Mt. Nibel E Trail · Shinra Manor (report #4 BEFORE Inn scene!)',
        missable: true,
        category: 'wonder',
      },
    ],
    inlineEnemies: ['Bomb'],
    storyModeEssential: true,
  },
  {
    id: 'wt-14-ch8-reactor',
    order: 14,
    chapterId: 'ch8',
    chapterLabel: "Ch. 8: I'll Come Visit",
    title: 'Reactor Entry, Manor Cave, Wonders #5–#6 & Mt. Nibel Climax',
    spoilerTitle: 'Reactor Entry, Manor Cave, Wonders #5–#6 & Ch. 8 Climax',
    area: 'Mt. Nibel Reactor Entrance · Shinra Manor Underground · Burning Nibelheim · Reactor',
    cutoffWarning:
      'PERMANENT MISSABLE: Report Wonder #5 (Right Coffin only!) to the boy BEFORE entering the Basement Facility, and rescue his mother in <1 minute during Wonder #6—missing either voids Wonder Hunter mail AND Seven Wonders Expert in Ch. 9!',
    editionDelta: {
      reunionHd:
        'Chapter 8 (PSP Ch. 9). [[SPOILER:Ch. 8 Reactor Boss|Sephiroth]] Phase 2 has 21,520 HP Normal / 93,827 Hard; Battle Stance super armor resists catwalk knockback and Ability Gauge disrupts Octaslash.',
      psp2007:
        'Chapter 9. [[SPOILER:Ch. 8 Reactor Boss|Sephiroth]] Phase 2 has 31,900 HP Normal / 53,900 Hard; spamming ranged high-tier magic prevents being knocked off the narrow beam.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Grab the pre-reactor White Cape & defeat G Deleter, explore Shinra Manor Underground Cave for all chests and Wonder #5 (right coffin), complete the <1-minute Burning House blind rescue for Wonder #6, and survive both phases of [[SPOILER:Ch. 8 Reactor Boss|Sephiroth]].',
    steps: [
      'First Mt. Nibel Reactor Visit & G Deleter: Upon reaching Reactor Entrance, BEFORE speaking to Sephiroth (or right after the fight), rotate camera and grab chest White Cape! Defeat semi-boss G Deleter (16,610 HP) + 2 G Legions (3,040 HP each—kill Legions first, flank the slow Deleter, heal after 50%-HP Gravity Whirlwind; drops Gravity). Backtrack south to Nibelheim Inn (Tifa & Cloud follow you after fights).',
      'Shinra Manor Underground Cave Chests & Wonder #5: Speak to Cloud outside the Inn, follow him into Shinra Manor, talk to him again, and enter the secret staircase in the 2F NE room. Underground Cave route: 1) Turn left at the top of the stairs dead-end for chest Soma. 2) Climb down the west ladder and enter the west room for chest X-Potion. 3) Defeat Sahagin (10,445 HP; Thunder / Assault Twister+) until one drops Coffin Keys. 4) Enter the SE chamber, loot chest Talisman, and unlock ONLY THE RIGHT COFFIN to reveal [[SPOILER:a mysterious sleeping figure|Vincent Valentine]] (the other 3 coffins only spawn Bizarre Bugs!).',
      'CRITICAL REPORT STEP: Climb all the way back out to Nibelheim Town Square and report Wonder #5 to the boy (he gives no item yet, but unlocks Wonder #6!). Save in Shinra Manor 1F, then return through Underground Cave south into Basement Facility. Watch [[SPOILER:the Shinra lab revelation|Sephiroth reading Hojo\'s Jenova files]], grab chest Elixir outside the tube room, and attempt to exit to trigger [[SPOILER:the Nibelheim fire|Sephiroth burning Nibelheim]]!',
      'Burning Nibelheim & Wonder #6 — Blind House Rescue (<1 Minute -> ATK Up++): Immediately run LEFT for chest Fire Ring! Speak to the Wonder Boy outside the burning general store ("Let\'s go!"). Zero-visibility interior—hold each cardinal direction until Zack stops moving: TO MOTHER = Up -> Right -> Up -> Right -> Up -> Left -> Up -> Left -> Down -> Right -> Down -> talk to mother! EXIT = Up -> Left -> Up -> Right -> Down -> Right -> Down -> Left -> Down -> Left -> Down! (Landmark summary: NE until camera stops -> NW -> S -> SE -> reverse out.) Succeeding awards ATK Up++ and triggers Wonder Hunter mail in Ch. 9!',
      'Ascent to Mt. Nibel Reactor: Head north past the iconic flame scene up Mt. Nibel Trail (Death Claws join randoms) to Reactor Entrance and SAVE! Equip Barrier + Thunder Armlet + Curaga/X-Potions + Master Vital Slash (ATK +15) + Buster Battle Stance (Reunion) or strong Blizzaga/Thundaga, then enter and approach Tifa to confront [[SPOILER:Ch. 8 Reactor Boss|Sephiroth]].',
    ],
    pickups: [
      {
        id: 'pk-ch8-wonder-5',
        name: 'Wonder #5: Sahagin Coffin Keys -> SE Room RIGHT Coffin Only (+ Report to Boy!)',
        location: 'Shinra Manor Underground Cave (chests: Soma, X-Potion, Talisman, Elixir)',
        missable: true,
        category: 'wonder',
      },
      {
        id: 'pk-ch8-wonder-6',
        name: 'Wonder #6: Burning House Blind Rescue (<1 Min -> ATK Up++)',
        location: 'Burning Nibelheim (+ Fire Ring chest) — U,R,U,R,U,L,U,L,D,R,D -> talk -> U,L,U,R,D,R,D,L,D,L,D',
        missable: true,
        category: 'wonder',
      },
    ],
    inlineEnemies: ['G Deleter', 'Sahagin', 'Sephiroth'],
    boss: {
      name: 'Sephiroth',
      spoilerAlias: 'Ch. 8 Reactor Boss',
      hpNote: 'Phase 1: 52,820 (223,956 Hard) · Phase 2: 21,520 Reunion / 31,900 PSP (93,827 Hard)',
      weaknesses: 'None (Phase 1 summons 4 Materia orbs: 14,352 HP each)',
      abilityGaugeTip:
        'Break Octaslash Ability Gauges (~75% & ~25% HP) with Battle Stance Strong Attacks, Master Vital Slash, or Costly Punch (Reunion).',
      strategy: [
        'Phase 1: Cast Barrier and equip Thunder Armlet. When he summons 4 orbiting Materia orbs (Fire weak Ice, Ice weak Thunder, Thunder weak Fire, Support heals/dispels), wipe Fire + Support immediately (leaving 1 orb alive suppresses his Teleports!).',
        'HEARTLESS ANGEL RECOVERY: Whenever Heartless Angel drops Zack to 1 HP, IMMEDIATELY pop an X-Potion, Elixir, or Curaga before his next fast sword combo or VIT-piercing Draw Slash lands!',
        'Phase 2 (Narrow Catwalk — INSTANT-FALL RISK!): Being pushed off the back edge is an INSTANT GAME OVER that bypasses Phoenix Down Raise! Stay ultra-aggressive with Buster Sword Battle Stance super armor (Reunion) or spam ranged -ga magic / Vital Slash / Costly Punch to drive him back while healing Heartless Angel and breaking Octaslash.',
      ],
      rewards: "I'll Come Visit (Bronze) · Triggers Wonder Hunter mail at start of Ch. 9",
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-15-ch9-outskirts',
    order: 15,
    chapterId: 'ch9',
    chapterLabel: "Ch. 9: We'll All Be Heroes",
    title: 'Manor Escape, Wonder #7, Defend Cloud & 8-Rifle Sniper Trail',
    area: 'Shinra Manor · Nibelheim Outskirts · Nibel Plains (Sniper Trail) · Beach',
    cutoffWarning:
      'PERMANENT MISSABLE: Grab Wonder #7 (Wall) behind the NE Outskirts fence BEFORE entering town square fights, and allow ZERO Gun Bull Heads to escape across all 8 Sniper Trail rifles (no mid-trail save point—reload autosave if one escapes!) for Zack the Sniper!',
    editionDelta: {
      reunionHd:
        'Chapter 9 (PSP Ch. 10). Reunion removed the initial random encounter before Rifle #3 (farm Alert Heads AFTER Rifle #3 instead!), smooth analog aiming + shield stagger on max upgrades help, and end rewards grant automatically instead of spawning 4 chests.',
      psp2007:
        'Chapter 10. Farm random Alert Head encounters right BEFORE Rifle #3 to 99 KILL pts to max out the rifle early; 0-FLED rewards appear in 4 chests by the beach Save Point.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Loot the Dresser Key & Manor chests, grab Wonder #7 behind the NE fence before town fights, protect Cloud across 3 timed Shinra waves, execute the exact 8-rifle Nibel Plains sniper guide (upgrades + enemy order), and defeat G Eliminator on the beach.',
    steps: [
      'Shinra Manor Escape & Mandatory Dresser Key: In Basement Facility, examine the unconscious scientist for the Dresser Key (needed for Cloud\'s uniform!), then check the north/right room for chest 10,000 Gil before guiding Cloud upstairs. Manor 2F: NW room chest Firaga · SW room right cabinet 5,000 Gil & left cabinet SOLDIER Outfit. Manor 1F: chest Shinra Beta -> Save -> exit!',
      'Wonder #7 — NE Outskirts Fence (Seven Wonders Expert): Read Wonder Hunter mail immediately upon exiting. BEFORE heading into Nibelheim town square, run straight to the NE corner of Nibelheim Outskirts behind the low wooden fence near the farmhouse and pick up Wall Materia -> Seven Wonders Expert!',
      'Defend Cloud in Town Square (3 Timed Waves): Save before entering town! Stop Shinra troops from dragging Cloud to the entrance across 3 escalating waves: Wave 1 = 3 Captains + 7 Grenade Combatants · Wave 2 = 3 + 9 · Wave 3 = 4 + 12 (equip AoE Blast Wave, Darkness, or Quake to clear fast and rush the trooper pulling Cloud!). Back in Manor 2F SW dresser, dress Cloud in the SOLDIER Outfit, clear 3 Grenade Combatants, and exit town.',
      'Nibel Plains Sniper Trail — Damage, Upgrades & KILL Point Farming: Base shot dmg: Head = 2,000 (OHKO regular bots), Body = 400, Legs = 150, Shield = 10 (upgraded rifle staggers through shields in Reunion). Upgrades: Attack Power, Steady Aim, Wide Target = 3 KILL pts each (max Lv. 10 = 81 pts total) · Smart Bomb = 6 KILL pts (max 1 per rifle!). FARMING TRICK: on PSP, walk back and forth right BEFORE Rifle #3 to farm Alert Head randoms to 99 KILL pts; in Reunion (pre-#3 random removed), farm Alert Head randoms right AFTER Rifle #3 (before #4) to max your rifle before the hard stations!',
      'Rifles 1–3: Shoot the head of GH-77D at the first rifle and GH-R2 at the second. At the third rifle, line up an easy headshot on either GH-PIET or GH-MOD7, then snap to the other when it stops to fire. Upgrade before continuing to rifle 4. Skip no rifles and keep the FLED counter at zero, including during field battles.',
      'Rifles 4–5: At the next rifle along the main road, hit the three moving targets (GH-AMBUS, GH-BICSN, GH-GROBE) in right, left, middle order. At the next fork take the right-hand dead end for rifle 5; shoot the barrel amid GH-66DH, GH-1138D and GH-999 to take out all three.',
      'Rifle 6: Return to the main trail and take the rifle overlooking GH-WEDGE on the left and GH-BIGGS on the right. Buy a Smart Bomb here. Hit the left bot with three fully upgraded headshots, then use the bomb on the right. On PSP, Wedge has 7,777 HP and Biggs has 9,999; in Reunion, use the health bars.',
      'Rifles 7–8: Take the left spur at the next split and engage rifle 7 immediately: GH-NOMA6, GH-RACAM and GH-NICK retreat quickly. Use fast headshots, upgraded shots through the shield in Reunion, or a Smart Bomb to stop an escape. Back on the main path, follow the road to the right to rifle 8 (GH-DATTO, GH-LETTY, GH-JASH). Use direct shots or a Smart Bomb; the outside barrels do not reliably catch all three. The near-left barrel can take the left target if it is still beside it.',
      'Results at the beach: 0 FLED earns Zack the Sniper in Reunion and Dragon Armlet, Gravity, Dash and Thundaga in either edition. At 1–2, lose the Armlet; 3–5, keep Dash and Thundaga only; 6–10, earn Thundaga only; 11+, no loot. Open the reward chests beside the PSP save point; Reunion awards the loot on exit.',
      'Beach Cutscene & Boss G Eliminator: Save at the beach! Meet Cissnei, equip MBarrier + Barrier + Master Vital Slash / Buster Battle Stance, and defeat G Eliminator (65,300 HP Normal / 305,604 Hard; counters every hit—strike once hard from behind, dodge counter, and heal piercing Stranglehold / Eagle Grip).',
    ],
    pickups: [
      {
        id: 'pk-ch9-wonder-7',
        name: 'Wonder #7: Wall Materia -> Seven Wonders Expert',
        location: 'Nibelheim Outskirts NE behind low farmhouse fence (BEFORE town fights!)',
        missable: true,
        category: 'wonder',
      },
      {
        id: 'pk-ch9-sniper',
        name: 'Zack the Sniper (0 FLED across All 8 Rifles -> Dragon Armlet/Gravity/Dash/Thundaga)',
        location: 'Nibel Plains Sniper Trail (farm Alert Heads around Rifle #3 to max upgrades!)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['G Eliminator'],
    boss: {
      name: 'G Eliminator',
      hpNote: '65,300 HP Normal / 305,604 Hard Reunion',
      weaknesses: 'None (Immune: Gravity & ailments; high SPR + MBarrier mitigate its heavy spells)',
      abilityGaugeTip:
        'Break Stranglehold / Eagle Grip or spell charges with Battle Stance Vital Slash / Strong Attacks.',
      strategy: [
        'Cast MBarrier and Barrier right away—its Firaga/Thundaga spells and VIT-piercing slashes hit hard.',
        'G Eliminator immediately counterattacks after taking damage, so avoid long melee strings: dodge behind its back, land a single heavy Vital Slash or Strong Attack, then immediately dodge its claw counter.',
        'Heal right after unavoidable Stranglehold / Eagle Grip and Steal Mountain Chocobo Armlet (or rare Iron Bangle) if desired.',
      ],
      rewards: 'MP / AP Mako Stone (PSP: Blast Wave) · Advances to Gongaga Reactor',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-16-ch9-gongaga',
    order: 16,
    chapterId: 'ch9',
    chapterLabel: "Ch. 9: We'll All Be Heroes",
    title: 'Gongaga Reactor, Missable QMC+ Shop, Waterfall & Hollander',
    spoilerTitle: 'Gongaga Reactor, Missable QMC+ Shop & Waterfall',
    area: 'Gongaga Abandoned Reactor · Gongaga Outskirts · Gongaga Hills Waterfall',
    cutoffWarning:
      'CRITICAL PERMANENT MISSABLE: Loot the Research Dept. QMC+ chest in Gongaga Outskirts south corner BEFORE leaving Ch. 9 (required for Shop Completionist & easy 100% DMW!), and win 7+ Hills battles before approaching the exit for Waterfall Chaser!',
    editionDelta: {
      reunionHd:
        'Chapter 9 (PSP Ch. 10). Research Dept. QMC+ chest sits in the south corner of Gongaga Outskirts (still permanently missable!), and the Waterfall minigame has 10 chests max (10/10 = 3,000 Gil + Goblin Punch). Costly Punch HP-break 0-dmg bug is fixed (costs 15.625% current HP).',
      psp2007:
        'Chapter 10. Research Dept. QMC+ chest is to your right after turning 90° post-Cissnei scene; Waterfall minigame spawns up to 11 chests max (3,300 Gil; 10+ = Goblin Punch). Costly Punch deals 0 dmg above 1.11× max HP.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Check all four reactor chests, pick up Research Dept. QMC+ in the Outskirts, and get Goblin Punch at the waterfall before returning to the reactor for [[SPOILER:the chapter boss|Hollander]].',
    steps: [
      'Abandoned Mako Reactor — 4 Breakable Barricade Chests: Head left/NE to talk to the man, then smash open all 4 barricaded chests (note: the 2 normal chests trigger a 17,840 HP Griffon ambush!): Hypno Crown, 6,000 Gil, Zeio Nut (left Griffon ambush), and Osmoga (right Griffon ambush).',
      'Gongaga Outskirts — STRICTLY MISSABLE Research Dept. QMC+ Shop: Head south, loot entry chest Remedy, and trigger the Cissnei cutscene (Angeal vision). IMMEDIATELY explore the SOUTH CORNER (PSP: rotate 90° right) to open the chest containing Research Dept. QMC+ (sells -ga spells + all 6 main character DMW boost Materia!). Also grab chest Headband between two houses, then SAVE!',
      'Gongaga Hills Chests & Semi-Boss Duo: Loot cliff chest Remedy and path chest Elixir, then advance for the Genesis cutscene and defeat G Slayer (27,590 HP; susceptible to Poison) + G Predator (12,460 HP; slow scythe/Graviga).',
      '7-Battle Waterfall Trigger & Exact Wave Pattern (Waterfall Chaser): BEFORE exiting Gongaga Hills to protect Cloud, run up and down the path to win AT LEAST 7 RANDOM BATTLES (Griffon, Sky Gunner, Ahriman, Head Hunter). Save if desired, then walk toward the exit and pick 1st option to start A Cascade of Treasure! Face the waterfall from center; waves repeat identically: 1) CENTER Chest -> 2) TWO MONSTERS (Left & Right—sprint immediately to the bank/side to avoid stun!) -> 3) FAR-LEFT Chest -> 4) FAR-RIGHT Chest.',
      'Waterfall Reward Ladder & Retry Rule: 10+ chests = Goblin Punch + Elixir + X-Potion + Hi-Potion + Waterfall Chaser (Reunion max = 10 chests / 3,000 Gil; PSP max = 11 chests / 3,300 Gil) · 8–9 = Elixir/X-Potion/Hi-Potion · 5–7 = X-Potion/Hi-Potion · 1–4 = Hi-Potion. Missed a chest? Exit and re-enter Gongaga Hills, win 7 battles again, and retry infinitely!',
      'Instant Costly Punch Power Spike: Open Research Dept. QMC+, buy any Grade-8 DMW Materia (e.g. Octaslash or Lucky Stars, 10,000 Gil), and fuse Goblin Punch + that DMW Materia -> COSTLY PUNCH! (Ignores all enemy VIT for massive 9,999–99,999 punches! On PSP, avoid Break HP >1.11× max; fixed in Reunion.)',
      'Return to Reactor — Boss Hollander: Save on your way back, equip Stop/Curse/Poison/Silence immunity (Gris-Gris Bag + Sprint Shoes / Crystal Gloves / Ribbon) + Costly Punch + Blast Wave/Darkness, and defeat [[SPOILER:the rogue scientist|Hollander]] (98,540 HP) to close Chapter 9.',
    ],
    pickups: [
      {
        id: 'pk-ch9-qmc-plus',
        name: 'Research Dept. QMC+ Shop Chest (STRICTLY MISSABLE!)',
        location: 'Gongaga Outskirts — south corner chest (PSP: 90° right post-Cissnei scene)',
        missable: true,
        editionNote: 'Chest position shifted slightly in Reunion HD but remains permanently missable upon leaving Ch. 9.',
        category: 'shop-unlock',
      },
      {
        id: 'pk-ch9-waterfall',
        name: 'Waterfall Chaser (7+ Battles -> 10/10 Reunion [10+ of 11 PSP] Chests -> Goblin Punch)',
        location: 'Gongaga Hills Waterfall (Center -> Dodge 2 Monsters -> Far-Left -> Far-Right)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Hollander'],
    inlineShops: [
      {
        shopName: 'Research Dept. QMC+',
        unlockNote: 'STRICTLY MISSABLE chest in Gongaga Outskirts (south corner) in Ch. 9.',
        missable: true,
        items: [
          { name: 'Hi-Potion', price: '500 Gil' },
          { name: 'Firaga / Blizzaga / Thundaga', price: '10,000 Gil' },
          {
            name: 'Octaslash / Rush Assault / Air Strike / Meteor Shots / Healing Wave / Lucky Stars',
            price: '10,000 Gil each',
            note: 'Boosts matching DMW rolls; useful for 100% DMW and Costly Punch fusion',
          },
        ],
      },
    ],
    boss: {
      name: 'Hollander',
      spoilerAlias: 'Ch. 9 Gongaga Boss',
      hpNote: '98,540 HP Normal + up to 6 Land Worms',
      weaknesses: 'Halves: Fire, Ice, Thunder (Reunion) — Costly Punch & physical crits dominate',
      abilityGaugeTip:
        'Interrupt his Invincible cast ("I\'m all right now!") and break Dimensional Missile with Costly Punch / Battle Stance.',
      strategy: [
        'Equip Gris-Gris Bag + Sprint Shoes (or Ribbon/Crystal Gloves) so Deadly Breath and Land Worms cannot lock you with Curse, Poison, Silence, or Stop.',
        'Cancel whatever you are doing and run away whenever "Deadly Breath" flashes—it strips all positive buffs and inflicts multiple ailments!',
        'When Funny Worm spawns 6 Land Worms, sweep 4–5 with Blast Wave/Darkness but leave 1–2 alive so he does not immediately resummon a fresh pack; heal right after Gravity-based Dimensional Missile (~75% current HP) and Steal Dark Matter (×2 rare).',
      ],
      rewards: "We'll All Be Heroes (Bronze) · Status Ward · Advances to Chapter 10 (Banora Underground)",
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-17-ch10-underground',
    order: 17,
    chapterId: 'ch10',
    chapterLabel: 'Ch. 10: Thanks to You, Zack',
    title: 'Banora Underground, 7 Goddess Materia, LOVELESS Tablets & Cage of Binding',
    area: 'Banora Ruins · Depths of Judgment · Lake of Oblivion · Cage of Binding · Howling Fang',
    cutoffWarning:
      'PERMANENT MISSABLE: Read ALL 4 LOVELESS tablets and defeat ALL 5 Lake of Oblivion Lifestream Makonoids for Cage Opener BEFORE placing all 7 Goddess Materia and crossing the Final Door! No postgame free roam exists after the door.',
    editionDelta: {
      reunionHd:
        'Chapter 10 (PSP Ch. 11). Remember: once you enter Banora Underground you cannot revisit Midgar, and NG+ resets all 300 Missions—save all remaining endgame work for the Final Save Point in Stop 18.',
      psp2007: 'Chapter 11. Identical 7 Goddess Materia, 4 LOVELESS tablets, Cage of Binding & Howling Fang layout.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Descend beneath Banora, collect all 7 Goddess Materia and all 4 LOVELESS inscriptions across Depths of Judgment / Portal of Severance / Howling Fang / Lake of Oblivion, defeat all 5 Lifestream Makonoids for Cage Opener, and follow the complete key-carrier & cell-loot route through Cage of Binding to optional boss Behemoth King.',
    steps: [
      'Entry -> Depths of Judgment Hub (4 Goddess Materia + LOVELESS Prologue): From Banora Ruins walk east into the crater hole ("Go down") and climb Factory Basement stairs to the Depths of Judgment Save Point. Grab all 4 hub Materia + Prologue tablet: 1) Light Materia — along the SW path approaching the Save Point · 2) Star Materia — lower SW junction leading west toward the Portal of Severance · 3) Read LOVELESS Prologue tablet beside the Save Point! · 4) Heaven Materia — tip of the northern cliff slope · 5) Ground Materia — descend the cliff and hug the left wall through the NE underpass before Howling Fang.',
      'West Branch (Portal of Severance) & East Branch (Howling Fang): Head west into Portal of Severance and read LOVELESS Act III tablet directly left of entry -> return to hub. Head east into Howling Fang: turn valve on Cell #35 (left) for Mug Materia and Cell #34 (opposite) for X-Potion, climb stairs to read LOVELESS Act II tablet by the locked gate (ignore Behemoth King for now!) -> return to hub.',
      'South Branch (Lake of Oblivion — Final 3 Goddess Materia + Cage Opener): Read LOVELESS Act I tablet in the tunnel just outside the lake entrance! Inside Lake of Oblivion (no randoms), loot all 3 remaining Goddess Materia: Life Materia (immediate SE/right alcove) · Being Materia (middle-west island path) · Sabbath Materia (NE wall near the northern Save Point). Now inspect all 5 glowing Lifestream springs (unlocked after reading all 4 LOVELESS tablets!) to defeat 5 Genesis Makonoids (68,460 HP each; dodge multi-hit piercing Rip!): G Lucifero (SE — Dive Bomb), G Judecca (E alcove — Flare), G Ptolomea (center — Tracking Missile), G Caina (W side above Being Materia — Firaga), and G Antenora (NW near the northern Save Point — Electrocute, wear Thunder/Bolt Armlet!). Clearing all 5 opens the northern bridge -> Cage Opener!',
      'OPTIONAL DUNGEON — Cage of Binding Key-Carrier Mapping: Cross the north bridge into Cage of Binding. Eight Goddess Keys drop from specific random-encounter carriers: Nightmare (1st & 2nd kills) -> Base Key & Sacral Key · Mover (1st & 2nd kills) -> Solar Key & Heart Key · Death Machine -> Throat Key · Evil Eye (Howling Fang) -> Third Eye Key · Grosspanzer (78,600 HP + 5 Panzer Jrs, Howling Fang) -> Crown Key · Behemoth King -> Wing Key.',
      'Cage of Binding, Cells 1–5: Turn the valve at #001 for River Chocobo Armlet and take the north Base Key gate. Open #004 for Elixir and #005 downstairs for Graviga. Continue through the Sacral Key gate.',
      'Cage of Binding, Cells 8–17: Open #009 and squeeze through to #008 for Dispel Blade. Fight a Death Machine here or in the next area for the Throat Key, then use the Solar Key on the east gate. Downstairs, use #016 to reach #015 for the Laboratory Key, then open #017 for Gris-Gris Bag and a save point.',
      'Heart Key detour: From #017, follow the left wall to the Heart Key gate. Open #013 for Phoenix Down. The nearby Laboratory Key door leads to two notes and optional Huge Materia encounters. Return to #017 and use the Throat Key on the nearby exit to Howling Fang.',
      'Howling Fang, Cells 18–31: Defeat an Evil Eye for the Third Eye Key. Open #020 for MAG Up+ and #023 for Silver Armlet. Take the southwest stairs to find Grosspanzer encounters (Crown Key) and enter #027 to reach #018 (HP Up++ and ATK Up+). Return downstairs and take the northwest stairs through the Third Eye gate, then open #031 for the Iron Bars Key.',
      'Howling Fang, Behemoth King: Return to the main hall and unlock the Crown Key gate. Follow the passage down to #032 and use its opening into #036 to save. Equip Wall or MBarrier, use the Iron Bars Key on the nearby locked cell and fight Behemoth King. It drops the Wing Key for the final gate back to Portal of Severance.',
      'Portal of Severance Cutoff Warning: Ride the east elevator down to the Portal of Severance Save Point. STOP HERE AND SAVE—placing all 7 Goddess Materia (Light, Star, Heaven, Ground, Life, Being, Sabbath) into the altar triggers mandatory pre-door boss G Regicide (Stop 18)!',
    ],
    pickups: [
      {
        id: 'pk-ch10-cage-opener',
        name: 'Cage Opener (4 LOVELESS Tablets + 5 Lake of Oblivion Makonoids -> Cage of Binding)',
        location: 'Depths of Judgment (Prologue), Portal (Act III), Howling Fang (Act II), Lake (Act I + 5 Springs)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Mover', 'Behemoth King'],
    boss: {
      name: 'Behemoth King',
      hpNote: '118,780 HP Normal / 576,430 Hard (Optional — Howling Fang Area 3)',
      weaknesses: 'None (Susceptible to Gravity; Costly Punch ignores high VIT)',
      abilityGaugeTip:
        'Break Comet or Quake charges with Costly Punch / Battle Stance Strong Attacks, or guarantee survival with MBarrier/Wall.',
      strategy: [
        'Keep MBarrier or Wall up at all times with high SPR—its unavoidable Comet Limit Break exceeds 9,999 magic damage without mitigation.',
        'Dodge to Behemoth King\'s left (your right) to slip past both double claw swipes and VIT-piercing Gyro Tail.',
        'Strip Regen with Dispel and burn it down with Costly Punch or Gravity to claim the Goddess Wing Key shortcut back to Portal of Severance.',
      ],
      rewards: 'Goddess Wing Key (opens Howling Fang -> Portal of Severance elevator) · Steal: Iron Bangle / X-Potion (rare)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-18-ch10-final-save',
    order: 18,
    chapterId: 'ch10',
    chapterLabel: 'Ch. 10: Thanks to You, Zack',
    title: 'G Regicide, FINAL SAVE Endgame (300 Missions/Minerva) & Hard Mode Finale',
    spoilerTitle: 'G Regicide, FINAL SAVE Endgame (300 Missions/Minerva) & Climax',
    area: 'Banora Underground — Portal of Severance & Light of Doom (Final Door)',
    cutoffWarning:
      'FINAL SAVE POINT OF THE GAME! Defeat G Regicide to unseal the door, keep a PERMANENT MANUAL SAVE here, complete ALL 300 Missions, 100% DMW, 4 Genji pieces & Minerva ON NORMAL, then toggle Options -> Gameplay Settings -> Difficulty = HARD BEFORE crossing the Final Door for SOLDIER of Legend!',
    editionDelta: {
      reunionHd:
        'Reunion HD lets you switch Options -> Gameplay Settings -> Difficulty = Hard right before the Final Door for SOLDIER of Legend, AND retry [[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]] directly on KO without redoing [[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]]! Minerva Hard HP is 77,777,777 (Normal 10M unlocks Divine Rule Broken).',
      psp2007:
        'Hard Mode required choosing Hard at New Game creation (no mid-game toggle). Minerva Hard HP is 20,000,000 and aborting kept stolen 99× Phoenix Downs (patched out in Reunion).',
    },
    tags: ['Base Story', 'Missions / Postgame', 'Hard Mode', 'Reunion HD'],
    summary:
      'Defeat pre-door guardian G Regicide, establish your permanent 100% Endgame Save Point (300 Missions, all 4 Genji pieces incl. M9-6-4 Genji Glove, 100% DMW & Minerva M9-6-6 on Normal), then flip Difficulty to Hard right before [[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]] & [[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]].',
    steps: [
      'Story Pre-Door Boss — G Regicide (95,800 HP): Before placing the 7 Goddess Materia into the Portal of Severance altar, EQUIP Thunder/Bolt Armlet (nullifies/absorbs lethal ~4,600×2 Tri-Thundaga!) + Flame/Blaze Armlet (for Firaga) + Barrier/MBarrier! Place the 7 Materia and defeat G Regicide (Steal River Chocobo Armlet / Titanium Bangle rare; heal piercing Stranglehold / Eagle Grip) to unseal the Final Door (Light of Doom).',
      'ESTABLISH YOUR PERMANENT BACKUP MANUAL SAVE at the Final Save Point BEFORE walking through the Final Door! (There is NO postgame free roam after the finale, and New Game+ resets all 300 Missions to 0%.)',
      'Optional mission route: From any save point, clear Treasure Princess missions M8-4-1 through M8-5-6 to open M9-1-1, then work through the Great Cavern of Wonders chain. Loot Costly Punch in M9-5-4 if you did not fuse it, and Ziedrich in M9-5-6. In M9-6-4: Biomechanical Threats, take Genji Glove from a chest before defeating Malboro Great; it is not the clear reward. Finishing M9-6-5 opens Minerva in M9-6-6.',
      'Optional Genji Helm and Armor: Clear M9-5-4 to open Network Shop Shade; Genji Helm costs 1,000,000 Gil. If short, use Mug and Mog’s Amulet on Holy Tonberry in M9-6-2 for four Gold Rolling Pins worth 200,000 Gil. Complete all 18 DMW images to 100% and open the DMW menu for Genji Armor. For missing memories, use the matching DMW materia and Faerie Ring in M1-1-1, then finish the battle to retain your progress.',
      'Optional Genji Shield: First appease Magic Pot in M10-2-3 with Jump → Fira → Gravity → Assault Twister. Then enter M7-6-6 with Gil Toss, Costly Punch, a damage-limit break and Octaslash materia. Use Lucky Stars in an easy fight beforehand for a high DMW state. When the pot asks, use Gil Toss → Costly Punch → a 99,999-damage hit → Octaslash. In Reunion, hold a rolled Octaslash until the last request. If needed, forfeit the battle and retry with the proper loadout without abandoning the mission.',
      'Optional Minerva prep: Normal (10,000,000 HP) suffices for Divine Rule Broken; Reunion Hard raises her HP to 77,777,777. Aim for 99,999 HP and 255 VIT/SPR with Genji Armor, Shield, Glove and Ziedrich. Bring Costly Punch, Dualcast Curaga, Mug and Aerial Drain. Use a Phoenix Down before the fight and Mug for her 99 Phoenix Downs; abandoning the mission will not keep them in Reunion.',
      'Minerva fight: Use short attack windows after she commits to a move. Heal instead of punching through the next windup. Dodge Ultima at the flash or time Aerial Drain’s airborne invulnerability; guarding fails in Reunion. Attack during Judgement Arrow’s charge and cancel it if possible. On Hard, reducing its gauge to 75% or lower drops the damage to 75,000 or less; get above that HP before it fires. Restore MP/AP with Elixir and reapply Raise afterward; dodge Hard Flash Slash, which also removes Raise.',
      'Completion check: After Minerva, finish the remaining missions and reopen Missions at 300/300 to claim Heike Soul. Verify all shops, all mail senders (not every letter), and the 18 DMW images before updating the final manual save. Leave Heike Soul unequipped for the ending; its permanent Curse and Auto-Potion get in the way.',
      'Story only, or after cleanup: Equip Wall, HP-boosting gear, Curaga, ranged magic and a strong close-range command; use a Phoenix Down for Raise. Costly Punch and Darkness help if you have them, but Genji gear and the optional missions are not required to finish the story. In Reunion, switch Options → Gameplay Settings → Difficulty to Hard here only if you want SOLDIER of Legend. Enter the Light of Doom when ready.',
      'Phase 1, [[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]]: While the sword is planted, clear the G Shadow adds with Darkness or Quake and unload melee commands into the sword. When it lifts, guard or dodge Shadow Flare and Flare, use ranged magic and restore HP. Over Drive strips buffs and drains MP/AP; use an Elixir and reapply protection. Interrupt Purgatorial Wave when its charge appears in Reunion.',
      'Phase 2, [[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]]: Cast Wall during the opening sword charge. Guard Homing and the multi-hit Dancing Sword, then dodge its last plunge and attack his exposed back. On Reunion you can retry this phase after a KO. Afterward, follow the last battle and cutscenes [[SPOILER:through the ending|of Zack’s final stand and passing the Buster Sword to Cloud]], then save clear data in a different slot from your pre-door save.',
    ],
    pickups: [
      {
        id: 'pk-ch10-final-save-postgame',
        name: 'Final Save Checklist: G Regicide -> 300 Missions, 100% DMW, 4 Genji (M9-6-4 Glove) & Minerva',
        location: 'Banora Underground Portal of Severance Final Save Point (BEFORE Final Door!)',
        missable: true,
        category: 'chest',
      },
      {
        id: 'pk-ch10-hard-switch',
        name: 'Switch Difficulty -> Hard Before Final Door (SOLDIER of Legend)',
        location: 'Options -> Gameplay Settings -> Difficulty = Hard (Reunion HD shortcut)',
        editionNote: 'Verified Reunion HD shortcut — works on Normal save files without playing the whole story on Hard.',
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['G Regicide', 'Genesis Avatar', 'Genesis (Finale)', 'Minerva'],
    inlineShops: [
      {
        shopName: 'Network Shop Shade',
        unlockNote: 'Unlocked via Mission 9-5-4: Abnormal Power.',
        items: [
          { name: 'Genji Helm', price: '1,000,000 Gil', note: '1x purchase — 0 MP/AP & Libra' },
          { name: 'Dualcast', price: '30,000 Gil', note: 'Shop-only (cannot be fused; default MP +60%)' },
          { name: 'Apocalypse', price: '10,000 Gil', note: 'Genesis DMW boost' },
          { name: 'Precious Watch / Jeweled Ring', price: '10,000 Gil each', note: '2x Gil & 2x item drops' },
        ],
      },
    ],
    boss: {
      name: 'Genesis Avatar',
      spoilerAlias: 'Ch. 10 Final Boss (Phase 1 & 2)',
      hpNote: 'Normal: Avatar 600,000 HP, Sword 230,000 HP; second phase 99,999 HP',
      weaknesses: 'Elemental magic hits Avatar from range; Costly Punch pierces all VIT on Sword & Phase 2 (Shadow Flare is non-elemental—use MBarrier/Wall + high SPR!)',
      abilityGaugeTip:
        'In Reunion, focus burst damage on the current target to weaken Purgatorial Wave in phase one or Apocalypse in phase two.',
      strategy: [
        'Pre-Door G Regicide: Wear Thunder/Bolt Armlet + Flame/Blaze Armlet + Barrier/MBarrier to trivialize Tri-Thundaga & Firaga.',
        'Phase 1 ([[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]]): Run Genji Shield + Ziedrich (or Wall + high SPR; Wizard Bracelet absorbs Fire/Ice/Thunder from G Shadow Mages, while Shadow Flare & Flare are non-elemental magic to block/mitigate!), clear G Shadow waves (Scythes -> Knights -> Mages -> mixed) with Darkness/Quake, smash the planted Sword directly (defeating the Sword ends Phase 1!), guard Over Drive, and keep Phoenix Down Raise active.',
        'Phase 2 ([[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]]): Cast Wall during his opening red sword charge, block Homing/Flash/Dancing Sword (dodge the final piercing plunge for rear crits!), and chain Costly Punch + Dualcast Curaga (on Hard KO in Reunion, retry Phase 2 directly and adjust gear cleanly!).',
      ],
      rewards: 'Thanks to You, Zack (Silver) · SOLDIER of Legend (Gold if Hard Mode active!)',
      editionNote: 'Reunion HD allows toggling Hard Mode at the final save point and retrying Phase 2 independently.',
    },
    storyModeEssential: true,
  },
];
