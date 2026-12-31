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
        'Dodging and guarding cost no Ability Points (AP), and you can cast or use skills with shortcuts. You can skip cutscenes, and there are 30 manual save slots plus autosave.',
      psp2007:
        'Use L and R to switch between Attack and Materia commands. Dodging and guarding each cost 1 Ability Point (AP).',
    },
    tags: ['Base Story', 'Reunion HD'],
    summary:
      'Clear the 16 disguised Wutai soldiers on the train platform, try out your temporary training Materia, learn the Digital Mind Wave reels, and beat Behemoth.',
    steps: [
      'Opening battle: After the train cutscene, defeat the 16 disguised Wutai Sentries (210 HP each). On Normal they deal light damage; on a fresh Hard file, keep your distance and cast spells so they cannot stagger you in a group. Winning earns Come and Get It.',
      'Temporary training Materia: Try out Firaga, Thundaga, Blizzaga, Assault Twister, and Potions while you have them. These are just for the simulation—your gear resets once the Prologue ends. The Shinra Building Shop is already open in your menu whenever you need healing items.',
      {
        reunionHd:
          'The Behemoth fight introduces the Digital Mind Wave (DMW), the slot reels in the top-left corner that spin automatically using SOLDIER Points (SP) and can give you battle bonuses. If the portraits line up and give you a Limit Break, follow the on-screen prompt to use it before the fight ends.',
        psp2007:
          'The Behemoth fight introduces the Digital Mind Wave (DMW), the slot reels in the top-left corner that spin automatically using SOLDIER Points (SP) and can give you battle bonuses. If the portraits line up and give you a Limit Break, it plays right away and the fight pauses.',
      },
      'Behemoth: Move behind it for two or three guaranteed critical hits, then roll clear when it winds up a tail sweep or Gyro Tail. Block or roll when it lunges with Heave. If you step back to stay safe, Blizzaga and Firaga both hit hard on its large body.',
      'After Behemoth falls, save when prompted before moving on to the Shinra briefing. Your first Limit Break earns Prove Your Honor to Me in Reunion.',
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
      hpNote: '7,870 HP Normal (PSP Hard: 9,230)',
      pspHpNote: '7,870 HP Normal / 9,230 Hard (PSP)',
      weaknesses: 'None; Blizzaga and Firaga work well because of its large hitbox.',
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
      'Defeat all 16 enemy groups inside the Fort Tamblin Corridor (11 open groups, 3 rotating walls, and 2 watchtowers) before stepping through the north door. Leaving early permanently misses Hero of the Wutai War? and the Fire Armlet.',
    editionDelta: {
      reunionHd:
        'The map marks watchtowers and rotating walls once you’ve found them. Watch for the Ability Gauge when a boss charges a special move. Attack to weaken the move, or empty the bar to cancel it.',
      psp2007:
        'Ifrit’s Hellfire cannot be interrupted on PSP (~400 damage), so earning the Fire Armlet for clearing all 16 groups helps a lot.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Register for Missions in the Briefing Room, grab the hidden gear in Supply Pod #6, clear all 16 enemy groups inside Fort Tamblin for Lazard’s top reward, defeat Vajradhara Wu & Tai, and beat Ifrit.',
    steps: [
      'Register at the Mission terminal: Read the tutorial mail, tell Kunsel "I read it all!", and use the terminal in the next room. Missions are short battles you can start from a save point to earn gear, items, or shops. Finish Shinra’s Basic Training (M1-1-1) to continue the story: defeat 8 Sentries and collect an Elixir. After that first one, missions are optional.',
      'Supply Pod #6 secret: Open Supply Pod #6 near Kunsel once to get a Bronze Bangle and equip it. Check that same locker 20 more times for a hidden Cursed Ring (+10 to all stats and +10% HP/MP/AP, but it freezes your DMW so you cannot level up or roll Limit Breaks—leave it unequipped for a normal run). Return to the Briefing Room and tell Angeal "I’m all set!" to deploy.',
      'Mt. Tamblin and Fort Gate: Beat the 3 Privates and follow the mountain path to the save point. At the fort gate, pull back from the gunners on the wall while you clear the ground troops, then cast Fire or Blizzard on the 3 Privates up top. Heal before heading inside.',
      'Corridor, groups 1–4: The first Sergeant and two Privates count toward your score. Head west past the entry tower to fight group 2 and open the Soma chest, then follow the corridor through group 3 (a Foulander and two Privates) and group 4 around the corner. Hit Foulanders with Blizzard to stop their Fire spells.',
      'Corridor, groups 5–8: After the rotating-wall ambush, turn back and examine that same rotating wall to trigger a second ambush. Open the Potion chest and the empty chest right after it—checking the empty chest spawns a Sergeant and three Privates. Follow the passage to the next pair of Foulanders.',
      'Corridor, groups 9–13: Pass under the arch to fight two Foulanders and two Privates. Enter the northwest dead end for a fight and an Ether chest, then examine the rotating wall beside that chest for another fight. Check the southern watchtower for two Foulanders and two Sergeants. After the phone call, backtrack to the watchtower near the entrance and examine it to fight three Sergeants.',
      'Corridor, groups 14–16: Return to the southern tower and open the Hi-Potion chest behind it. Continue east to the riflemen and pick "Charge!" or "I’ll find a different route." to circle around the last rotating wall. Once you pass it, examine that wall again to fight three Foulanders. Defeat the last three Foulanders guarding the north door and open the Ether chest in the corner before leaving.',
      'Check your count before exiting: Confirm all 16 groups are down before stepping into the courtyard. If a prompt warns you that enemies remain, choose to stay and finish them. Lazard’s reward after the arena depends on your score: 16 groups = Fire Armlet, 14–15 = Phoenix Down, 11–13 = Bulletproof Vest, and 10 or fewer = Elixir.',
      'Courtyard and Vajradhara Wu & Tai: Take the west path for a Hi-Potion chest, backtrack and take the east path for Earrings (+5 MAG—equip them), then save. Examine the central shrine to fight 3 Crescent Unit Lux (1,055 HP each). Walk north for a cutscene with Yuffie, save again with Ethers and Blizzard ready, and enter the arena against Vajradhara Wu & Tai (2,900 HP each). They have high physical defense (27–28 VIT) but only 1 SPR, so focus Blizzard on one twin until it falls.',
      'Lazard’s reward and Ifrit: After the cutscene, collect your Fire Armlet and Hero of the Wutai War? from Lazard. Clear the 3 Genesis Copies (720 HP each), save at the Animal Trail, equip your Fire Armlet and Blizzard, and defeat Ifrit (6,720 HP) to end Chapter 1.',
    ],
    pickups: [
      {
        id: 'pk-ch1-hero-wutai',
        name: 'Hero of the Wutai War? (All 16 Fort Tamblin Groups — Fire Armlet)',
        location: 'Fort Tamblin Corridor: 11 open groups, 3 rotating walls, and 2 watchtowers (before the north door)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Vajradhara Wu & Tai', 'Ifrit'],
    boss: {
      name: 'Ifrit',
      hpNote: '6,720 HP Normal (PSP Hard: 19,630) · Preceded by Vajradhara Wu & Tai (2,900 HP each)',
      pspHpNote: '6,720 HP Normal / 19,630 Hard (PSP) · Preceded by Vajradhara Wu & Tai (2,900 HP each)',
      weaknesses: 'Weak to Ice (200%) · Absorbs Fire',
      abilityGaugeTip:
        'Cast Blizzard or Blizzara as soon as Hellfire starts charging to drain the Ability Gauge and cut or cancel the blast.',
      strategy: [
        'Against Vajradhara Wu & Tai, focus Blizzard on one twin until it falls so they cannot use their team attack. Roll to the side when either twin draws its weapon back.',
        'Before fighting Ifrit, equip the Fire Armlet to halve fire damage and Earrings to raise your magic power. Use Blizzard or quick attacks from behind, and roll sideways past Flame Shot.',
        'Keep your HP full before Hellfire lands on PSP. In Reunion, save a Limit Break or spam Blizzard to drain the Hellfire gauge.',
      ],
      rewards: "He Wouldn't Betray Us (Bronze)",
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
      'These Midgar characters stay available until you leave Midgar at the end of Chapter 7 (PSP Chapter 8), but joining the first three fan clubs and accepting M1-2-1 and M8-2-1 now saves backtracking later and gives useful early Materia.',
    editionDelta: {
      reunionHd:
        'Tseng joins your DMW (Air Strike) automatically. Save Points fully heal HP, MP, and AP, and new mission unlocks notify you on screen.',
      psp2007:
        'Save points don’t heal automatically on PSP. For a free full heal and Raise, choose the first option when you talk to the woman near the Shinra Building Entrance stairs. This also removes any temporary HP, MP, or AP above your usual maximum.',
    },
    tags: ['Base Story', 'Midgar Cutoff (Ch. 7)'],
    summary:
      'Open Supply Pod #6 for Thunder, join the first three Fan Clubs around Sector 8 and LOVELESS Avenue, unlock M1-2-1, and visit the 49F Materia Room for the six Mako Stone missions.',
    steps: [
      'Briefing Room Supply Pod #6: Do not talk to Tseng yet. Open Supply Pod #6 for Thunder Materia, then walk out the Briefing Room door so Kunsel escorts you to Sector 8 Fountain Plaza.',
      'Sector 8 Fountain Plaza (first 2 Fan Clubs): Walk south of the central fountain to the three women. Talk to the Genesis Fan to join Red Leather, then talk to the Angeal Fan next to her to join Keepers of Honor. The Sephiroth fan will not let you join until a later chapter.',
      'LOVELESS Avenue (3rd Fan Club and M1-2-1): Take the north exit from Fountain Plaza and go straight into the alley beside Goblins Bar to join the LOVELESS Study Group. Then talk to the Shinra Captain in the southeast corner to unlock M1-2-1: Challenge from Security.',
      'Craftsman Monthly reward: Clear M1-2-1 through M1-2-6 from any Save Point and report back to that same Captain before leaving Midgar in Chapter 7 (PSP Chapter 8) to get Craftsman Monthly—hold on to it for a later Midgar side quest. Against the Guard Spider in M1-2-6, use Thunder or strike from behind and roll away when it charges EM Field.',
      'Shinra Building Entrance and 49F Materia Room: Head west into the Shinra Building Entrance. Optional: talk to the woman near the stairs (first option) for a free full heal and Raise (one automatic revival if you fall in battle). Go through the north doors, ride the elevator to 49F, and enter the Materia Room on the west side to unlock M8-2-1 through M8-2-6 from the researcher.',
      'Turn in all 6 Mako Stones: Clear M8-2-1 through M8-2-6 and pick the first option each time you hand a stone to the researcher. You get Esuna for SPR, Poison for VIT, Silence for MAG, Silence Blade for HP, Gravity for ATK, and Regen for LCK. Turn in all six for Master Mako Stone Miner. Bee Swarm has high physical defense; use Fire or Fira with Barrier, or come back for the last two missions once you’re stronger.',
      'Optional early missions and departure: M8-1-1 is now open if you want to unlock Ifrit on your DMW. Clearing M1-2-1 also gives Shinra Alpha (+40 VIT), M4-1-5 holds Barrier, and M6-3-4 holds Crystal Gloves (+20 ATK/MAG and ailment protection). When ready for Banora, return to the 49F Briefing Room and tell Tseng "I’m ready."',
    ],
    pickups: [
      {
        id: 'pk-ch2-three-clubs',
        name: 'Join Red Leather, Keepers of Honor, and LOVELESS Study Group',
        location: 'Sector 8 Fountain Plaza (south) and LOVELESS Avenue (north alley)',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch2-m1-2-1',
        name: 'Unlock M1-2-1 (clear M1-2-1 through M1-2-6 and report back for Craftsman Monthly)',
        location: 'Shinra Captain — southeast Sector 8 LOVELESS Avenue',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch2-m8-2-1',
        name: 'Unlock M8-2-1 through M8-2-6 and turn in all 6 Mako Stones',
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
      "Inspect all 5 glowing Lifestream spots before entering Banora Factory, or they will not drop items during the escape. Save before exiting the factory so you can retry if you miss any of the 10 shells (Slicin' SOLDIER) or run out of time collecting the 5 items before entering Angeal's house (Banora Treasures).",
    editionDelta: {
      reunionHd:
        'Cutting all 10 shells earns a 45-second escape timer (fewer cuts reduce both time and Gil), and blue lock-on rings show slash timing. Bahamut has 11,740 HP and an interruptible Megaflare Ability Gauge.',
      psp2007:
        'Cutting all 10 shells earns a 60-second escape timer (scales from 20 to 60 seconds and 0 to 1,500 Gil). Bahamut has 8,740 HP.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Beat Guard Spider in the Apple Orchard, inspect all 5 glowing Lifestream spots around Banora, clear the Factory, cut down all 10 shells, sprint for all 5 treasures, and defeat Bahamut.',
    steps: [
      'Apple Orchard and Guard Spider: Beat the opening 2 G Assassins (720 HP each) and follow the orchard path to the Save Point. Equip Thunder for Guard Spider (7,225 HP, weak to Thunder): circle behind its slow body while dodging Robot Claw, EM Field, and Spider Web (which causes Stop). Grab the X-Potion chest near the gate and join Tseng.',
      'Banora Village (Lifestream spots 1–3): Open the Hi-Potion chest just left of Tseng and the Remedy chest behind the left house in the square. Skip knocking on doors unless you want to fight Blood Tastes (914 HP). Inspect all three village sparkles: #1 by the house opposite Angeal’s (Phoenix Down), #2 by the well (Ether), and #3 just outside Angeal’s house to the south (Elixir).',
      'Angeal’s House and cliffside (Lifestream spots 4–5): Go inside for the scene with Gillian, open the indoor chest for 5 Gil, and step outside to beat 3 G Assassins. At the fork, inspect Spot #4 beside the crates (Soma). Take the east cliff path instead of the left shortcut, grab the Hi-Potion and MP Up chests along the left wall, inspect Spot #5 on the cliff rock left of Tseng (X-Potion), and talk to Tseng to enter the factory.',
      'Banora Factory (no map): Beat 3 G Assassins at the door and take the narrow walkway for a 500 Gil chest. Equip Thunder before heading down the stairs into Heli Gunner (1,850 HP, weak to Thunder—take it out first) and 7 G Assassins. Grab the Elixir chest tucked under the upper-left stairs and the Remedy chest along Tseng’s path. After the Genesis scene, make a manual save at the Factory Save Point before stepping outside.',
      {
        reunionHd:
          "10-Shell Minigame (Slicin' SOLDIER): Outside the door, grab the Bronze Armlet chest to the right and X-Potion chest to the left, then run down the valley. Slash each shell as it flashes red and shows a blue lock-on ring. For the 10th shell, the camera moves behind it—wait for the blue ring before slashing. Going 10 for 10 earns 1,500 Gil and the full 45-second timer; reload your Factory save immediately if you miss even one.",
        psp2007:
          "10-Shell Minigame (Slicin' SOLDIER): Outside the door, grab the Bronze Armlet chest to the right and X-Potion chest to the left, then run down the valley. Slash each shell when its fuse pings and flashes red. For the 10th shell, the camera moves behind it—watch its ground shadow slow near Zack’s feet (about 1.5 seconds after the launch sound). Going 10 for 10 earns 1,500 Gil and the full 60-second timer; reload your Factory save if you miss one.",
      },
      'Timed return sprint (Banora Treasures): As soon as the timer starts, pick up the Soma at the crate fork (Spot #4). Sprint up the east cliff toward Tseng’s lookout for the X-Potion (Spot #5), then run back past the crates into the village. Pick up the Phoenix Down by the opposite house (Spot #1), the Ether by the well (Spot #2), and the Elixir outside Angeal’s house (Spot #3), then run inside Angeal’s house before the timer hits zero.',
      'Cliffside boss — Bahamut: Save before triggering the final scene, equip Barrier and Thunder or Blizzard, and defeat Bahamut (11,740 HP in Reunion, 8,740 HP on PSP) to finish the chapter.',
    ],
    pickups: [
      {
        id: 'pk-ch2-slicin-soldier',
        name: "Slicin' SOLDIER (Cut All 10 Shells for 1,500 Gil and the Full Timer)",
        location: 'Banora Factory Exit Airstrike (reload your Factory save if you miss one)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch2-banora-treasures',
        name: 'Banora Treasures (All 5 Lifestream Items Before the Timer Ends)',
        location: 'Inspect all 5 spots before entering the factory, then grab Soma, X-Potion, Phoenix Down, Ether, and Elixir on the way back',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Guard Spider', 'Bahamut'],
    boss: {
      name: 'Bahamut',
      hpNote: '11,740 HP Reunion Normal (PSP: 8,740 Normal / 20,270 Hard)',
      pspHpNote: '8,740 HP Normal / 20,270 Hard (PSP)',
      weaknesses: 'None',
      abilityGaugeTip:
        'Hit Bahamut with Thunder, Blizzard, and stored Limit Breaks while Megaflare charges to lower its damage.',
      strategy: [
        'Cast Barrier early. Roll or guard through its Jump shockwave, land three slashes, roll behind it as its left arm swings back for three critical hits, and repeat.',
        'Keep Thunder or Blizzard ready whenever Bahamut perches on the outer cliffs to cast Lightning Bolt.',
        'Megaflare deals about 62.5% of your current HP and cannot knock you out on its own. Heal right after it lands.',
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
      'When the elevator stops during the Shinra attack, pick "Get off and look around" and rescue all 5 groups (3 on the 49F SOLDIER Floor and 2 on LOVELESS Avenue) for Everyone’s Hero. Mako Reactor 5 closes this chapter, so bring Poison and Silence protection.',
    editionDelta: {
      reunionHd:
        'G Eraser has 11,900 HP on Normal (reported for Hard too, but not confirmed). Pile, Cutter, and Shot Machine have 11,253, 10,780, and 9,658 HP on Normal. Materia Fusion previews the result before you confirm.',
      psp2007:
        'G Eraser has 8,400 HP (and drops Barrier), and Pile, Cutter, and Shot Machine have 10,230, 9,800, and 8,780 HP.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar Cutoff (Ch. 7)'],
    summary:
      'Grab Star Pendant from Supply Pod #6, clear Hojo’s 4 VR trials, unlock M7-1-1 and M2-1-1/2, earn your SOLDIER 1st Class promotion and Materia Fusion, rescue all 5 groups during the Shinra HQ attack, defeat G Eraser, and clear Mako Reactor 5.',
    steps: [
      '49F sweep and VR trials: Open Briefing Room Supply Pod #6 for a Star Pendant, and talk to the SOLDIER 3rd Class inside the Briefing Room to unlock M7-1-1 (clearing M7-1-1 through M7-1-6 and reporting back before leaving Midgar gives Premium Tires). Head to the Training Room and clear all 4 VR Data trials for Hojo: 2 Wutai Privates and a Foulander, 3 Guard Hounds, 2 Blood Tastes, and Experiment No. 88 (9,999 HP, 200% weak to Thunder—cast Thundara from behind) to earn First-Rate SOLDIER.',
      'Sector 8 and LOVELESS Avenue unlocks: Check in with the Genesis and Angeal fans at Fountain Plaza for newsletters, then climb the southeast stairs to talk to the man up top for M2-1-1. Walk north to LOVELESS Avenue and speak to the woman in gray near the entrance for M2-1-2, plus the alley Genesis fan for mail.',
      'SOLDIER 1st Class promotion: Ride the elevator to the Director’s Office. After the promotion, you have 6 Materia slots instead of 4, get Fire and Blizzard, and can turn spare Materia into SOLDIER Points with SP Convert.',
      'Materia Fusion: Open Materia Fusion in the main menu and pick two spare pieces of Materia. Fusion spends SOLDIER Points to make a new piece of Materia, which can gain a new skill or a higher stat bonus. Try it now for Got Materia Fusion Down in Reunion, then return to the Director’s Office to continue.',
      'Shinra HQ rescues 1–3: Choose "Get off and look around" when the elevator stops. Defeat 3 Red Saucer Is outside the elevator for the first rescue. Go down the west hall and defeat 4 more to save the injured SOLDIER 3rd Class, who gives you an Ether. In the Training Room, keep your back to the wall while fighting 6 Red Saucer Is, then tell the two employees "I won\'t tell anyone." for 5,000 Gil.',
      'Entrance waves and LOVELESS Avenue rescues 4–5: Save on 49F, equip Barrier and Gravity, and ride to the Entrance. Defeat 1 Sweeper and 1 G Avenger, then survive four back-to-back waves (2 Sweepers and 2 G Avengers, 5 Red Saucer Is, 3 G Avengers and 2 Red Saucer Is, then 4 Sweepers). Cissnei joins your DMW at Fountain Plaza. Save, enter LOVELESS Avenue, and finish Rescue #4 on the left (1 Sweeper and 1 G Avenger for Earrings) and Rescue #5 on the right (1 Sweeper and 2 Red Saucer Is for an Amulet) to earn Everyone’s Hero.',
      'LOVELESS Avenue, G Eraser: Bring Barrier and Poison. Attack from behind to stagger him, step clear of his Combo Attack so you do not get Stunned, and heal before Scorcher. Afterward, Cissnei unlocks the Research Dept. QMC shop—stock up on Libra or status accessories if you need them before the reactor.',
      'Mako Reactor 5, lower walkway: Save, beat the A-Sahagin (roll when it lands Jump), then turn back after the cutscene. Approaching the ladder left of the Save Point brings the Treasure Princess mail and opens M8-4-1. Climb down the ladder, take the right passage down a second ladder, open the Hi-Potion and Shinra Alpha chests beside the generator, and turn its valve to open the far door.',
      'Mako Reactor 5, upper walkway: Climb back up one ladder, take the other catwalk, and turn the valve that drops a ladder. Climb it, pass Sephiroth, and turn the far valve to lower the bridge back to the Save Point. Take the ladder next to this valve and follow the long walkway to Sephiroth and the opened door, using ranged magic on A-Ahrimans that float off the catwalk.',
      'Secret Facility: Inspect all three files—by the cot near Sephiroth, at the control panel left of the Save Point, and by the floodlight near the stairs. Save, then talk to Sephiroth to start the chase.',
      'Plate Interior: Chase Hollander into the first room north and check behind the door. Step back into the hall and go left to fight 3 G Avengers. At the next fork, check the right dead end for Hi-Potion ×2, then follow the main path and grab MAG Up by the boxes on the right before the two A-Sahagins blocking the north path.',
      'Outer Section: Turn left for the Circlet chest, then head south to save. Equip Barrier, ranged magic, and Poison/Silence protection (Star Pendant and White Cape) before walking past the Save Point into Pile, Cutter, and Shot Machine.',
    ],
    pickups: [
      {
        id: 'pk-ch3-first-rate',
        name: 'First-Rate SOLDIER (All 4 VR Trials, Including Experiment No. 88)',
        location: 'Shinra HQ 49F Training Room — Hojo (available until leaving Midgar)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch3-m7-1-1',
        name: 'Unlock M7-1-1 (clear M7-1-1 through M7-1-6 and report back for Premium Tires)',
        location: 'SOLDIER 3rd Class — Shinra HQ 49F Briefing Room',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch3-m2-1-1-2',
        name: 'Unlock M2-1-1 and M2-1-2 (Monster Research chain)',
        location: 'Sector 8 Fountain southeast upper stairs man and LOVELESS Avenue woman in gray',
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
        name: "Everyone's Hero (Rescue All 5 Groups)",
        location: 'Choose "Get off and look around" in the elevator: 3 on 49F and 2 on LOVELESS Avenue',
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
          { name: 'Fire / Blizzard / Thunder / Cure / Libra', price: '1,000 Gil', note: 'Libra helps pass stats along in Materia Fusion' },
          { name: 'Esuna', price: '3,000 Gil' },
          { name: 'Star Pendant / White Cape / Headband', price: '3,000 Gil' },
        ],
      },
    ],
    boss: {
      name: 'Pile, Cutter & Shot Machine',
      hpNote: 'Pile 11,253 · Cutter 10,780 · Shot 9,658 Reunion (PSP: 10,230 / 9,800 / 8,780)',
      weaknesses: 'Pile: Ice (Reunion) · Cutter: Thunder (Reunion) · All immune to Gravity and status ailments',
      abilityGaugeTip:
        'Stay behind one machine at a time and interrupt its charges with Thunder, Ice, or stored Limit Breaks.',
      strategy: [
        'Cast Barrier right away and equip Poison and Silence protection (Star Pendant and White Cape, or Crystal Gloves from M6-3-4).',
        'Take out Shot Machine first to stop its defense-piercing Missiles and Silence Gas.',
        'Defeat blue Pile Machine second (roll sideways past its straight-line Partisan charge), then flank yellow Cutter Machine last while watching for Stun Chainsaw and Poison Gas.',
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
    title: 'Sector 5 Slums, Aerith Affection Route, and Market Minigames',
    area: 'Sector 5 Slums Church · Street · Market · Sector 6 Park',
    cutoffWarning:
      'Good Match For Aerith is decided the moment you leave Sector 5 Market south to Bruno in this chapter. Follow the wallet route for 60 affection, then add at least 15 more from the perfume and materia minigames. The three minigames themselves remain playable until you leave Midgar.',
    editionDelta: {
      reunionHd:
        'Godlike requires returning all 20 materia in under 14 seconds (13 seconds or less). M7-2-1, M7-2-2, and M7-2-5 also open now for Item Fusion and two extra accessory slots.',
      psp2007:
        'The top Materia Collector reward takes 23 seconds or less on PSP (100 Gil and +5 affection). M7-2-1, M7-2-2, and M7-2-5 open here for Item Fusion and extra accessory slots.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar Cutoff (Ch. 7)'],
    summary:
      'Wake up in the Sector 5 Church, optionally unlock Item Fusion and extra accessory slots in M7-2, follow the +60 affection wallet route, clear all three Market minigames, earn Bruno’s approval and Steal Materia, and unlock M2-1-3 and M2-1-4.',
    steps: [
      'Sector 5 Church and optional M7-2 upgrades: Aerith joins your DMW (Healing Wave). Turn right for an Ether ×2 chest in the corner, then save. Optional power boost right now: clear M7-2-1 for the Item Fusion Tome (lets you add items during Materia Fusion to boost stats), M7-2-2 for the Keychain (3rd accessory slot), and M7-2-5 for the Backpack (4th accessory slot).',
      'Sector 5 Street: Leave with Aerith, beat 2 Hedgehog Pies (1,512 HP, immune to Fire), and talk to the girl by the east wall opening on Sector 5 Street to unlock M2-1-4. Step through the south gate into the Market to trigger the wallet theft.',
      'Wallet hunt, shop clerks (+30): Try the south gate first. Then talk to all three shop clerks: the accessory shop in the southwest, Item World on the west side, and Shopping Paradise in the northeast. Each adds 10 affection and gives you a thank-you item once you get your wallet back.',
      'Wallet hunt, residents (+20): Choose "Wait a little longer" 10 times with the girl in the southeast (+1 each). Give the boy in the northwest 5 Potions (+2 each), which also lowers his number-game fee from 100 Gil to 50 Gil.',
      'Wallet hunt, Aerith (+10): She appears to the north after you talk to three people, but finish the steps above first. Talk to Aerith and walk a loop around the market. When you catch the boy, pick the second option, "I’ll go buy the medicine for you." (The first option only gives +5.)',
      'Recover the wallet and unlock M2-1-3: Head north to Slum Street, go through the east opening, and defeat 3 Worms (3,300 HP; dodge Thread to avoid Stop, and use Gravity or back attacks). Back in the Market with 60 affection banked, talk to the southeast girl to unlock M2-1-3, then save.',
      'Perfume minigame (Master Blender): Note the target number of drops. Drip = 1, DripDrip = 2, and Splash! = 10. Press stop on the exact cue that reaches the total instead of waiting for the next sound. One exact blend earns Master Blender and +5 affection (being off by 1–2 gives +3, 3–4 gives +1, and 5 or more subtracts 1). Nail three exact blends for +15 affection, or two plus the top materia-collection time.',
      'Number game (Bingo!): Pay the 50 Gil entry fee to the northwest boy, then ask Aerith for her guess—above 50 affection she narrows it to two numbers. Pay 50 Gil more for the boy’s three-number hint and pick the number on both lists. If more than one number overlaps, try again. Bingo! does not add affection.',
      'Materia pickup (Godlike): Sprint and tap Interact as you run. Start on the west side, zigzag along the south edge past the station exit, head north past the Save Point, zigzag west across the north side, grab the last orb in the northwest corner, and talk to the clerk to stop the clock. Under 14 seconds earns Godlike in Reunion (23 seconds or less is the top time on PSP), awarding 100 Gil and +5 affection.',
      'Park scene and Bruno’s approval: Pick up your Soma, Hi-Potion, and Remedy from the southwest clerk, then finish the Sector 6 Park scene. Make sure you have at least 75 affection before leaving the Market’s south gate ("I’m ready!"). Bruno calls you a good couple for Good Match For Aerith. Equip the Steal Materia he gives you before the next stop.',
    ],
    pickups: [
      {
        id: 'pk-ch4-master-blender',
        name: 'Master Blender (one perfect perfume; repeat for +5 affection each)',
        location: 'Sector 5 Slums Market — northeast Shopping Paradise',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-bingo',
        name: 'Bingo! (match the overlap between Aerith’s 2-number hint and the boy’s hint)',
        location: 'Sector 5 Slums Market — northwest boy (50 Gil fee after giving 5 Potions)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-godlike',
        name: 'Godlike (return all 20 materia in under 14 seconds in Reunion)',
        location: 'Sector 5 Slums Market — west Item World (+5 affection)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-good-match',
        name: 'Good Match For Aerith (75+ hidden affection when leaving to Bruno)',
        location: 'Exit Sector 5 Market south to Bruno after the wallet route and minigames (this chapter only)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-m2-1-3-4',
        name: 'Unlock M2-1-3 and M2-1-4',
        location: 'Southeast Market girl (after the wallet) and Sector 5 Street girl by the east wall',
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
      'Equip Steal before pressing the 67F bridge switch for Cell Raider (steal 6 Jail Cell Keys and open all 18 chests across 6 cells within 3 minutes). Also finish the east Mako Recovery Unit and Hojo’s 3-question quiz before telling Hojo you are ready.',
    editionDelta: {
      reunionHd:
        'Bahamut Fury has 16,000 HP on Normal (24,000 on Hard), halves Fire, Ice, and Thunder, and has an Exaflare Ability Gauge you can damage to weaken the blast.',
      psp2007:
        'Bahamut Fury has 18,000 HP on Normal and drops Thundara.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Clear the 4-wave Sector 0 Highway ambush and G Warrior, loot Sample Storage, complete all 4 Fusion Chamber tests including the 67F cell raid, and defeat Bahamut Fury.',
    steps: [
      'Sector 0 Highway (no map): Save first. Equip Steal and Barrier, plus a Flame Armlet against fire or White Cape against Silence. Defeat 3 G Assailants (2,040 HP), 2 Moth Slashers (3,500 HP; dodge Drill), and 6 more G Assailants. G Warrior comes last (8,290 HP). Dodge Twin Kick, Fira, and Silence, then land two or three hits from behind. You can steal Venom Shock or, rarely, Mute Shock.',
      '67F Sample Storage to Fusion Chamber: Save on 67F (the cells are locked for now). Clear the hallway fights heading west into Sample Storage, open both chests for an X-Potion and Remedy, and take the elevator up to the Fusion Chamber. Talk to Hojo to activate all four devices; if you talk to him early, pick "Maybe not..." until all four are done.',
      'Device #1 (west computer): Choose "You have to touch!" to fight 3 Worms with temporary Materia: Proto Spellblade, Cura, and HP, MP, and AP Turbo. Win or lose, you return fully healed.',
      'Device #2 (east computer — Precise Restoration): The display counts 5, 4, 3, then hides the countdown. Keep counting and confirm at zero (5 seconds after the start) for 100% recovery and 100 SP. Ignore the animation afterward. If you get 60 SP or less, try again without reloading.',
      'Device #3 (center pod — Of Significant Worth): Answer Hojo’s three questions with: "A SOLDIER operative like Sephiroth" (300 SP), "State-of-the-art science and technology" (400 SP), and "A person unafraid to challenge Shinra" (300 SP) for 1,000 SP total.',
      'Device #4 (bridge switch — Cell Raider): Save first and check that Steal is equipped. Press the switch ("Push a button.") to start a 3-minute timer—it pauses during battles and in menus, so heal from the menu. Ride back down to 67F, find all 6 roaming Experiment No. 97 enemies (2,203 HP; 3 in the east hall, 1 in the center, 2 in the north cellblock), and steal a Jail Cell Key from each one before defeating it.',
      '67F cells, west row from the entrance: Cell 1 holds Ether, Silence, and ATK Up. Cell 2 holds Cure, 2,000 Gil, and 500 Gil. Cell 3 at the far end holds Potion, HP Up, and Blizzard.',
      '67F cells, east row heading back toward the entrance: Cell 4 holds Hi-Potion, 2 Gil, and Remedy. Cell 5 holds Fire, Potion, and Hi-Potion. Cell 6 holds Soma, Thunder, and 3,000 Gil. After looting all 18 chests, head west and ride back up to Hojo before 0:00 for Cell Raider.',
      'Bahamut Fury: Save, equip HP Up, Regen, Barrier, and Cura or Ethers, then tell Hojo "Of course I am!" to face Bahamut Fury and end the chapter.',
    ],
    pickups: [
      {
        id: 'pk-ch4-precise-restoration',
        name: 'Precise Restoration (100% / 100 SP on the Mako Recovery Unit)',
        location: 'Shinra HQ 67F Fusion Chamber — counts 5, 4, 3, then press confirm at 0 seconds (5.0s)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-significant-worth',
        name: 'Of Significant Worth (Hojo’s 3-Question Quiz — 1,000 SP)',
        location: 'Shinra HQ 67F Fusion Chamber Pod (Sephiroth, Science & Tech, Challenge Shinra)',
        missable: true,
        category: 'trophy-minigame',
      },
      {
        id: 'pk-ch4-cell-raider',
        name: 'Cell Raider (Steal 6 Keys and Loot All 18 Chests in 6 Cells)',
        location: 'Shinra HQ 67F Sample Room — 3-minute timer (equip Steal before touching the switch)',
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
        'Use Assault Twister, melee combos, and stored Limit Breaks to drain the Exaflare Ability Gauge and reduce the blast.',
      strategy: [
        'Cast Regen and Barrier right away. Aerith’s DMW rate is five times higher here, so Healing Wave triggers often.',
        'Do not waste time circling behind it—Bahamut Fury turns to face Zack constantly. Dodge its 2-second windup Claw swipes and long-charge Cluster Sphere.',
        'Hold Guard while it turns invincible for Hexafang, then restore HP, MP, and AP right after Exaflare hits.',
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
      'Talk to the Reporter on the narrow southeast path at Sector 8 Fountain and choose "Let him go." Never report him, or you permanently miss the Reporter mail sender for Mail Completionist.',
    editionDelta: {
      reunionHd:
        'Doing these Midgar tasks now keeps your final Midgar visit easy. Controller rumble helps time the squats rhythm.',
      psp2007:
        'Press X for squats on PSP. Doing these Midgar tasks now keeps your final Chapter 8 Midgar visit easy.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar Cutoff (Ch. 7)'],
    summary:
      'Grab Fira from Supply Pod #6, clear all four Shinra Squats opponents, unlock M6-2-1 and M2-1-5/6, let the Sector 8 Reporter go, catch all 6 Wutai Spies in order, and join The Silver Elite.',
    steps: [
      '49F Briefing Room: Open Supply Pod #6 for Fira. If you already cleared M7-1-1 through M7-1-6, talk to the SOLDIER 3rd Class here to pick up Premium Tires (keep it for a later Midgar side quest).',
      'Training Room squats: Talk to the researcher at the far end and match the rhythm with the on-screen squat button (Triangle on PlayStation in Reunion; X on PSP). Speed 1: press when Zack’s hands line up with his feet. Speed 2: hands line up with his sword. Speed 3: arms reach furthest back. Speed 4: press as soon as Zack ducks. Every 5 good squats speeds him up, and any miss resets the speed.',
      'Squat prizes: Beat the Infantryman with 21 squats (Shinra Lunch Cart Specs), the Captain with 29 (Shinra Ceramic), the SOLDIER 3rd Class with 41 (Shinra Treads), and the SOLDIER 2nd Class with 52 (Shinra Solder and Shinra’s Squats Champion). Keep all four items for a later Midgar quest.',
      'Shinra HQ Entrance: On 1F near reception, talk to the City Planning Executive to unlock M6-2-1 (clearing M6-2-1, M6-2-3, and M6-2-6 unlocks the Sector 8, Sector 5, and Sector 6 shops plus Shop News mail). Upstairs by the 2F elevators, talk to the trooper for M2-1-5.',
      'Exhibit Room: Once M2-1-1 through M2-1-5 are cleared, go through the door by 1F reception and talk to the researcher in front of the world map to unlock M2-1-6. Clear it and return to him before leaving Midgar to pick up Mythril Tools.',
      'Sector 8 Fountain — Reporter mail: Follow the narrow southeast path and stairs to the hiding Reporter and choose the second option, "Let him go." Reporting him permanently locks his mail sender.',
      'Wutai Spies 1 and 2: Take the north exit from Fountain Plaza, grab mail from the alley Genesis fan, and accept the spy hunt from the SOLDIER 2nd Class. Talk to each spy three times in strict order. Spy #1 is the man pacing outside the northwest LOVELESS theater (M4-3-1). For Spy #2, take the east Fountain stairs through Sector 1 Station to Sector 5 Market and find the trooper near the Save Point (M4-3-2).',
      'Wutai Spies 3 and 4: Return to Shinra HQ and climb the Entrance stairs. Walk up to the 2F elevators, then back away toward the stairs until you hear a chime and an employee steps out—talk to him three times (M4-3-3). If he does not spawn, ride the elevator up and back down first. Spy #4 is the woman talking to a man at the top of the east Fountain stairs (M4-3-4).',
      'Wutai Spies 5 and 6: Return to the Shinra Exhibit Room and talk three times to the employee facing the rocket (M4-3-5). Then head back through Sector 1 Station to Sector 5 Market, go north to Slum Street, and take the east wall opening into Sector 6 Park. Talk three times to the boy in the camouflage cap for M4-3-6, Walnut Wood, and Wutai’s Nemesis. Clear M4-3-6 later to unlock The Happy Turtle shop.',
      'Sector 6 Park — The Silver Elite: Walk to the north side of the park and pass the Sephiroth fan’s quiz with: 1) Masamune, 2) Super Nova, and 3) His left hand.',
      'Depart for Modeoheim: Grab a free heal and Raise from the Shinra Entrance employee if you want, then walk to the Sector 5 Church Entrance to board Tseng’s helicopter. You will return to Midgar one more time before the permanent cutoff.',
    ],
    pickups: [
      {
        id: 'pk-ch5-squats',
        name: "Shinra's Squats Champion (21, 29, 41, and 52 Squats — 4 Key Parts)",
        location: 'Shinra HQ 49F Training Room — far-end researcher (available until leaving Midgar)',
        missable: true,
        category: 'wagon-part',
      },
      {
        id: 'pk-ch5-wutai-spies',
        name: "Wutai's Nemesis (All 6 Spies in Order — M4-3-1 through M4-3-6 and Walnut Wood)",
        location: 'Start with the SOLDIER 2nd Class on LOVELESS Avenue (for Spy #3, approach the 2F elevator and back away)',
        missable: true,
        category: 'mission-unlock',
      },
      {
        id: 'pk-ch5-silver-elite',
        name: 'Join The Silver Elite (Masamune / Super Nova / His left hand)',
        location: 'Sector 6 Slums Park — north side (available until leaving Midgar)',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch5-reporter',
        name: 'Reporter Mail Sender — Choose "Let him go."',
        location: 'Sector 8 Fountain Plaza — narrow southeast path and stairs',
        missable: true,
        category: 'mail',
      },
      {
        id: 'pk-ch5-m2-m6-unlocks',
        name: 'Unlock M2-1-5 (2F Trooper), M2-1-6 (Exhibit Researcher), and M6-2-1 (City Planning Exec)',
        location: 'Shinra HQ Entrance 1F/2F and Exhibit Room',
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
        'Cloud (Meteor Shots) and Genesis (Apocalypse) join your DMW here. Hold L1 in blue cover zones to crouch, and drain the Ability Gauge during Black Flurry and Unleashed Wrath.',
      psp2007:
        'Hold Circle to crouch and tap X to squat for warmth. If you want Dispel before Genesis, fuse Barrier + Poison.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Meet Cloud in Modeo Ravine, sneak past the facility guards without being seen for all 5 chests, beat Genesis, collect the Bathhouse secrets past A-Griffon, and face [[SPOILER:Ch. 5 Boss|Angeal Penance]].',
    steps: [
      'Modeo Ravine (no map): Follow the East Ravine into the Southwest Ravine to meet Cloud. This unlocks his Meteor Shots on your DMW at five times its usual rate. Backtrack down the long path behind you for a Gris-Gris Bag, which blocks Curse. Continue to North Ravine. Choose Cloud’s first dialogue option if you want to see the guards’ patrols, then make a manual save before entering the facility grounds.',
      'Infiltration, Power Attack and Stop: Squat to warm up while the left guard walks away. Run left for the Power Attack chest, then duck behind the blue crates and crouch. When he walks away again, hug the left wall to the far corner chest for Stop. Squat behind cover whenever needed so your temperature stays above 26.0°C.',
      'Infiltration, Death and exit: Wait in cover at the fork until one guard walks left and the other two move right. Follow the lone guard, slip behind the junk beside the chest, and crouch until he turns away. Open the Death chest, then follow the path past Sprint Shoes and Pearl Necklace to the facility door.',
      'Excavation Facility and Genesis (17,800 HP Reunion / 14,800 PSP): Take the left stairs all the way down for an X-Potion chest, then return to the save point. Equip the Gris-Gris Bag, Poison protection, and Dispel. Ride the elevator down to fight Genesis. Cast Barrier, clear his Defense, Magic Defense, and Regen with Dispel or switch between sword strikes and spells. Guard Black Feathers and dodge Dark Energy. Steal Elixirs if you need them. Winning gets you MBarrier and adds Genesis to the DMW.',
      'Modeoheim Village and Bathhouse Entrance: Step outside, save, and open three village chests for 3,000 Gil, MP Up, and Blizzara. Inside the Bathhouse Entrance, turn right for a Hi-Potion chest, then go downstairs to the wall phone with the blinking red light on the west wall and pick the first option until you hear all 23 voicemails. Open the nearby Ether chest, grab the new glowing orb across from it by the crates for a Power Wrist, then go back upstairs and check the rubble on the left to pick up the Boiler Handle.',
      'Bathhouse Interior and A-Griffon (9,850 HP): Dodge its fast Feather Shots, piercing Maser, and Stun-causing Pressure. Watch for Fira and Drain. If it starts casting Wall, rush behind it to interrupt or remove Wall with Dispel. On PSP it drops Cura. Open the nearby Ether chest (leave the hot-spring chest for now) and go upstairs to check on Cloud and Tseng.',
      'Boiler Room valve, Lightning Armlet, and Dispel: Go downstairs and U-turn northwest under the far stairs for a Force Bracelet chest. Climb those stairs and use the Boiler Handle on the valve to clear the steam. Drop back beneath the stairs for the Lightning Armlet, then walk back to the Bathhouse Interior and wade into the cooled hot spring for Dispel.',
      'Bathhouse 2F Hall — [[SPOILER:Ch. 5 Boss|Angeal Penance]]: Return to the Boiler Room, step through the gap beside the valve to the Save Point, equip Lightning Armlet (or Thunder/Bolt Armlet) and Dispel, and face [[SPOILER:Ch. 5 Boss|Angeal Penance]] to finish the chapter and witness [[SPOILER:the Modeoheim finale|Angeal entrusting the Buster Sword and SOLDIER honor to Zack]].',
    ],
    pickups: [
      {
        id: 'pk-ch5-master-infiltrator',
        name: 'Master Infiltrator (Zero Detections and All 5 Stealth Chests)',
        location: 'Modeo Ravine — Mako Excavation Facility (stay above 26.0°C; reload if caught)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Genesis', 'A-Griffon', 'Angeal Penance'],
    boss: {
      name: 'Angeal Penance',
      spoilerAlias: 'Ch. 5 Boss',
      hpNote: '31,800 HP Normal / 101,760 Hard (Reunion)',
      pspHpNote: '27,800 HP Normal / 79,890 Hard (PSP)',
      weaknesses: 'Weak to Fire and Ice, neutral to Lightning in Reunion (no elemental weakness on PSP). Dispel removes its shields.',
      abilityGaugeTip:
        'Hit it with Firaga, Blizzaga, melee combos, and stored Limit Breaks whenever Unleashed Wrath charges.',
      strategy: [
        'Against Genesis first, wear the Gris-Gris Bag against Black Flurry’s Curse, cast Dispel on his shields and Regen, and alternate between sword strikes and spells.',
        'Against [[SPOILER:Ch. 5 Boss|Angeal Penance]], wear the Lightning Armlet from the Boiler Room (or a Thunder/Bolt Armlet) and stay right behind its flanks. It favors Thunder of Envy when you are behind it, which your armlet cuts or absorbs while you land critical hits.',
        'Cast Dispel as soon as it uses Defense of Lust (Barrier and MBarrier), expect End of Gluttony to heal about 2,400–3,000 HP, heal after Charge of Greed, and keep above 3,000 HP for Unleashed Wrath.',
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
    title: 'Costa del Sol, Lower Junon, General’s Tank, and 12-Wave Gate Defense',
    area: 'Costa del Sol · Lower Junon Lv. 3 & 6 · Upper Junon Lv. 6 Gate',
    cutoffWarning:
      'Stop all 12 waves (30 enemies total) during Defense of the Junon Perimeter before any cross the purple line to earn Immovable Object and MAG Up+.',
    editionDelta: {
      reunionHd:
        'General’s Tank has 22,860 HP on Normal. See the step after Costa del Sol to learn the new sword controls.',
      psp2007:
        'Zack keeps his standard sword combos after equipping the Buster Sword on PSP. General’s Tank has 26,860 HP on Normal.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Reunion HD'],
    summary:
      'Clear the beach ambush in Costa del Sol, push through Lower Junon Levels 3 and 6, beat General’s Tank without letting it summon fresh adds, and hold the Upper Junon security gate through all 12 waves.',
    steps: [
      'Costa del Sol beach ambush: Defeat 13 G Divers (3,440 HP each, three at a time; watch for the delayed third shot and four-hit Fin Kick). Afterward Zack deploys to Junon carrying the Buster Sword.',
      {
        reunionHd:
          'Buster Sword Battle Stance and Proficiency (Reunion only): In Junon, press Square + Cross on PlayStation, X + A on Xbox, or Y + B on Switch to spend 10 AP and take Battle Stance, which blocks hits and lets your next attack hit harder. Guard hits and defeat enemies with a Strong Attack or a yellow Command Materia while in stance to raise Proficiency and unlock new sword skills.',
      },
      'Lower Junon Levels 3 and 6: Beat 2 G Troopers (2,030 HP), save, beat 2 more, and open the chest on the right for 5,000 Gil. Clear 14 G Troopers (three at a time), open two chests for Hi-Potion and Bronze Armlet, and ride the west elevator to Level 6. Beat G Blader (9,780 HP; Poison works, steal Drainra), open the Drain chest, clear two more ambushes, grab the Chocobo Armlet chest, open the east gate (1 G Blader and 2 G Troopers), and save.',
      'General’s Tank and 5 Support Machines: Equip Thundara or Thundaga with Barrier and MBarrier before opening the gate. Destroy 3 or 4 Support Machines (1,470 HP each) to cut down incoming shots, but leave 1 alive so the Tank never uses Eject! to respawn all five.',
      'Central Tunnel Level 6: Before opening the east gate, talk to the infantryman leaning against the wall across from the Save Point for an optional Cloud scene. Save and equip wide AoE skills (like Assault Twister+, Darkness, or Quake) before stepping onto Upper Junon Level 6.',
      'Defense of the Junon Perimeter (12 waves, 30 enemies): Stand near the purple line and run into every approaching machine to start the fight before it slips past. Waves 1–3 bring Crazy Saws (2, 1, then 2). Waves 4–7 bring 2 Metal Saucer Is per wave, and Waves 8–9 bring 4 each. Waves 10–12 mix them: 1 Crazy Saw + 2 Metal Saucer Is, then the same again, and finally 2 Crazy Saws + 1 Metal Saucer I.',
      'Gate rewards and STOP: Defeating all 30 earns MAG Up+ and Immovable Object (20–29 gives a Phoenix Down; under 20 gives nothing). Do not walk east into the airport yet—turn around immediately for the Cissnei detour in Stop 11.',
    ],
    pickups: [
      {
        id: 'pk-ch6-immovable-object',
        name: 'Immovable Object (Defeat All 12 Waves / 30 Enemies for MAG Up+)',
        location: 'Upper Junon Level 6 Perimeter Gate (20–29 gives only a Phoenix Down)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ["General's Tank"],
    boss: {
      name: "General's Tank",
      hpNote: '22,860 HP Reunion / 89,154 Hard (PSP: 26,860 Normal) + 5 Support Machines',
      weaknesses: 'None (Thunder spells work well on the Tank and Support Machines)',
      abilityGaugeTip:
        'Use Battle Stance Strong Attacks and Thundara or Thundaga to break its cannon Ability Gauge.',
      strategy: [
        'Cast MBarrier to cut the Support Machines’ magic shots and Barrier for the Tank’s shells.',
        'Take out 3 or 4 Support Machines right away, then leave 1 alive so the Tank never uses Eject! to summon five fresh ones.',
        'Stay behind the Tank where it cannot hit you—or guard 203mm Cannon and Gatling Gun volleys—while firing Thunder or heavy melee strikes.',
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
    title: 'Side Gondola to Cissnei (Level 8 Chests) and Guard Scorpion',
    area: 'Upper Junon Level 6 · Side Gondola (!) · Upper Junon Level 8 · Junon Airport',
    cutoffWarning:
      'Before entering Junon Airport, backtrack west to the side gondola marked (!) to meet Cissnei on Upper Junon Level 8. Skipping her permanently locks the Zack Fan Club, Fan Club Aficionado, and Mail Completionist.',
    editionDelta: {
      reunionHd:
        'Guard Scorpion has 52,180 HP on Normal (182,630 on Hard). Buster Guard cuts Tail Laser by 80%, and draining the Ability Gauge weakens or cancels it.',
      psp2007:
        'Guard Scorpion has 49,180 HP on Normal and drops Vital Slash.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Backtrack down Upper Junon Level 6 to ride the (!) gondola up to Cissnei for the Zack Fan Club prerequisite, grab all three Level 8 chests, and defeat Guard Scorpion at Junon Airport.',
    steps: [
      'Turn around after the gate defense: Walk back west along Upper Junon Level 6 toward the Central Tunnel doorway. Do not enter the airport gate to the east yet.',
      'Ride the (!) gondola to Cissnei: Just before the Central Tunnel doorway, find the side gondola on the left marked with a yellow exclamation icon (!) and ride it up to Level 8. Watch the scene with Cissnei—she soon sends "I’ll give you a hint" mail and makes the Zack Fan Club joinable back in Midgar.',
      'Level 8 chests: Near the large gate, rotate the camera for an X-Potion ×5 chest, then walk to the opposite end of Level 8 for Iron Bangle and Fire Armlet chests.',
      'Junon Airport: Ride back down to Level 6, run all the way east into Junon Airport, and save. If you reach Guard Scorpion without meeting Cissnei, reload right away because you cannot go back past the boss.',
      'Guard Scorpion: Equip Steal (for Shinra Alpha or rare Shinra Beta), Thundara or Thundaga, Barrier, and MBarrier, then ride the elevator to defeat Guard Scorpion (52,180 HP in Reunion, 49,180 HP on PSP) and close the chapter.',
    ],
    pickups: [
      {
        id: 'pk-ch6-cissnei-elevator',
        name: 'Ride the (!) Gondola to Cissnei on Level 8 (Zack Fan Club Prerequisite)',
        location: 'Backtrack west along Upper Junon Level 6 before entering the Airport (also grab X-Potion ×5, Iron Bangle, and Fire Armlet on Level 8)',
        missable: true,
        category: 'fan-club',
      },
    ],
    inlineEnemies: ['Guard Scorpion'],
    boss: {
      name: 'Guard Scorpion',
      hpNote: '52,180 HP Normal / 182,630 Hard Reunion (PSP Normal: 49,180 HP)',
      weaknesses: 'None (Thunder spells and rear critical hits work best)',
      abilityGaugeTip:
        'When Target Search charges Tail Laser, hit it with Thundara, Thundaga, and Battle Stance attacks to weaken or cancel it.',
      strategy: [
        'Steal Shinra Alpha (or rare Shinra Beta) early for a strong defensive boost.',
        'Stay behind its legs for back-attack critical hits—staying behind it also breaks its Target Search lock-on.',
        'Keep Barrier and MBarrier up for Type-98 Cannon and EM Field. Hold Guard if Tail Laser (~1,750 SPR-piercing damage) fires.',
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
    title: 'Final Visit to Midgar — Point of No Return (Ordered Checklist)',
    area: 'Sector 5 Church · Market · Sector 8 · Sector 1 Station · Sector 6 · Shinra HQ',
    cutoffWarning:
      'Point of No Return: telling Kunsel "I have no regrets!" on 49F permanently leaves Midgar with no Chapter Select. Finish all 16 Midgar mission unlocks, all 5 Fan Clubs and Fan Club Savior, all 3 Flower Wagons, the 6 Wutai Spies, Squats, VR trials, Mako Stones, Supply Pod #6, and the Reporter mail first.',
    editionDelta: {
      reunionHd:
        'Tell Kunsel "Wait, I need a little more time!" at the departure prompt until you build both optional wagons and finish every Midgar task. Keep a backup manual save here.',
      psp2007:
        'There are no bosses in this chapter. This is also your last chance for a free heal and Raise from the Shinra Entrance lobby employee.',
    },
    tags: ['Base Story', 'Permanent Missable', 'Midgar Cutoff (Ch. 7)'],
    summary:
      'Follow one clean loop around Midgar (there are no bosses in this chapter): build the Basic Wagon, grab Sprint Shoes from Supply Pod #6, join the Zack Fan Club, finish Fan Club Savior, build the Cute and Cool Wagons, and check all 16 missable missions before leaving.',
    steps: [
      'Make a backup manual save right at the start of the chapter. Step outside the Church and defeat the 3 Gun Bull Heads (4,740 HP; dodge their shield charge and Silence Shot).',
      'Basic Wagon — Used Tools: Check the sparkle on the left outside the Church for Used Tools. The other three sparkles are a camera, a Shinra Army Mask, and Banora White Juice—remember where the Army Mask is for Step 4.',
      'Basic Wagon — Old Lumber and Worn Tires: Walk through Slum Street to the Market. Inspect the planks by the green RV and choose “"Seventh Heaven," a piece of paradise in Sector 7!” for the carpenter’s bar. Exit south through Sector 1 Station to Fountain Plaza, then go north to LOVELESS Avenue. Talk to the man beside the light-blue truck for Worn Tires.',
      'Basic Wagon — Instructions: Walk back through Sector 1 Station, the Market, and Slum Street to the Church yard. Check the Shinra Army Mask again now that you have the other three parts to find How to Build a Wagon, then bring all four parts inside to Aerith.',
      '49F Supply Pod #6 and Zack Fan Club: Open Supply Pod #6 in the 49F Briefing Room for Sprint Shoes, and collect Premium Tires from the SOLDIER 3rd Class if you finished M7-1-6. Ride down to Shinra Entrance 1F and talk to the left receptionist to join the Zack Fan Club and earn Fan Club Aficionado (requires meeting Cissnei in the previous chapter).',
      'Fan Club Savior (two short tasks): First, talk to the boy running south of Sector 8 Fountain, find his mother at Sector 1 Train Station, and pick "A mother without honor is nothing but a monster.", then talk to them together back at the fountain. Second, talk to the Red Leather fan at the fountain, pick "Merge with a rich fan club!", convince the LOVELESS Study Group fan in the LOVELESS Avenue alley, and return to Red Leather to confirm the merger and earn Fan Club Savior. Also grab Craftsman Monthly from the LOVELESS Avenue Captain (after M1-2-6) and Mythril Tools from the Exhibit Room researcher (after M2-1-6) if you have not yet.',
      'Return to the Church: Head back through Sector 1 Station and the Market, stopping in Sector 6 Park through the east wall opening on Slum Street for the Silver Elite newsletter. Talk to Aerith inside the Church to trigger the playground scene.',
      'Cute and Cool Flower Wagons: When Kunsel asks if you are ready to leave, pick "Wait, I need a little more time!" Bring Craftsman Monthly, Premium Tires, Mythril Tools, and Walnut Wood to Aerith at the church for the Cute Wagon. Talk to her again with the Shinra Lunch Cart Specs, Shinra Ceramic, Shinra Treads, and Shinra Solder for the Shinra Lunch Cart (Cool Wagon). Choose to stay if prompted again. Building all three earns Midgar Full of Flowers in Reunion.',
      'Final Midgar check before leaving: Open your Missions menu and confirm all 16 Midgar unlocks are listed (M1-2-1, M8-2-1, M7-1-1, M2-1-1 through M2-1-6, M6-2-1, and M4-3-1 through M4-3-6). Confirm you finished all 6 Mako Stones, 4 VR trials, 4 squat opponents, 6 Wutai Spies, all 5 Fan Clubs, Fan Club Savior, all 3 Flower Wagons, and let the Reporter go. Only then talk to Kunsel on 49F and choose "I have no regrets!" to leave for Nibelheim.',
    ],
    pickups: [
      {
        id: 'pk-ch7-zack-club',
        name: 'Join Zack Fan Club for Fan Club Aficionado (plus Supply Pod #6 Sprint Shoes)',
        location: 'Shinra HQ Entrance 1F left receptionist (requires meeting Cissnei in Junon)',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch7-fan-club-savior',
        name: 'Fan Club Savior (Genesis Club Merger and Sector 1 Station Mother Reunion)',
        location: 'Sector 8 Fountain, LOVELESS Avenue, and Sector 1 Train Station',
        missable: true,
        category: 'fan-club',
      },
      {
        id: 'pk-ch7-three-wagons',
        name: 'Midgar Full of Flowers (Build Basic, Cute, and Cool Wagons)',
        location: 'Sector 5 Church — choose "Wait, I need a little more time!" at dispatch to return for both optional wagons',
        missable: true,
        category: 'wagon-part',
      },
      {
        id: 'pk-ch7-midgar-audit',
        name: 'Confirm All 16 Missable Midgar Missions and Reporter Mail Before "I have no regrets!"',
        location: 'Check your Missions and Mail menus before leaving 49F for Nibelheim',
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
      'Finish and report Seven Wonders #1 through #4 to the boy in Town Square before talking to Sephiroth upstairs in the Inn. Wonder #1 is the only way to unlock Phoenix on your DMW (skipping it permanently locks Limit Break Collector, DMW Master, and Genji Armor).',
    editionDelta: {
      reunionHd:
        'Keep a manual save in Nibelheim before talking to Sephiroth on Inn 2F, since there is no Chapter Select if you skip a Wonder.',
      psp2007:
        'Keep a manual save before talking to Sephiroth on Inn 2F; the Seven Wonders and randomized safe code work the same on PSP.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Arrive in Nibelheim, start the Seven Wonders right away, climb the Water Tower for the missable Phoenix DMW, uncover the Inn painting secret, beat the 3 Bombs on Mt. Nibel, and open Shinra Manor’s Laughing Safe.',
    steps: [
      'Town Square setup: Watch the opening scene, talk to Sephiroth and Cloud outside, and save inside the Inn—do not talk to Sephiroth upstairs yet. Speak to the boy on the southeast side of Town Square ("Oh, definitely!") to start the Seven Wonders. Solve them in order and report back to him after every single one.',
      'Wonder #1 — Water Tower (missable Phoenix DMW): Climb and inspect the central Water Tower in Town Square to get the Phoenix Materia (Rebirth Flame on your DMW), then report back to the boy.',
      'Wonder #2 — Inn 2F painting (2,000 Gil): Go upstairs in the Inn and inspect the painting of the girl (skipping this step if you already answered "Of course! She was very cute."), report to the boy, then go back upstairs to find an empty chair. Walk up and down the stairs until the innkeeper heads up, follow at a short distance without passing him, catch him hiding cash behind the frame for 2,000 Gil, and report back. Re-checking when the girl returns gives repeatable 3–108 Gil.',
      'Wonder #3 — East Mt. Nibel Trail and 3 Bombs: Exit north to Nibelheim Outskirts, grab the Ether chest near the houses, and take the right stairs up Mt. Nibel Trail. Follow the east fork for Hi-Potion, Elixir, and HP Stone chests, then fight Remedy Bomb, Touchy Bomb, and Gray Bomb (15,530 HP each). Hitting an inflating bomb shrinks it back down—focus Right, Left, then Middle with Blizzara or Blizzaga before any explodes (leave and re-enter the screen to respawn them if one self-destructs). Bring the Gold Shard to the boy for a Safety Bit.',
      'Wonder #4 — Laughing Safe: Take the west path from the Outskirts to Shinra Manor. The safe is in the northwest room on 2F, and its 4-digit code changes every playthrough—write the digits down in clue order, not the order you check the doors.',
      'Safe digits 1 and 2: Through the northeast 2F keyhole, count books not on shelves (including shelf tops, the floor, and the right chair). Through the east 1F keyhole, count the floating Dorky Faces—sweep the edges and wait for any fading faces to reappear.',
      'Safe digits 3 and 4: Through the west 2F keyhole at the end of the hall, count Banora apples and juice cans together (ignore green Potions). Through the west 1F keyhole, count chairs, including any tucked at the edges.',
      'Open the safe and advance: Enter your four digits in the 2F NW safe to grab Master Vital Slash (ATK +15). Report back to the boy so he gives you Wonder #5, and only then talk to Sephiroth upstairs in the Inn to head for the reactor.',
    ],
    pickups: [
      {
        id: 'pk-ch8-phoenix-dmw',
        name: 'Wonder #1: Phoenix DMW Image (Missable)',
        location: 'Nibelheim Town Square — Central Water Tower (report back to the boy)',
        missable: true,
        category: 'dmw',
      },
      {
        id: 'pk-ch8-wonders-2-4',
        name: 'Wonders #2 (Inn Painting), #3 (3 Bombs — Safety Bit), and #4 (Manor Safe — Vital Slash)',
        location: 'Nibelheim Inn, east Mt. Nibel Trail, and Shinra Manor (report #4 before the Inn scene)',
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
      'Report Wonder #5 (open only the right coffin) to the boy before entering the Basement Facility, and rescue his mother in under 1 minute during Wonder #6. Missing either voids the Wonder Hunter mail and Seven Wonders Expert in the next chapter.',
    editionDelta: {
      reunionHd:
        '[[SPOILER:Ch. 8 Reactor Boss|Sephiroth]] Phase 2 has 21,520 HP on Normal (93,827 on Hard). Battle Stance helps resist knockback on the catwalk, and you can drain the Octaslash Ability Gauge.',
      psp2007:
        '[[SPOILER:Ch. 8 Reactor Boss|Sephiroth]] Phase 2 has 31,900 HP on Normal (53,900 on Hard). Ranged high-tier magic helps keep him from pushing you off the narrow beam.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Grab the White Cape and beat G Deleter at the reactor, loot the Underground Cave and finish Wonder #5, complete the 1-minute burning house rescue for Wonder #6, and defeat both phases of [[SPOILER:Ch. 8 Reactor Boss|Sephiroth]].',
    steps: [
      'First reactor visit and G Deleter: At the Reactor Entrance, turn the camera for a White Cape chest before or right after the fight. Defeat G Deleter (16,610 HP) and 2 G Legions (3,040 HP each)—clear the Legions first, circle behind G Deleter, and heal after its 50%-HP Whirlwind. Walk back south to Nibelheim Inn.',
      'Underground Cave and Wonder #5: Talk to Cloud outside the Inn, follow him into Shinra Manor, talk to him again, and take the secret stairs in the northeast 2F room. Grab Soma at the dead end to the left, climb down the west ladder for X-Potion in the west room, and defeat Sahagin (10,445 HP; use Thunder or Assault Twister+) until one drops Coffin Keys. Enter the southeast room, grab Talisman, and unlock only the right coffin to find [[SPOILER:a mysterious sleeping figure|Vincent Valentine]] (the other three only spawn Bizarre Bugs).',
      'Report Wonder #5 before moving on: Go back to Town Square and tell the boy what you found so Wonder #6 can start later. Save on the manor’s first floor, then go back through the Underground Cave and south into the Basement Facility. Watch [[SPOILER:the Shinra lab revelation|Sephiroth reading Hojo\'s Jenova files]], open the Elixir chest outside the tube room, and head for the exit to trigger [[SPOILER:the Nibelheim fire|Sephiroth burning Nibelheim]].',
      'Burning Nibelheim and Wonder #6 (under 1 minute): Run left right away for the Fire Ring chest, then talk to the boy outside the burning shop ("Let’s go!"). Inside the smoke, hold each direction until Zack stops moving: Up, Right, Up, Right, Up, Left, Up, Left, Down, Right, Down, then talk to his mother. Exit with Up, Left, Up, Right, Down, Right, Down, Left, Down, Left, Down to earn ATK Up++ and trigger Wonder Hunter mail next chapter.',
      'Mt. Nibel Reactor finale: Follow the mountain trail back up to the Reactor Entrance and save. Equip Barrier, Thunder Armlet, Curaga or X-Potions, Master Vital Slash, and strong spells, then head inside and approach Tifa to face [[SPOILER:Ch. 8 Reactor Boss|Sephiroth]].',
    ],
    pickups: [
      {
        id: 'pk-ch8-wonder-5',
        name: 'Wonder #5: Coffin Keys from Sahagin, Right Coffin Only, and Report to Boy',
        location: 'Shinra Manor Underground Cave (chests: Soma, X-Potion, Talisman, Elixir)',
        missable: true,
        category: 'wonder',
      },
      {
        id: 'pk-ch8-wonder-6',
        name: 'Wonder #6: Rescue the Mother from the Burning House in Under 1 Minute (ATK Up++)',
        location: 'Burning Nibelheim (grab Fire Ring on the left first) — In: U, R, U, R, U, L, U, L, D, R, D · Out: U, L, U, R, D, R, D, L, D, L, D',
        missable: true,
        category: 'wonder',
      },
    ],
    inlineEnemies: ['G Deleter', 'Sahagin', 'Sephiroth'],
    boss: {
      name: 'Sephiroth',
      spoilerAlias: 'Ch. 8 Reactor Boss',
      hpNote: 'Phase 1: 52,820 (223,956 Hard) · Phase 2: 21,520 Reunion / 31,900 PSP (93,827 Hard)',
      weaknesses: 'None (Phase 1 summons 4 Materia orbs with 14,352 HP each)',
      abilityGaugeTip:
        'Drain the Octaslash Ability Gauge (~75% and ~25% HP) with Battle Stance Strong Attacks or Master Vital Slash.',
      strategy: [
        'Phase 1: Cast Barrier and wear a Thunder Armlet. When he summons four orbiting Materia orbs (Fire weak to Ice, Ice weak to Thunder, Thunder weak to Fire, Support heals and dispels), destroy Fire and Support first—leaving one orb alive stops him from teleporting.',
        'Watch for Heartless Angel: the moment it drops you to 1 HP, use an X-Potion, Elixir, or Curaga before his next fast sword combo or Draw Slash lands.',
        'Phase 2 (narrow catwalk): Getting knocked off the back edge is an instant Game Over that ignores Phoenix Down Raise. Stay aggressive with Master Vital Slash and high-tier spells to push him back while healing right after Heartless Angel.',
      ],
      rewards: "I'll Come Visit (Bronze) · Triggers Wonder Hunter mail in the next chapter",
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
      'Pick up Wonder #7 (Wall) behind the northeast Outskirts fence before heading into town square fights, and keep the FLED count at 0 across all 8 Sniper Trail rifles (there is no mid-trail Save Point—reload if any target escapes) for Zack the Sniper.',
    editionDelta: {
      reunionHd:
        'Reunion removed the random fight before Rifle #3—farm Alert Heads right after Rifle #3 instead. Upgraded shots stagger shielded bots, and 0-FLED rewards are handed to you automatically at the beach.',
      psp2007:
        'Walk back and forth right before Rifle #3 to farm Alert Head encounters up to 99 KILL points and max your rifle early. Your 0-FLED rewards appear in four chests beside the beach Save Point.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Grab the Dresser Key and Manor chests, collect Wonder #7 behind the northeast fence, protect Cloud across three waves in town, clear all 8 Sniper Trail rifles with 0 escapes, and defeat G Eliminator on the beach.',
    steps: [
      'Shinra Manor escape: In the Basement Facility, inspect the unconscious scientist for the Dresser Key, then grab the 10,000 Gil chest in the north room before leading Cloud upstairs. On 2F, grab Firaga in the northwest room, then 5,000 Gil (right cabinet) and the SOLDIER Outfit (left cabinet) in the southwest room. Grab Shinra Beta on 1F, save, and exit.',
      'Wonder #7 (Seven Wonders Expert): Read the Wonder Hunter mail as soon as you step outside. Before walking into Town Square, run to the northeast corner of Nibelheim Outskirts behind the low wooden fence near the farmhouse and pick up Wall to earn Seven Wonders Expert.',
      'Defend Cloud in Town Square: Save before entering town. Keep Shinra troops from dragging Cloud to the exit across three waves (Wave 1: 3 Captains + 7 Grenade Combatants; Wave 2: 3 + 9; Wave 3: 4 + 12)—wide AoE skills like Blast Wave, Darkness, or Quake make this quick. Back in Manor 2F’s southwest room, change Cloud into the SOLDIER Outfit, clear 3 Grenade Combatants, and leave town.',
      {
        reunionHd:
          'Sniper Trail upgrades (Reunion): Headshots deal 2,000 base damage (body 400, legs 150, shield 10), and Attack Power, Steady Aim, and Wide Target cost 3 KILL points each (max Lv. 10 = 81 points total), while a Smart Bomb costs 6 (one per rifle). Right after Rifle #3, walk back and forth to farm Alert Head battles until you max your upgrades before tackling Rifle #4.',
        psp2007:
          'Sniper Trail upgrades (PSP): Headshots deal 2,000 base damage (body 400, legs 150, shield 10), and Attack Power, Steady Aim, and Wide Target cost 3 KILL points each (max Lv. 10 = 81 points total), while a Smart Bomb costs 6 (one per rifle). Right before Rifle #3, walk back and forth to farm Alert Head battles up to 99 KILL points so your rifle is maxed early.',
      },
      'Rifles 1–3: Headshot GH-77D at Rifle 1 and GH-R2 at Rifle 2. At Rifle 3, headshot GH-PIET or GH-MOD7 first, then snap to the second when it pauses to fire. Upgrade before Rifle 4, do not skip any rifle, and keep FLED at 0 in field fights too.',
      'Rifles 4–5: At Rifle 4 on the main road, snipe the three moving targets (GH-AMBUS, GH-BICSN, GH-GROBE) in Right, Left, Middle order. At the next fork, take the right dead end to Rifle 5 and shoot the explosive barrel among GH-66DH, GH-1138D, and GH-999 to wipe all three.',
      'Rifle 6: Back on the main trail, buy a Smart Bomb at Rifle 6 overlooking GH-WEDGE (left) and GH-BIGGS (right). Drop the left target with three fully upgraded headshots (7,777 HP on PSP), then use the Smart Bomb on the right target (9,999 HP on PSP).',
      'Rifles 7–8: Take the left spur to Rifle 7 right away—GH-NOMA6, GH-RACAM, and GH-NICK flee fast, so use rapid headshots (or a Smart Bomb) to stop them. Follow the main road right to Rifle 8 (GH-DATTO, GH-LETTY, GH-JASH) and use direct headshots or a Smart Bomb; the near-left barrel can also take out the left target if it is still nearby.',
      'Beach rewards and G Eliminator: Finishing with 0 FLED earns Zack the Sniper (Reunion) plus Dragon Armlet, Gravity, Dash, and Thundaga (1–2 misses the Armlet; 3–5 keeps only Dash and Thundaga; 6–10 gives only Thundaga; 11+ gives nothing—on PSP, open the chests beside the Save Point). Save at the beach, meet Cissnei, equip Barrier, MBarrier, and Master Vital Slash, and defeat G Eliminator (65,300 HP Normal / 305,604 Hard).',
    ],
    pickups: [
      {
        id: 'pk-ch9-wonder-7',
        name: 'Wonder #7: Wall Materia (Seven Wonders Expert)',
        location: 'Nibelheim Outskirts northeast behind the low farmhouse fence (before town fights)',
        missable: true,
        category: 'wonder',
      },
      {
        id: 'pk-ch9-sniper',
        name: 'Zack the Sniper (0 Escapes Across All 8 Rifles)',
        location: 'Nibel Plains Sniper Trail — farm Alert Heads around Rifle #3 to max rifle upgrades',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['G Eliminator'],
    boss: {
      name: 'G Eliminator',
      hpNote: '65,300 HP Normal / 305,604 Hard Reunion',
      weaknesses: 'None (immune to Gravity and status ailments; high SPR and MBarrier cut its spell damage)',
      abilityGaugeTip:
        'Break Stranglehold, Eagle Grip, or spell charges with Battle Stance Vital Slash or Strong Attacks.',
      strategy: [
        'Cast MBarrier and Barrier right away—its Firaga, Thundaga, and VIT-piercing slashes hit hard.',
        'G Eliminator counters right after taking damage, so skip long combos: roll behind it, land one heavy Vital Slash or Strong Attack, and immediately dodge its claw counter.',
        'Heal right after Stranglehold or Eagle Grip, and steal a Mountain Chocobo Armlet (or rare Iron Bangle) if you want one.',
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
      'Open the Research Dept. QMC+ chest in the south corner of Gongaga Outskirts before leaving this chapter (required for Shop Completionist and easy 100% DMW), and win at least 7 battles in Gongaga Hills before heading to the exit for Waterfall Chaser.',
    editionDelta: {
      reunionHd:
        'Research Dept. QMC+ sits in the south corner of Gongaga Outskirts, and the Waterfall spawns 10 chests max (10/10 = 3,000 Gil and Goblin Punch). Costly Punch’s PSP 0-damage bug is fixed here (it costs 15.625% of current HP).',
      psp2007:
        'Turn 90° right after the Cissnei scene for the Research Dept. QMC+ chest. The Waterfall spawns up to 11 chests (10+ gives Goblin Punch, max 3,300 Gil). Note that Costly Punch deals 0 damage on PSP if your current HP is over 1.11× your max HP.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Open all four barricaded chests at the reactor, grab the missable Research Dept. QMC+ shop in Gongaga Outskirts, win Goblin Punch at the waterfall to fuse Costly Punch, and defeat [[SPOILER:the chapter boss|Hollander]].',
    steps: [
      'Abandoned Mako Reactor (4 barricaded chests): Walk northeast to talk to the man, then smash open all four chests: Hypno Crown, 6,000 Gil, Zeio Nut (left chest, triggers a 17,840 HP Griffon ambush), and Osmoga (right chest, also triggers a Griffon ambush).',
      'Gongaga Outskirts — missable Research Dept. QMC+ chest: Head south, open the Remedy chest by the entrance, and watch the Cissnei scene. Immediately check the south corner (on PSP, turn 90° right) for the chest holding Research Dept. QMC+, which sells -ga spells and all 6 main-character DMW Materia. Grab the Headband chest between two houses, then save.',
      'Gongaga Hills chests and semi-bosses: Pick up the Remedy chest on the cliff and Elixir on the path, then defeat G Slayer (27,590 HP; weak to Poison) and G Predator (12,460 HP).',
      'Waterfall minigame (Waterfall Chaser): Before walking to the Gongaga Hills exit, run back and forth to win at least 7 random battles. Save if you like, then approach the exit and pick the first option to start A Cascade of Treasure. Stand facing the waterfall from the center—every wave repeats the same order: 1) Center chest, 2) Two monsters on the left and right (sprint to the side bank so you do not get stunned), 3) Far-left chest, and 4) Far-right chest.',
      'Waterfall rewards and retries: You get a Hi-Potion for 1–4 chests, an extra X-Potion for 5–7, an Elixir at 8–9, and Goblin Punch at 10 or more. A perfect run earns 3,000 Gil for 10 chests in Reunion or 3,300 Gil for 11 on PSP. In Reunion, 10 chests also earns Waterfall Chaser. To try again, leave and re-enter the Hills, then win 7 more battles.',
      'Fuse Costly Punch: Buy a Limit Break Materia such as Octaslash or Lucky Stars for 10,000 Gil from Research Dept. QMC+. Combine it with Goblin Punch in Materia Fusion. Costly Punch ignores enemy VIT and can hit above 9,999 if you raise your damage limit.',
      'Return to the reactor: Save on the way back, equip Gris-Gris Bag and Sprint Shoes to protect against Curse and Stop, and bring gear to block Poison and Silence. Use Costly Punch and Blast Wave or Darkness against [[SPOILER:the rogue scientist|Hollander]] (78,830 HP Reunion / 98,540 PSP).',
    ],
    pickups: [
      {
        id: 'pk-ch9-qmc-plus',
        name: 'Research Dept. QMC+ Shop Chest (Missable)',
        location: 'Gongaga Outskirts — south corner chest (PSP: 90° right after the Cissnei scene)',
        missable: true,
        editionNote: 'Moved slightly in Reunion, but still permanently missable when you leave this chapter.',
        category: 'shop-unlock',
      },
      {
        id: 'pk-ch9-waterfall',
        name: 'Waterfall Chaser (7+ Battles, then 10 Chests for Goblin Punch)',
        location: 'Gongaga Hills Waterfall (repeating pattern: Center, Dodge 2 Monsters, Far-Left, Far-Right)',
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
      hpNote: '78,830 HP Normal / 467,461 Hard Reunion Ch. 9 (M5-2-3: 98,540 / 549,853) + up to 6 Land Worms',
      pspHpNote: '98,540 HP Normal / 501,330 Hard (PSP) + up to 6 Land Worms',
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
      'Read all 4 LOVELESS tablets and defeat all 5 Lake of Oblivion spring enemies for Cage Opener before placing all 7 Goddess Materia and crossing the Final Door. There is no postgame free roam after the finale.',
    editionDelta: {
      reunionHd:
        'New Game+ resets all 300 Missions, so finish any remaining missions and trophies at the Final Save Point in Stop 18.',
      psp2007:
        'The 7 Goddess Materia, 4 LOVELESS tablets, Cage of Binding, and Howling Fang layout are the same on PSP.',
    },
    tags: ['Base Story', 'Permanent Missable'],
    summary:
      'Explore Banora Underground to gather all 7 Goddess Materia, read all 4 LOVELESS tablets, clear the 5 Lake of Oblivion springs for Cage Opener, and optionally clear Cage of Binding and Behemoth King.',
    steps: [
      'Depths of Judgment (4 Goddess Materia and LOVELESS Prologue): Walk east into the Banora Ruins crater ("Go down") and climb to the Depths of Judgment Save Point. Grab Light Materia on the southwest path approaching the Save Point, Star Materia at the lower southwest fork toward Portal of Severance, Heaven Materia at the tip of the north cliff, and Ground Materia by descending the cliff and hugging the left wall through the northeast underpass. Also read the LOVELESS Prologue tablet right beside the Save Point.',
      'Portal of Severance and Howling Fang tablets: Walk west into Portal of Severance and read LOVELESS Act III just left of the entrance, then return to the hub. Walk east into Howling Fang, open Cell #35 on the left for Mug and Cell #34 opposite it for an X-Potion, climb the stairs to read LOVELESS Act II by the locked gate (skip Behemoth King for now), and return to the hub.',
      'Lake of Oblivion: Read LOVELESS Act I in the entrance tunnel. Inside, take Life Materia from the southeast alcove, Being Materia from the middle-west island, and Sabbath Materia from the northeast wall near the save point.',
      'Cage Opener: Read all 4 tablets, then examine the 5 glowing springs and defeat their guardians (68,460 HP each; dodge Rip). Find G Lucifero (Dive Bomb) in the southeast, G Judecca (Flare) to the east, G Ptolomea (Tracking Missile) in the center, and G Caina (Firaga) west above Being Materia. Wear a Thunder or Bolt Armlet for G Antenora’s Electrocute near the northwest save point. Defeat all five to open the north bridge.',
      'Optional dungeon — Cage of Binding key drops: Cross the north bridge into Cage of Binding. Eight Goddess Keys drop from specific random-battle enemies: Nightmare (first two kills drop Base Key and Sacral Key), Mover (first two kills drop Solar Key and Heart Key), Death Machine (Throat Key), Evil Eye in Howling Fang (Third Eye Key), Grosspanzer in Howling Fang (78,600 HP + 5 Panzer Jrs, Crown Key), and Behemoth King (Wing Key).',
      'Cage of Binding, Cells 1–5: Turn the valve at #001 for River Chocobo Armlet and pass through the north Base Key gate. Open #004 for an Elixir and #005 downstairs for Graviga, then go through the Sacral Key gate.',
      'Cage of Binding, Cells 8–17: Open #009 and slip through to #008 for Dispel Blade. Beat a Death Machine here or in the next room for the Throat Key, then unlock the east Solar Key gate. Downstairs, pass through #016 into #015 for the Laboratory Key, and open #017 for Gris-Gris Bag and a Save Point.',
      'Heart Key detour: From #017, follow the left wall through the Heart Key gate and open #013 for a Phoenix Down. The nearby Laboratory Key door leads to two notes and optional battles. Return to #017 and take the Throat Key exit to Howling Fang.',
      'Howling Fang, Cells 18–31: Beat an Evil Eye for the Third Eye Key, then open #020 for MAG Up+ and #023 for Silver Armlet. Take the southwest stairs for Grosspanzer (Crown Key) and pass through #027 into #018 (HP Up++ and ATK Up+). Go back downstairs, climb the northwest stairs through the Third Eye gate, and open #031 for the Iron Bars Key.',
      'Howling Fang — Behemoth King: Return to the main hall, unlock the Crown Key gate, follow the path to #032, and slip into #036 to save. Equip Wall or MBarrier, unlock the nearby cell with the Iron Bars Key, and beat Behemoth King for the Wing Key back to Portal of Severance.',
      'Stop at Portal of Severance: Ride the east elevator down to the Portal of Severance Save Point and save before touching the altar—placing all 7 Goddess Materia starts the mandatory G Regicide fight in Stop 18.',
    ],
    pickups: [
      {
        id: 'pk-ch10-cage-opener',
        name: 'Cage Opener (All 4 LOVELESS Tablets and 5 Lake of Oblivion Springs)',
        location: 'Depths of Judgment (Prologue), Portal (Act III), Howling Fang (Act II), and Lake (Act I + 5 Springs)',
        missable: true,
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['Mover', 'Behemoth King'],
    boss: {
      name: 'Behemoth King',
      hpNote: '118,780 HP Normal / 576,430 Hard (Optional — Howling Fang)',
      weaknesses: 'None (Gravity works; Costly Punch ignores its high defense)',
      abilityGaugeTip:
        'Hit it with Costly Punch or Battle Stance Strong Attacks while Comet or Quake charges.',
      strategy: [
        'Keep MBarrier or Wall active with high SPR—its unavoidable Comet deals over 9,999 magic damage without protection.',
        'Roll to Behemoth King’s left (your right) to slip past both its double claw swipes and Gyro Tail.',
        'Clear Regen with Dispel and finish it with Costly Punch or Gravity to earn the Goddess Wing Key shortcut back to Portal of Severance.',
      ],
      rewards: 'Goddess Wing Key (opens the shortcut to Portal of Severance) · Steal: Iron Bangle / X-Potion (rare)',
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-18-ch10-final-save',
    order: 18,
    chapterId: 'ch10',
    chapterLabel: 'Ch. 10: Thanks to You, Zack',
    title: 'G Regicide, Final Save Point (Missions & Minerva), and the Ending',
    spoilerTitle: 'G Regicide, Final Save Point (Missions & Minerva), and the Ending',
    area: 'Banora Underground — Portal of Severance & Light of Doom (Final Door)',
    cutoffWarning:
      'Make a separate manual save before going through the Final Door. If you’re aiming for 100%, finish all 300 missions, all 18 DMW images to 100%, all 4 Genji pieces, and Minerva first. In Reunion, switch to Hard before the door only if you want SOLDIER of Legend.',
    editionDelta: {
      reunionHd:
        'Set Options > Gameplay Settings > Difficulty to Hard before the Final Door for SOLDIER of Legend. If you lose to [[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]], you can retry without repeating [[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]]. Minerva has 10,000,000 HP on Normal (enough for Divine Rule Broken) and 77,777,777 HP on Hard.',
      psp2007:
        'On the international PSP release, you can only pick Hard when starting a new game. Minerva has 10,000,000 HP on Normal and 20,000,000 on Hard. On PSP, you keep the 99 Phoenix Downs if you steal them and leave her mission.',
    },
    tags: ['Base Story', 'Missions / Postgame', 'Hard Mode', 'Reunion HD'],
    summary:
      'Defeat G Regicide to open the Final Door, keep a backup save here for all remaining Missions, Genji gear, 100% DMW, and Minerva, then step through the door to face [[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]] and [[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]].',
    steps: [
      'Pre-door boss — G Regicide (95,800 HP): Before placing the 7 Goddess Materia into the altar, equip a Thunder or Bolt Armlet (blocks ~4,600×2 Tri-Thundaga), a Flame or Blaze Armlet (for Firaga), and Barrier/MBarrier. Place all 7 Materia and beat G Regicide (heal right after Stranglehold or Eagle Grip) to unseal the Light of Doom.',
      'Make a permanent backup manual save at this Final Save Point before stepping through the door. There is no postgame free roam after the ending, and New Game+ resets all 300 Missions to 0%.',
      'Optional mission route: Clear Treasure Princess missions M8-4-1 through M8-5-6 to unlock M9-1-1, then work through Great Cavern of Wonders. Grab Costly Punch from a chest in M9-5-4 if you did not fuse it, Ziedrich from a chest in M9-5-6, and Genji Glove from a chest in M9-6-4: Biomechanical Threats before defeating Malboro Great. Clearing M9-6-5 unlocks Minerva in M9-6-6.',
      'Optional Genji Helm and Genji Armor: Clearing M9-5-4 opens Network Shop Shade, where Genji Helm costs 1,000,000 Gil (farm Gil fast by Mugging Holy Tonberry in M9-6-2 with Mog’s Amulet for four Gold Rolling Pins worth 200,000 Gil). Raise all 18 DMW images to 100% and open the DMW menu to claim Genji Armor; for missing memories, equip the matching DMW Materia and a Faerie Ring in M1-1-1 and finish the battle so progress saves.',
      'Optional Genji Shield: First unlock the Magic Pot DMW in M10-2-3 using Jump, Fira, Gravity, and standard Assault Twister. Then enter M7-6-6 with Gil Toss, Costly Punch, a Break Damage Limit accessory, and Octaslash Materia (use Lucky Stars in an easy fight first for a high DMW state). Answer the pot’s requests in order: Gil Toss, Costly Punch, a 99,999-damage hit, and Octaslash. In Reunion, you can hold a rolled Octaslash until the last prompt, or forfeit and edit gear without leaving the mission.',
      'Optional Minerva prep: Beating Minerva on Normal (10,000,000 HP) earns Divine Rule Broken—Reunion Hard raises her to 77,777,777 HP. Aim for 99,999 HP and 255 VIT/SPR with Genji Armor, Genji Shield, Genji Glove, and Ziedrich, plus Costly Punch, Dualcast, Curaga, Mug, and Aerial Drain. Use a Phoenix Down before entering and Mug her right away for 99 Phoenix Downs (abandoning the mission does not keep them in Reunion).',
      {
        reunionHd:
          'Minerva in Reunion: Attack after she commits to a move, then back off to heal. Dodge Ultima at the flash or use Aerial Drain to avoid it in the air; guarding won’t work. On Hard, attack during Judgement Arrow to drop its gauge to 75% or less and its damage to 75,000 or less. Heal above that before it fires, then use an Elixir and a Phoenix Down. Dodge Hard Flash Slash, which also removes Raise.',
        psp2007:
          'Minerva on PSP: Attack after she commits to a move, then back off to heal. Guard or dodge Ultima. You can’t interrupt Judgment Arrow, so heal before it lands, then use an Elixir and a Phoenix Down to recover and put Raise back on.',
      },
      'Final 100% check: After Minerva, clear any remaining missions and reopen the Missions menu at 300/300 to claim Heike Soul. Confirm all 16 shops, all mail senders, and all 18 DMW images before updating your manual save. Leave Heike Soul unequipped for the ending so its permanent Curse and Auto-Potion do not get in your way.',
      'Ready for the Final Door: Equip Wall, HP-boosting gear, Curaga, ranged magic, and a strong melee command, and use a Phoenix Down for Raise (Genji gear and optional missions are not required just to finish the story). In Reunion, switch Options > Gameplay Settings > Difficulty to Hard right here if you want SOLDIER of Legend, then enter the Light of Doom.',
      'Phase 1, [[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]]: While the sword is planted, sweep the G Shadow adds with Darkness or Quake and hammer the sword with melee skills. When it lifts, guard or dodge Shadow Flare and Flare, cast ranged magic, and keep your HP topped up. Over Drive removes buffs and drains MP/AP, so use an Elixir and recast Wall.',
      'Phase 2, [[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]]: Cast Wall during his opening sword charge. Block Homing and Dancing Sword, dodge the final plunge, and strike his exposed back (in Reunion, you can retry Phase 2 directly if knocked out). Follow the final battle and cutscenes [[SPOILER:through the ending|of Zack’s final stand and passing the Buster Sword to Cloud]], then save clear data in a separate slot from your pre-door backup.',
    ],
    pickups: [
      {
        id: 'pk-ch10-final-save-postgame',
        name: 'Final Save Checklist: G Regicide, 300 Missions, 100% DMW, 4 Genji Pieces, and Minerva',
        location: 'Banora Underground Portal of Severance Final Save Point (before the Final Door)',
        missable: true,
        category: 'chest',
      },
      {
        id: 'pk-ch10-hard-switch',
        name: 'Switch Difficulty to Hard Before the Final Door (SOLDIER of Legend)',
        location: 'Options > Gameplay Settings > Difficulty = Hard (Reunion only)',
        editionNote: 'Works on Normal save files in Reunion without replaying the entire story on Hard.',
        category: 'trophy-minigame',
      },
    ],
    inlineEnemies: ['G Regicide', 'Genesis Avatar', 'Genesis (Finale)', 'Minerva'],
    inlineShops: [
      {
        shopName: 'Network Shop Shade',
        unlockNote: 'Unlocked via Mission 9-5-4: Abnormal Power.',
        items: [
          { name: 'Genji Helm', price: '1,000,000 Gil', note: 'You can buy it once. Removes MP and AP costs and adds Auto-Libra.' },
          { name: 'Dualcast', price: '30,000 Gil', note: 'Adds MP +60% and cannot be made with Materia Fusion.' },
          { name: 'Apocalypse', price: '10,000 Gil', note: 'Makes Genesis more likely to show up on the DMW.' },
          { name: 'Precious Watch / Jeweled Ring', price: '10,000 Gil each', note: 'Precious Watch doubles Gil; Jeweled Ring doubles item drops.' },
        ],
      },
    ],
    boss: {
      name: 'Genesis Avatar',
      spoilerAlias: 'Ch. 10 Final Boss (Phase 1 & 2)',
      hpNote: 'Reunion: Avatar/Materia 400,000 Normal / 2,232,000 Hard; Finale 118,999 Normal / 713,944 Hard',
      pspHpNote: 'PSP: Avatar 600,000 (Sword 230,000) Normal / 950,000 (Sword 754,350) Hard; Finale 99,999 Normal / 623,520 Hard',
      weaknesses: 'Elemental magic hits Avatar from range; Costly Punch pierces all VIT on Sword & Phase 2 (Shadow Flare is non-elemental—use MBarrier/Wall + high SPR!)',
      abilityGaugeTip:
        'In Reunion, focus burst damage on the current target to weaken Purgatorial Wave in phase one or Apocalypse in phase two.',
      strategy: [
        'Pre-Door G Regicide: Wear Thunder/Bolt Armlet + Flame/Blaze Armlet + Barrier/MBarrier to trivialize Tri-Thundaga & Firaga.',
        'Phase 1 ([[SPOILER:Ch. 10 Final Boss (Phase 1)|Genesis Avatar]]): Equip Genji Shield and Ziedrich (or Wall and high SPR; Wizard Bracelet absorbs Fire, Ice, and Thunder from G Shadow Mages, while Shadow Flare and Flare are non-elemental magic you must block or cut with Wall). Clear the G Shadow waves (Scythes, Knights, Mages, then mixed) with Darkness or Quake, focus damage on the planted Sword to end Phase 1, block Over Drive, and keep a Phoenix Down Raise active.',
        'Phase 2 ([[SPOILER:Ch. 10 Final Boss (Phase 2)|Genesis (Finale)]]): Cast Wall during his opening red sword charge, block Homing, Flash, and Dancing Sword (roll past the final lunge for rear critical hits), and alternate Costly Punch with Dualcast Curaga. In Reunion, getting knocked out lets you retry Phase 2 directly and adjust gear.',
      ],
      rewards: 'Thanks to You, Zack (Silver) · SOLDIER of Legend (Gold if Hard Mode active!)',
      editionNote: 'Reunion HD allows toggling Hard Mode at the final save point and retrying Phase 2 independently.',
    },
    storyModeEssential: true,
  },
];
