// نِزال — authoritative game server (120 weapons · 9 maps · 10 skills · 100 skins).
import { upgradeWebSocket, onShutdown, getWebSockets } from "@netlify/server";

import { WORLD_WIDTH, WORLD_HEIGHT, scaleMapLayout } from "../../public/world-layout.js";
import { createSpace, stepMovement } from "../../public/world-physics.js";
import { createNavigation, avoidObstacle } from "../../public/world-navigation.js";

export const config = { path: "/ws" };

const TICK = 30;
const DT = 1 / TICK;
const W = WORLD_WIDTH;
const H = WORLD_HEIGHT;
const MOVEMENT_SCALE = 2;
const PR = 22;
const MAX_HP = 100;
const RESPAWN = 3;
const SPAWN_SHIELD = 1.5;
const DASH_CD = 2.2;
const DASH_TIME = 0.16;
const DASH_SPEED = 950;
const KILL_HEAL = 25;
const MAX_HUMANS = 24;
const MIN_FIGHTERS = 4;
const PICKUP_HEAL = 35;
const PICKUP_RESPAWN = 12;

// Preserved: 120 distinct weapons
const WEAPON_ORDER = ["master_blade", "pure_nail", "blades_of_chaos", "leviathan_axe", "energy_sword", "diamond_sword", "netherite_axe", "crucible_blade", "yamato_katana", "rivers_of_blood", "buster_sword", "gravity_hammer", "saw_cleaver", "dragon_blade", "karambit_gold", "scythe_reaper", "bow_of_light", "huntsman_bow", "storm_bow", "bocek_bow", "phantom_crossbow", "explosive_bow", "frost_bow", "venom_crossbow", "ballista_bolt", "starlight_bow", "multishot_bow", "wither_bow", "ak47", "m4a1_silenced", "desert_eagle", "vandal_rifle", "r301_carbine", "wingman", "p90_rush", "scar_gold", "needler", "smart_pistol", "megashark", "thorn_revolver", "tracer_pistols", "golden_gun", "super_shotgun", "pump_shotgun", "peacekeeper", "spas12", "eva8_auto", "flak_cannon", "dragons_breath", "hellfire_shotgun", "blunderbuss", "frost_scatter", "shock_shotgun", "doom_quad", "awp_sniper", "operator_val", "kraber_50", "widow_kiss", "railgun_q3", "gauss_rifle", "spartan_laser", "kar98k", "intervention", "ice_breaker", "sniper_pulse", "wabbajack", "fireball_staff", "frost_staff", "last_prism", "star_wrath", "gaster_blaster", "chain_lightning", "necromancer_orb", "elder_wand", "moonlight_wave", "meteor_tome", "poison_mist", "arcane_missiles", "solar_flare", "rpg7", "gjallarhorn", "tnt_cannon", "fat_man", "tf2_grenade", "minigun_sasha", "flamethrower", "plasma_cannon", "mortar_shell", "cluster_bomb", "saw_launcher", "cryo_cannon", "bfg_9000", "pulse_rifle", "plasma_pistol", "ion_beam", "tesla_cannon", "laser_rifle", "arc_reactor", "photon_lance", "void_cannon", "plasma_repeater", "sonic_wave", "quantum_pistol", "meowmere", "gravity_gun", "portal_gun", "trident_poseidon", "kunai_genji", "shuriken_storm", "scorpion_spear", "chakram_blade", "peashooter", "card_dealer", "whip_vampire", "boomerang_link", "gunblade", "crowbar_gordon", "chainsaw_doom", "mjolnir", "zenith_omega"];
const WEAPONS = {
  "master_blade": {
    "type": "melee",
    "dmg": 38,
    "cd": 0.4,
    "range": 88,
    "arc": 2.05,
    "speed": 302,
    "fullHpWave": true,
    "waveDmg": 24,
    "pspeed": 900
  },
  "pure_nail": {
    "type": "melee",
    "dmg": 27,
    "cd": 0.25,
    "range": 82,
    "arc": 1.45,
    "speed": 324,
    "lunge": 155
  },
  "blades_of_chaos": {
    "type": "melee",
    "dmg": 34,
    "cd": 0.39,
    "range": 116,
    "arc": 2.3,
    "speed": 298,
    "burn": {
      "dps": 7,
      "dur": 2.6
    },
    "pull": 150
  },
  "leviathan_axe": {
    "type": "proj",
    "dmg": 42,
    "cd": 0.68,
    "pspeed": 780,
    "life": 0.78,
    "count": 1,
    "spread": 0,
    "radius": 11,
    "speed": 282,
    "boomerang": true,
    "pierce": 2,
    "slow": {
      "factor": 0.45,
      "dur": 2.0
    }
  },
  "energy_sword": {
    "type": "melee",
    "dmg": 58,
    "cd": 0.58,
    "range": 96,
    "arc": 1.9,
    "speed": 312,
    "lunge": 260,
    "shieldBreak": true
  },
  "diamond_sword": {
    "type": "melee",
    "dmg": 34,
    "cd": 0.38,
    "range": 80,
    "arc": 1.9,
    "speed": 296,
    "knockback": 280
  },
  "netherite_axe": {
    "type": "melee",
    "dmg": 62,
    "cd": 0.78,
    "range": 88,
    "arc": 1.75,
    "speed": 268,
    "shieldBreak": true,
    "knockback": 240
  },
  "crucible_blade": {
    "type": "melee",
    "dmg": 68,
    "cd": 0.64,
    "range": 104,
    "arc": 2.2,
    "speed": 292,
    "explode": 95,
    "explodeDmg": 32,
    "burn": {
      "dps": 9,
      "dur": 2.4
    }
  },
  "yamato_katana": {
    "type": "melee",
    "dmg": 44,
    "cd": 0.29,
    "range": 108,
    "arc": 2.1,
    "speed": 322,
    "lunge": 190,
    "crit": {
      "chance": 0.35,
      "mult": 1.65
    }
  },
  "rivers_of_blood": {
    "type": "melee",
    "dmg": 36,
    "cd": 0.34,
    "range": 104,
    "arc": 2.25,
    "speed": 308,
    "lifesteal": 0.22,
    "poison": {
      "dps": 8,
      "dur": 2.5
    }
  },
  "buster_sword": {
    "type": "melee",
    "dmg": 66,
    "cd": 0.86,
    "range": 112,
    "arc": 2.7,
    "speed": 252,
    "knockback": 310
  },
  "gravity_hammer": {
    "type": "melee",
    "dmg": 54,
    "cd": 0.82,
    "range": 105,
    "arc": 3.14,
    "speed": 258,
    "knockback": 420,
    "stun": 0.35
  },
  "saw_cleaver": {
    "type": "melee",
    "dmg": 39,
    "cd": 0.38,
    "range": 88,
    "arc": 1.9,
    "speed": 296,
    "lifesteal": 0.18
  },
  "dragon_blade": {
    "type": "melee",
    "dmg": 42,
    "cd": 0.32,
    "range": 98,
    "arc": 2.15,
    "speed": 330,
    "lunge": 210
  },
  "karambit_gold": {
    "type": "melee",
    "dmg": 24,
    "cd": 0.21,
    "range": 68,
    "arc": 1.6,
    "speed": 344,
    "crit": {
      "chance": 0.25,
      "mult": 1.6
    }
  },
  "scythe_reaper": {
    "type": "melee",
    "dmg": 46,
    "cd": 0.52,
    "range": 122,
    "arc": 2.75,
    "speed": 286,
    "lifesteal": 0.25
  },
  "bow_of_light": {
    "type": "proj",
    "dmg": 52,
    "cd": 0.74,
    "pspeed": 1480,
    "life": 0.95,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 265,
    "pierce": 3
  },
  "huntsman_bow": {
    "type": "proj",
    "dmg": 42,
    "cd": 0.72,
    "pspeed": 1180,
    "life": 0.9,
    "count": 1,
    "spread": 0,
    "radius": 5,
    "speed": 262
  },
  "storm_bow": {
    "type": "proj",
    "dmg": 38,
    "cd": 0.66,
    "pspeed": 1260,
    "life": 1.15,
    "count": 1,
    "spread": 0,
    "radius": 5,
    "speed": 274,
    "bounce": 2
  },
  "bocek_bow": {
    "type": "proj",
    "dmg": 21,
    "cd": 0.58,
    "pspeed": 1320,
    "life": 0.82,
    "count": 3,
    "spread": 0.14,
    "radius": 4,
    "speed": 278
  },
  "phantom_crossbow": {
    "type": "proj",
    "dmg": 40,
    "cd": 0.64,
    "pspeed": 1220,
    "life": 0.85,
    "count": 1,
    "spread": 0,
    "radius": 4.5,
    "speed": 268,
    "pierce": 1
  },
  "explosive_bow": {
    "type": "proj",
    "dmg": 36,
    "cd": 0.92,
    "pspeed": 1040,
    "life": 0.95,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 252,
    "explode": 96,
    "explodeDmg": 32
  },
  "frost_bow": {
    "type": "proj",
    "dmg": 38,
    "cd": 0.76,
    "pspeed": 1160,
    "life": 0.92,
    "count": 1,
    "spread": 0,
    "radius": 5.5,
    "speed": 262,
    "slow": {
      "factor": 0.4,
      "dur": 2.4
    }
  },
  "venom_crossbow": {
    "type": "proj",
    "dmg": 24,
    "cd": 0.52,
    "pspeed": 1180,
    "life": 0.85,
    "count": 1,
    "spread": 0,
    "radius": 4.5,
    "speed": 272,
    "poison": {
      "dps": 9,
      "dur": 3.0
    }
  },
  "ballista_bolt": {
    "type": "proj",
    "dmg": 68,
    "cd": 1.18,
    "pspeed": 1380,
    "life": 0.95,
    "count": 1,
    "spread": 0,
    "radius": 7,
    "speed": 228,
    "pierce": 2,
    "knockback": 360
  },
  "starlight_bow": {
    "type": "proj",
    "dmg": 34,
    "cd": 0.76,
    "pspeed": 1140,
    "life": 0.72,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 266,
    "split": 3,
    "splitDmg": 20
  },
  "multishot_bow": {
    "type": "proj",
    "dmg": 18,
    "cd": 0.68,
    "pspeed": 1060,
    "life": 0.72,
    "count": 5,
    "spread": 0.38,
    "radius": 4,
    "speed": 270
  },
  "wither_bow": {
    "type": "proj",
    "dmg": 39,
    "cd": 0.78,
    "pspeed": 1200,
    "life": 0.9,
    "count": 1,
    "spread": 0,
    "radius": 5.5,
    "speed": 260,
    "poison": {
      "dps": 8,
      "dur": 2.8
    },
    "lifesteal": 0.2
  },
  "ak47": {
    "type": "proj",
    "dmg": 17,
    "cd": 0.145,
    "pspeed": 1040,
    "life": 0.74,
    "count": 1,
    "spread": 0.09,
    "radius": 4,
    "speed": 252,
    "crit": {
      "chance": 0.18,
      "mult": 1.5
    }
  },
  "m4a1_silenced": {
    "type": "proj",
    "dmg": 13,
    "cd": 0.115,
    "pspeed": 1080,
    "life": 0.76,
    "count": 1,
    "spread": 0.03,
    "radius": 3.5,
    "speed": 262
  },
  "desert_eagle": {
    "type": "proj",
    "dmg": 36,
    "cd": 0.44,
    "pspeed": 1180,
    "life": 0.78,
    "count": 1,
    "spread": 0.04,
    "radius": 5,
    "speed": 282,
    "crit": {
      "chance": 0.25,
      "mult": 1.6
    }
  },
  "vandal_rifle": {
    "type": "proj",
    "dmg": 20,
    "cd": 0.16,
    "pspeed": 1140,
    "life": 0.82,
    "count": 1,
    "spread": 0.05,
    "radius": 4,
    "speed": 256,
    "crit": {
      "chance": 0.22,
      "mult": 1.7
    }
  },
  "r301_carbine": {
    "type": "proj",
    "dmg": 12,
    "cd": 0.1,
    "pspeed": 1020,
    "life": 0.72,
    "count": 1,
    "spread": 0.06,
    "radius": 3.8,
    "speed": 264
  },
  "wingman": {
    "type": "proj",
    "dmg": 31,
    "cd": 0.36,
    "pspeed": 1160,
    "life": 0.75,
    "count": 1,
    "spread": 0.04,
    "radius": 4.8,
    "speed": 292
  },
  "p90_rush": {
    "type": "proj",
    "dmg": 9,
    "cd": 0.068,
    "pspeed": 940,
    "life": 0.6,
    "count": 1,
    "spread": 0.14,
    "radius": 3.4,
    "speed": 278
  },
  "scar_gold": {
    "type": "proj",
    "dmg": 18,
    "cd": 0.15,
    "pspeed": 1100,
    "life": 0.78,
    "count": 1,
    "spread": 0.06,
    "radius": 4,
    "speed": 260
  },
  "needler": {
    "type": "proj",
    "dmg": 10,
    "cd": 0.11,
    "pspeed": 780,
    "life": 0.95,
    "count": 1,
    "spread": 0.12,
    "radius": 4,
    "speed": 265,
    "homing": 0.11
  },
  "smart_pistol": {
    "type": "proj",
    "dmg": 15,
    "cd": 0.28,
    "pspeed": 900,
    "life": 0.92,
    "count": 2,
    "spread": 0.18,
    "radius": 4,
    "speed": 284,
    "homing": 0.16
  },
  "megashark": {
    "type": "proj",
    "dmg": 11,
    "cd": 0.065,
    "pspeed": 1040,
    "life": 0.76,
    "count": 1,
    "spread": 0.11,
    "radius": 4.2,
    "speed": 254
  },
  "thorn_revolver": {
    "type": "proj",
    "dmg": 24,
    "cd": 0.34,
    "pspeed": 1120,
    "life": 0.8,
    "count": 1,
    "spread": 0.04,
    "radius": 4.8,
    "speed": 276,
    "poison": {
      "dps": 8,
      "dur": 2.8
    }
  },
  "tracer_pistols": {
    "type": "proj",
    "dmg": 9,
    "cd": 0.09,
    "pspeed": 980,
    "life": 0.62,
    "count": 2,
    "spread": 0.14,
    "radius": 3.5,
    "speed": 308
  },
  "golden_gun": {
    "type": "proj",
    "dmg": 84,
    "cd": 1.35,
    "pspeed": 1500,
    "life": 1.0,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 282,
    "shieldBreak": true
  },
  "super_shotgun": {
    "type": "proj",
    "dmg": 11,
    "cd": 0.92,
    "pspeed": 940,
    "life": 0.38,
    "count": 10,
    "spread": 0.52,
    "radius": 4.2,
    "speed": 260,
    "knockback": 90
  },
  "pump_shotgun": {
    "type": "proj",
    "dmg": 10,
    "cd": 0.84,
    "pspeed": 900,
    "life": 0.36,
    "count": 7,
    "spread": 0.42,
    "radius": 4,
    "speed": 254
  },
  "peacekeeper": {
    "type": "proj",
    "dmg": 13,
    "cd": 0.88,
    "pspeed": 1040,
    "life": 0.46,
    "count": 6,
    "spread": 0.22,
    "radius": 4.5,
    "speed": 262
  },
  "spas12": {
    "type": "proj",
    "dmg": 9,
    "cd": 0.56,
    "pspeed": 890,
    "life": 0.34,
    "count": 6,
    "spread": 0.44,
    "radius": 3.8,
    "speed": 258
  },
  "eva8_auto": {
    "type": "proj",
    "dmg": 8,
    "cd": 0.36,
    "pspeed": 880,
    "life": 0.34,
    "count": 5,
    "spread": 0.48,
    "radius": 3.8,
    "speed": 266
  },
  "flak_cannon": {
    "type": "proj",
    "dmg": 11,
    "cd": 0.86,
    "pspeed": 860,
    "life": 0.68,
    "count": 8,
    "spread": 0.5,
    "radius": 4.2,
    "speed": 246,
    "bounce": 1
  },
  "dragons_breath": {
    "type": "proj",
    "dmg": 9,
    "cd": 0.86,
    "pspeed": 820,
    "life": 0.38,
    "count": 7,
    "spread": 0.52,
    "radius": 4.5,
    "speed": 252,
    "burn": {
      "dps": 6,
      "dur": 2.4
    }
  },
  "hellfire_shotgun": {
    "type": "proj",
    "dmg": 9,
    "cd": 0.52,
    "pspeed": 880,
    "life": 0.33,
    "count": 6,
    "spread": 0.46,
    "radius": 3.8,
    "speed": 262,
    "lifesteal": 0.2
  },
  "blunderbuss": {
    "type": "proj",
    "dmg": 10,
    "cd": 0.95,
    "pspeed": 840,
    "life": 0.32,
    "count": 8,
    "spread": 0.58,
    "radius": 4.4,
    "speed": 244,
    "knockback": 240
  },
  "frost_scatter": {
    "type": "proj",
    "dmg": 9,
    "cd": 0.72,
    "pspeed": 900,
    "life": 0.39,
    "count": 6,
    "spread": 0.48,
    "radius": 4,
    "speed": 258,
    "slow": {
      "factor": 0.45,
      "dur": 2.0
    }
  },
  "shock_shotgun": {
    "type": "proj",
    "dmg": 10,
    "cd": 0.82,
    "pspeed": 930,
    "life": 0.38,
    "count": 6,
    "spread": 0.42,
    "radius": 4,
    "speed": 258,
    "chain": {
      "count": 1,
      "range": 140,
      "dmg": 14
    }
  },
  "doom_quad": {
    "type": "proj",
    "dmg": 10,
    "cd": 1.18,
    "pspeed": 920,
    "life": 0.37,
    "count": 14,
    "spread": 0.66,
    "radius": 4,
    "speed": 240
  },
  "awp_sniper": {
    "type": "proj",
    "dmg": 78,
    "cd": 1.22,
    "pspeed": 1680,
    "life": 1.05,
    "count": 1,
    "spread": 0,
    "radius": 5.5,
    "speed": 232,
    "pierce": 2
  },
  "operator_val": {
    "type": "beam",
    "dmg": 82,
    "cd": 1.32,
    "range": 1300,
    "width": 7,
    "speed": 226,
    "pierce": 2,
    "shieldBreak": true
  },
  "kraber_50": {
    "type": "proj",
    "dmg": 88,
    "cd": 1.38,
    "pspeed": 1720,
    "life": 1.1,
    "count": 1,
    "spread": 0,
    "radius": 6.5,
    "speed": 222,
    "pierce": 3,
    "knockback": 360
  },
  "widow_kiss": {
    "type": "proj",
    "dmg": 58,
    "cd": 0.92,
    "pspeed": 1540,
    "life": 1.0,
    "count": 1,
    "spread": 0,
    "radius": 4.8,
    "speed": 252,
    "poison": {
      "dps": 7,
      "dur": 2.4
    }
  },
  "railgun_q3": {
    "type": "beam",
    "dmg": 68,
    "cd": 1.05,
    "range": 1250,
    "width": 8,
    "speed": 248,
    "pierce": 4
  },
  "gauss_rifle": {
    "type": "proj",
    "dmg": 56,
    "cd": 0.92,
    "pspeed": 1600,
    "life": 1.0,
    "count": 1,
    "spread": 0,
    "radius": 5,
    "speed": 252,
    "chain": {
      "count": 1,
      "range": 180,
      "dmg": 24
    }
  },
  "spartan_laser": {
    "type": "beam",
    "dmg": 78,
    "cd": 1.42,
    "range": 1200,
    "width": 13,
    "speed": 220,
    "pierce": 5,
    "explode": 90,
    "explodeDmg": 32
  },
  "kar98k": {
    "type": "proj",
    "dmg": 54,
    "cd": 0.86,
    "pspeed": 1480,
    "life": 1.0,
    "count": 1,
    "spread": 0,
    "radius": 4.8,
    "speed": 256,
    "crit": {
      "chance": 0.3,
      "mult": 1.6
    }
  },
  "intervention": {
    "type": "proj",
    "dmg": 64,
    "cd": 1.02,
    "pspeed": 1620,
    "life": 1.05,
    "count": 1,
    "spread": 0,
    "radius": 5,
    "speed": 246,
    "pierce": 1
  },
  "ice_breaker": {
    "type": "proj",
    "dmg": 56,
    "cd": 0.98,
    "pspeed": 1500,
    "life": 1.0,
    "count": 1,
    "spread": 0,
    "radius": 5.5,
    "speed": 244,
    "slow": {
      "factor": 0.5,
      "dur": 1.8
    },
    "explode": 70,
    "explodeDmg": 22
  },
  "sniper_pulse": {
    "type": "proj",
    "dmg": 52,
    "cd": 0.84,
    "pspeed": 1420,
    "life": 1.18,
    "count": 1,
    "spread": 0,
    "radius": 5,
    "speed": 252,
    "bounce": 1
  },
  "wabbajack": {
    "type": "proj",
    "dmg": 42,
    "cd": 0.92,
    "pspeed": 680,
    "life": 1.25,
    "count": 1,
    "spread": 0,
    "radius": 11,
    "speed": 248,
    "explode": 105,
    "explodeDmg": 38,
    "crit": {
      "chance": 0.4,
      "mult": 1.7
    }
  },
  "fireball_staff": {
    "type": "proj",
    "dmg": 36,
    "cd": 1.02,
    "pspeed": 590,
    "life": 1.3,
    "count": 1,
    "spread": 0,
    "radius": 11,
    "speed": 242,
    "explode": 100,
    "explodeDmg": 32,
    "burn": {
      "dps": 6,
      "dur": 2.2
    }
  },
  "frost_staff": {
    "type": "proj",
    "dmg": 30,
    "cd": 0.88,
    "pspeed": 640,
    "life": 1.2,
    "count": 1,
    "spread": 0,
    "radius": 10,
    "speed": 254,
    "explode": 95,
    "explodeDmg": 24,
    "slow": {
      "factor": 0.42,
      "dur": 2.6
    }
  },
  "last_prism": {
    "type": "beam",
    "dmg": 24,
    "cd": 0.22,
    "range": 950,
    "width": 14,
    "speed": 240,
    "pierce": 6
  },
  "star_wrath": {
    "type": "proj",
    "dmg": 28,
    "cd": 0.66,
    "pspeed": 920,
    "life": 0.95,
    "count": 3,
    "spread": 0.24,
    "radius": 8,
    "speed": 262,
    "explode": 70,
    "explodeDmg": 18
  },
  "gaster_blaster": {
    "type": "beam",
    "dmg": 58,
    "cd": 0.92,
    "range": 1100,
    "width": 18,
    "speed": 258,
    "pierce": 6
  },
  "chain_lightning": {
    "type": "proj",
    "dmg": 28,
    "cd": 0.68,
    "pspeed": 1120,
    "life": 0.9,
    "count": 1,
    "spread": 0,
    "radius": 7,
    "speed": 260,
    "chain": {
      "count": 4,
      "range": 240,
      "dmg": 22
    }
  },
  "necromancer_orb": {
    "type": "proj",
    "dmg": 26,
    "cd": 0.62,
    "pspeed": 640,
    "life": 1.35,
    "count": 1,
    "spread": 0,
    "radius": 9,
    "speed": 256,
    "homing": 0.09,
    "lifesteal": 0.35
  },
  "elder_wand": {
    "type": "proj",
    "dmg": 44,
    "cd": 0.64,
    "pspeed": 1340,
    "life": 0.95,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 274,
    "shieldBreak": true
  },
  "moonlight_wave": {
    "type": "proj",
    "dmg": 40,
    "cd": 0.72,
    "pspeed": 980,
    "life": 1.05,
    "count": 1,
    "spread": 0,
    "radius": 10,
    "speed": 264,
    "pierce": 2,
    "slow": {
      "factor": 0.55,
      "dur": 1.8
    }
  },
  "meteor_tome": {
    "type": "proj",
    "dmg": 48,
    "cd": 1.34,
    "pspeed": 500,
    "life": 1.4,
    "count": 1,
    "spread": 0,
    "radius": 14,
    "speed": 232,
    "explode": 135,
    "explodeDmg": 42,
    "burn": {
      "dps": 8,
      "dur": 2.5
    }
  },
  "poison_mist": {
    "type": "proj",
    "dmg": 18,
    "cd": 0.78,
    "pspeed": 640,
    "life": 1.0,
    "count": 3,
    "spread": 0.34,
    "radius": 8,
    "speed": 252,
    "poison": {
      "dps": 9,
      "dur": 3.0
    }
  },
  "arcane_missiles": {
    "type": "proj",
    "dmg": 17,
    "cd": 0.62,
    "pspeed": 720,
    "life": 1.15,
    "count": 3,
    "spread": 0.42,
    "radius": 6.5,
    "speed": 266,
    "homing": 0.14
  },
  "solar_flare": {
    "type": "proj",
    "dmg": 36,
    "cd": 0.88,
    "pspeed": 760,
    "life": 1.05,
    "count": 1,
    "spread": 0,
    "radius": 10,
    "speed": 254,
    "explode": 95,
    "explodeDmg": 26,
    "stun": 0.3
  },
  "rpg7": {
    "type": "proj",
    "dmg": 44,
    "cd": 1.28,
    "pspeed": 700,
    "life": 1.35,
    "count": 1,
    "spread": 0,
    "radius": 8,
    "speed": 222,
    "explode": 125,
    "explodeDmg": 42,
    "knockback": 260
  },
  "gjallarhorn": {
    "type": "proj",
    "dmg": 46,
    "cd": 1.35,
    "pspeed": 780,
    "life": 1.3,
    "count": 1,
    "spread": 0,
    "radius": 9,
    "speed": 226,
    "explode": 110,
    "explodeDmg": 36,
    "split": 4,
    "splitDmg": 20,
    "homing": 0.06
  },
  "tnt_cannon": {
    "type": "proj",
    "dmg": 48,
    "cd": 1.24,
    "pspeed": 560,
    "life": 1.25,
    "count": 1,
    "spread": 0,
    "radius": 11,
    "speed": 228,
    "bounce": 1,
    "explode": 130,
    "explodeDmg": 44
  },
  "fat_man": {
    "type": "proj",
    "dmg": 60,
    "cd": 1.95,
    "pspeed": 460,
    "life": 1.5,
    "count": 1,
    "spread": 0,
    "radius": 14,
    "speed": 196,
    "explode": 195,
    "explodeDmg": 60,
    "burn": {
      "dps": 8,
      "dur": 2.5
    }
  },
  "tf2_grenade": {
    "type": "proj",
    "dmg": 36,
    "cd": 0.86,
    "pspeed": 640,
    "life": 1.25,
    "count": 1,
    "spread": 0,
    "radius": 8,
    "speed": 242,
    "bounce": 2,
    "explode": 95,
    "explodeDmg": 32
  },
  "minigun_sasha": {
    "type": "proj",
    "dmg": 10,
    "cd": 0.055,
    "pspeed": 1020,
    "life": 0.68,
    "count": 1,
    "spread": 0.18,
    "radius": 3.5,
    "speed": 195
  },
  "flamethrower": {
    "type": "proj",
    "dmg": 7,
    "cd": 0.075,
    "pspeed": 520,
    "life": 0.45,
    "count": 2,
    "spread": 0.28,
    "radius": 8,
    "speed": 240,
    "burn": {
      "dps": 10,
      "dur": 2.5
    }
  },
  "plasma_cannon": {
    "type": "proj",
    "dmg": 24,
    "cd": 0.46,
    "pspeed": 780,
    "life": 1.05,
    "count": 1,
    "spread": 0,
    "radius": 8,
    "speed": 240,
    "explode": 65,
    "explodeDmg": 18
  },
  "mortar_shell": {
    "type": "proj",
    "dmg": 42,
    "cd": 1.22,
    "pspeed": 590,
    "life": 1.2,
    "count": 1,
    "spread": 0,
    "radius": 10,
    "speed": 218,
    "explode": 120,
    "explodeDmg": 34,
    "stun": 0.4
  },
  "cluster_bomb": {
    "type": "proj",
    "dmg": 32,
    "cd": 1.32,
    "pspeed": 600,
    "life": 0.95,
    "count": 1,
    "spread": 0,
    "radius": 10,
    "speed": 226,
    "explode": 80,
    "explodeDmg": 24,
    "split": 5,
    "splitDmg": 18
  },
  "saw_launcher": {
    "type": "proj",
    "dmg": 34,
    "cd": 0.62,
    "pspeed": 840,
    "life": 1.18,
    "count": 1,
    "spread": 0,
    "radius": 9.5,
    "speed": 248,
    "pierce": 2,
    "bounce": 2
  },
  "cryo_cannon": {
    "type": "proj",
    "dmg": 8,
    "cd": 0.085,
    "pspeed": 560,
    "life": 0.5,
    "count": 2,
    "spread": 0.25,
    "radius": 8,
    "speed": 242,
    "slow": {
      "factor": 0.35,
      "dur": 2.2
    }
  },
  "bfg_9000": {
    "type": "proj",
    "dmg": 68,
    "cd": 1.65,
    "pspeed": 480,
    "life": 1.55,
    "count": 1,
    "spread": 0,
    "radius": 15,
    "speed": 216,
    "explode": 175,
    "explodeDmg": 58,
    "chain": {
      "count": 3,
      "range": 280,
      "dmg": 28
    }
  },
  "pulse_rifle": {
    "type": "proj",
    "dmg": 12,
    "cd": 0.115,
    "pspeed": 1040,
    "life": 0.72,
    "count": 1,
    "spread": 0.06,
    "radius": 4.2,
    "speed": 262
  },
  "plasma_pistol": {
    "type": "proj",
    "dmg": 16,
    "cd": 0.22,
    "pspeed": 980,
    "life": 0.78,
    "count": 1,
    "spread": 0.05,
    "radius": 5,
    "speed": 282,
    "shieldBreak": true
  },
  "ion_beam": {
    "type": "beam",
    "dmg": 20,
    "cd": 0.24,
    "range": 880,
    "width": 9,
    "speed": 266,
    "pierce": 3
  },
  "tesla_cannon": {
    "type": "proj",
    "dmg": 16,
    "cd": 0.34,
    "pspeed": 900,
    "life": 0.58,
    "count": 1,
    "spread": 0.16,
    "radius": 7,
    "speed": 268,
    "chain": {
      "count": 3,
      "range": 210,
      "dmg": 14
    }
  },
  "laser_rifle": {
    "type": "proj",
    "dmg": 15,
    "cd": 0.16,
    "pspeed": 1120,
    "life": 0.8,
    "count": 1,
    "spread": 0.07,
    "radius": 4.2,
    "speed": 268
  },
  "arc_reactor": {
    "type": "beam",
    "dmg": 62,
    "cd": 0.95,
    "range": 1050,
    "width": 15,
    "speed": 268,
    "pierce": 4,
    "knockback": 320
  },
  "photon_lance": {
    "type": "proj",
    "dmg": 30,
    "cd": 0.46,
    "pspeed": 1240,
    "life": 0.88,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 268,
    "pierce": 3
  },
  "void_cannon": {
    "type": "proj",
    "dmg": 38,
    "cd": 0.96,
    "pspeed": 640,
    "life": 1.18,
    "count": 1,
    "spread": 0,
    "radius": 11,
    "speed": 246,
    "explode": 105,
    "explodeDmg": 28,
    "pull": 160
  },
  "plasma_repeater": {
    "type": "proj",
    "dmg": 14,
    "cd": 0.34,
    "pspeed": 940,
    "life": 0.76,
    "count": 3,
    "spread": 0.16,
    "radius": 4.8,
    "speed": 260
  },
  "sonic_wave": {
    "type": "proj",
    "dmg": 18,
    "cd": 0.52,
    "pspeed": 780,
    "life": 0.56,
    "count": 3,
    "spread": 0.38,
    "radius": 9,
    "speed": 288,
    "knockback": 320
  },
  "quantum_pistol": {
    "type": "proj",
    "dmg": 19,
    "cd": 0.32,
    "pspeed": 1080,
    "life": 1.08,
    "count": 2,
    "spread": 0.1,
    "radius": 4.2,
    "speed": 282,
    "bounce": 2
  },
  "meowmere": {
    "type": "proj",
    "dmg": 38,
    "cd": 0.56,
    "pspeed": 920,
    "life": 1.32,
    "count": 1,
    "spread": 0,
    "radius": 9,
    "speed": 284,
    "bounce": 3,
    "explode": 70,
    "explodeDmg": 22
  },
  "gravity_gun": {
    "type": "proj",
    "dmg": 28,
    "cd": 0.58,
    "pspeed": 920,
    "life": 0.62,
    "count": 1,
    "spread": 0,
    "radius": 13,
    "speed": 274,
    "knockback": 520,
    "stun": 0.45
  },
  "portal_gun": {
    "type": "proj",
    "dmg": 24,
    "cd": 0.52,
    "pspeed": 1080,
    "life": 1.25,
    "count": 2,
    "spread": 0.14,
    "radius": 7,
    "speed": 288,
    "bounce": 3
  },
  "trident_poseidon": {
    "type": "proj",
    "dmg": 42,
    "cd": 0.72,
    "pspeed": 1160,
    "life": 0.88,
    "count": 1,
    "spread": 0,
    "radius": 7,
    "speed": 280,
    "pierce": 2,
    "chain": {
      "count": 2,
      "range": 170,
      "dmg": 18
    }
  },
  "kunai_genji": {
    "type": "proj",
    "dmg": 12,
    "cd": 0.34,
    "pspeed": 1180,
    "life": 0.78,
    "count": 3,
    "spread": 0.14,
    "radius": 4,
    "speed": 312
  },
  "shuriken_storm": {
    "type": "proj",
    "dmg": 20,
    "cd": 0.36,
    "pspeed": 1060,
    "life": 1.05,
    "count": 2,
    "spread": 0.18,
    "radius": 6,
    "speed": 306,
    "bounce": 2,
    "pierce": 1
  },
  "scorpion_spear": {
    "type": "proj",
    "dmg": 36,
    "cd": 0.78,
    "pspeed": 1260,
    "life": 0.68,
    "count": 1,
    "spread": 0,
    "radius": 7,
    "speed": 278,
    "pull": 380,
    "stun": 0.45
  },
  "chakram_blade": {
    "type": "proj",
    "dmg": 28,
    "cd": 0.48,
    "pspeed": 880,
    "life": 0.82,
    "count": 1,
    "spread": 0,
    "radius": 9,
    "speed": 294,
    "boomerang": true,
    "pierce": 2
  },
  "peashooter": {
    "type": "proj",
    "dmg": 11,
    "cd": 0.11,
    "pspeed": 1060,
    "life": 0.74,
    "count": 1,
    "spread": 0.05,
    "radius": 4.5,
    "speed": 294
  },
  "card_dealer": {
    "type": "proj",
    "dmg": 16,
    "cd": 0.48,
    "pspeed": 980,
    "life": 0.82,
    "count": 3,
    "spread": 0.22,
    "radius": 5.5,
    "speed": 284,
    "pierce": 1,
    "slow": {
      "factor": 0.6,
      "dur": 1.2
    }
  },
  "whip_vampire": {
    "type": "melee",
    "dmg": 32,
    "cd": 0.38,
    "range": 138,
    "arc": 1.35,
    "speed": 294,
    "lifesteal": 0.28
  },
  "boomerang_link": {
    "type": "proj",
    "dmg": 24,
    "cd": 0.46,
    "pspeed": 820,
    "life": 0.82,
    "count": 1,
    "spread": 0,
    "radius": 8,
    "speed": 292,
    "boomerang": true,
    "stun": 0.3
  },
  "gunblade": {
    "type": "proj",
    "dmg": 34,
    "cd": 0.52,
    "pspeed": 1180,
    "life": 0.82,
    "count": 1,
    "spread": 0,
    "radius": 6,
    "speed": 278,
    "crit": {
      "chance": 0.3,
      "mult": 1.55
    },
    "shieldBreak": true
  },
  "crowbar_gordon": {
    "type": "melee",
    "dmg": 28,
    "cd": 0.26,
    "range": 74,
    "arc": 1.8,
    "speed": 324,
    "knockback": 170
  },
  "chainsaw_doom": {
    "type": "melee",
    "dmg": 14,
    "cd": 0.11,
    "range": 78,
    "arc": 1.8,
    "speed": 282,
    "lifesteal": 0.25
  },
  "mjolnir": {
    "type": "proj",
    "dmg": 44,
    "cd": 0.66,
    "pspeed": 960,
    "life": 0.84,
    "count": 1,
    "spread": 0,
    "radius": 10,
    "speed": 286,
    "boomerang": true,
    "pierce": 2,
    "chain": {
      "count": 3,
      "range": 210,
      "dmg": 20
    },
    "stun": 0.28
  },
  "zenith_omega": {
    "type": "proj",
    "dmg": 58,
    "cd": 0.28,
    "pspeed": 1360,
    "life": 1.18,
    "count": 3,
    "spread": 0.22,
    "radius": 11,
    "speed": 338,
    "pierce": 6,
    "homing": 0.18,
    "bounce": 1,
    "explode": 95,
    "explodeDmg": 32,
    "chain": {
      "count": 4,
      "range": 260,
      "dmg": 28
    },
    "lifesteal": 0.35,
    "burn": {
      "dps": 12,
      "dur": 3.0
    },
    "slow": {
      "factor": 0.45,
      "dur": 1.6
    },
    "crit": {
      "chance": 0.5,
      "mult": 1.75
    },
    "shieldBreak": true,
    "ultimate": true
  }
};

// AUTO-GENERATED: 9 maps, 10 character skills, 100 character skins
const MAP_ORDER = ["sand_arena", "ice_citadel", "volcano_core", "neon_cyber", "emerald_jungle", "sky_fortress", "toxic_factory", "void_rift", "pharaoh_tomb"];
const MAPS = {"sand_arena": {"walls": [[1100, 700, 200, 200], [700, 450, 120, 120], [1580, 450, 120, 120], [700, 1030, 120, 120], [1580, 1030, 120, 120], [1050, 250, 300, 50], [1050, 1300, 300, 50], [350, 600, 50, 400], [2000, 600, 50, 400], [250, 200, 250, 50], [250, 200, 50, 200], [1900, 200, 250, 50], [2100, 200, 50, 200], [250, 1350, 250, 50], [250, 1200, 50, 200], [1900, 1350, 250, 50], [2100, 1200, 50, 200]], "pickups": [[1200, 520], [1200, 1080], [540, 800], [1860, 800]], "name": "الساحة الرملية"}, "ice_citadel": {"walls": [[1140, 420, 120, 120], [1140, 1060, 120, 120], [620, 740, 120, 120], [1660, 740, 120, 120], [860, 540, 90, 90], [1450, 540, 90, 90], [860, 970, 90, 90], [1450, 970, 90, 90], [300, 300, 320, 46], [1780, 300, 320, 46], [300, 1254, 320, 46], [1780, 1254, 320, 46], [180, 620, 46, 360], [2174, 620, 46, 360]], "pickups": [[1200, 800], [460, 460], [1940, 1140], [460, 1140], [1940, 460]], "name": "قلعة الجليد"}, "volcano_core": {"walls": [[1080, 680, 240, 240], [520, 340, 160, 70], [1720, 340, 160, 70], [520, 1190, 160, 70], [1720, 1190, 160, 70], [520, 730, 80, 140], [1800, 730, 80, 140], [1020, 260, 360, 52], [1020, 1288, 360, 52], [800, 520, 64, 180], [1536, 520, 64, 180], [800, 900, 64, 180], [1536, 900, 64, 180]], "pickups": [[1200, 480], [1200, 1120], [340, 800], [2060, 800]], "name": "فوهة البركان"}, "neon_cyber": {"walls": [[420, 420, 380, 48], [1600, 420, 380, 48], [420, 1132, 380, 48], [1600, 1132, 380, 48], [1176, 180, 48, 340], [1176, 1080, 48, 340], [920, 776, 560, 48], [420, 620, 48, 360], [1932, 620, 48, 360], [700, 620, 48, 130], [1652, 850, 48, 130]], "pickups": [[1200, 640], [1200, 960], [250, 800], [2150, 800]], "name": "المدينة الرقمية"}, "emerald_jungle": {"walls": [[360, 360, 110, 110], [820, 360, 110, 110], [1470, 360, 110, 110], [1930, 360, 110, 110], [360, 1130, 110, 110], [820, 1130, 110, 110], [1470, 1130, 110, 110], [1930, 1130, 110, 110], [620, 745, 110, 110], [1145, 745, 110, 110], [1670, 745, 110, 110], [1145, 220, 110, 110], [1145, 1270, 110, 110]], "pickups": [[1000, 800], [1400, 800], [1200, 520], [1200, 1080]], "name": "معبد الغابة"}, "sky_fortress": {"walls": [[1050, 750, 300, 100], [450, 260, 160, 160], [1790, 260, 160, 160], [450, 1180, 160, 160], [1790, 1180, 160, 160], [240, 740, 150, 120], [2010, 740, 150, 120]], "pickups": [[1200, 420], [1200, 1180], [720, 800], [1680, 800]], "name": "حصن السماء"}, "toxic_factory": {"walls": [[300, 460, 280, 80], [300, 1060, 280, 80], [1820, 460, 280, 80], [1820, 1060, 280, 80], [780, 240, 80, 360], [1540, 240, 80, 360], [780, 1000, 80, 360], [1540, 1000, 80, 360], [1080, 720, 240, 160]], "pickups": [[580, 800], [1820, 800], [1200, 360], [1200, 1240]], "name": "مصنع السموم"}, "void_rift": {"walls": [[1120, 560, 160, 70], [1120, 970, 160, 70], [680, 340, 220, 60], [1500, 1200, 220, 60], [1500, 340, 220, 60], [680, 1200, 220, 60], [360, 680, 180, 60], [1860, 860, 180, 60], [860, 740, 90, 120], [1450, 740, 90, 120]], "pickups": [[1200, 800], [340, 320], [2060, 1280], [2060, 320], [340, 1280]], "name": "صدع الفراغ"}, "pharaoh_tomb": {"walls": [[920, 560, 200, 48], [1280, 560, 200, 48], [920, 992, 200, 48], [1280, 992, 200, 48], [920, 560, 48, 170], [1432, 560, 48, 170], [920, 870, 48, 170], [1432, 870, 48, 170], [360, 280, 240, 60], [1800, 280, 240, 60], [360, 1260, 240, 60], [1800, 1260, 240, 60], [360, 640, 60, 320], [1980, 640, 60, 320]], "pickups": [[1200, 800], [640, 800], [1760, 800], [1200, 260], [1200, 1340]], "name": "مقبرة الفرعون"}};
const SKILL_ORDER = ["speed_boost", "jump_leap", "invisibility", "shield_dome", "heal_pulse", "blink_dash", "rage_aura", "shockwave", "freeze_nova", "vampire_drain"];
const SKILLS = {"speed_boost": {"cd": 8.0, "dur": 3.0}, "jump_leap": {"cd": 6.0, "dur": 0.35}, "invisibility": {"cd": 12.0, "dur": 3.2}, "shield_dome": {"cd": 11.0, "dur": 2.5}, "heal_pulse": {"cd": 13.0, "dur": 0.2}, "blink_dash": {"cd": 7.0, "dur": 0.1}, "rage_aura": {"cd": 12.0, "dur": 3.5}, "shockwave": {"cd": 9.0, "dur": 0.2}, "freeze_nova": {"cd": 10.0, "dur": 0.2}, "vampire_drain": {"cd": 11.0, "dur": 0.2}};
const SKIN_COUNT = 100;

const DEFAULT_WEAPON = "master_blade";
const DEFAULT_MAP = "sand_arena";
const DEFAULT_SKILL = "speed_boost";
const BOT_WEAPON_POOL = WEAPON_ORDER.filter((k) => !WEAPONS[k].ultimate);

for (const id of MAP_ORDER) MAPS[id] = scaleMapLayout({ ...MAPS[id], id });

let activeMapId = DEFAULT_MAP;
let WALLS = MAPS[activeMapId].walls;
let movementSpace = createSpace(WALLS, W, H);
let navigation = createNavigation(movementSpace, PR);
let PICKUP_SPOTS = MAPS[activeMapId].pickups;
let pickups = PICKUP_SPOTS.map(([x, y]) => ({ x, y, active: true, respawnAt: 0 }));

const COLORS = [
  "#f0a830", "#e0393e", "#3fb6c9", "#8ad04f", "#c77dff", "#ff7b54",
  "#4f8cff", "#ffd23f", "#2ec4a6", "#ff5fa2", "#b5835a", "#9be7ff",
];
const BOT_NAMES = ["صقر", "ذئب", "نمر", "عقاب", "فهد", "ثعلب", "أسد", "شاهين"];

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const conns = new Set();
const players = new Map();
let bullets = [];
let events = [];
let now = 0;
let nextId = 1;
let nextBulletId = 1;
let colorCursor = 0;
let loop = null;
let rosterDirty = true;
let tickCount = 0;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;
const angDiff = (a, b) => {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
};
const num = (v, fallback = 0) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
const wIdxOf = (k) => { const i = WEAPON_ORDER.indexOf(k); return i >= 0 ? i : 0; };
const skIdxOf = (k) => { const i = SKILL_ORDER.indexOf(k); return i >= 0 ? i : 0; };

function circleHitsRect(x, y, r, [rx, ry, rw, rh]) {
  const cx = clamp(x, rx, rx + rw);
  const cy = clamp(y, ry, ry + rh);
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy < r * r;
}

function pointInWall(x, y, r = 0) {
  for (const w of WALLS) if (circleHitsRect(x, y, r, w)) return true;
  return false;
}

function blocked(x0, y0, x1, y1) {
  const d = Math.hypot(x1 - x0, y1 - y0);
  const steps = Math.max(1, Math.ceil(d / 10));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (pointInWall(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)) return true;
  }
  return false;
}

function collide(p) {
  for (const [rx, ry, rw, rh] of WALLS) {
    const cx = clamp(p.x, rx, rx + rw);
    const cy = clamp(p.y, ry, ry + rh);
    const dx = p.x - cx;
    const dy = p.y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 >= PR * PR) continue;
    if (d2 > 0.0001) {
      const d = Math.sqrt(d2);
      p.x = cx + (dx / d) * PR;
      p.y = cy + (dy / d) * PR;
    } else {
      const left = p.x - rx;
      const right = rx + rw - p.x;
      const top = p.y - ry;
      const bottom = ry + rh - p.y;
      const m = Math.min(left, right, top, bottom);
      if (m === left) p.x = rx - PR;
      else if (m === right) p.x = rx + rw + PR;
      else if (m === top) p.y = ry - PR;
      else p.y = ry + rh + PR;
    }
  }
  p.x = clamp(p.x, PR, W - PR);
  p.y = clamp(p.y, PR, H - PR);
}

function setMap(mapId) {
  if (!MAPS[mapId] || mapId === activeMapId) return;
  activeMapId = mapId;
  WALLS = MAPS[activeMapId].walls;
  movementSpace = createSpace(WALLS, W, H);
  navigation = createNavigation(movementSpace, PR);
  PICKUP_SPOTS = MAPS[activeMapId].pickups;
  pickups = PICKUP_SPOTS.map(([x, y]) => ({ x, y, active: true, respawnAt: 0 }));
  bullets = [];
  for (const p of players.values()) {
    if (p.alive) collide(p);
  }
  const msg = JSON.stringify({ t: "map", mapId: activeMapId, walls: WALLS, pickups: PICKUP_SPOTS });
  for (const c of conns) if (c.ws.readyState === 1) send(c, msg);
  events.push(["map", activeMapId]);
}

function findSpawn() {
  let best = null;
  let bestScore = -1;
  for (let i = 0; i < 16; i++) {
    const x = 80 + Math.random() * (W - 160);
    const y = 80 + Math.random() * (H - 160);
    if (pointInWall(x, y, PR + 8)) continue;
    let minD = 5000;
    for (const q of players.values()) {
      if (!q.alive) continue;
      minD = Math.min(minD, Math.hypot(q.x - x, q.y - y));
    }
    if (minD > bestScore) {
      bestScore = minD;
      best = [x, y];
    }
  }
  return best || [W / 2, 120];
}

// ---------------------------------------------------------------------------
// Players
// ---------------------------------------------------------------------------
function clearStatuses(p) {
  p.burnUntil = 0; p.burnDps = 0; p.burnBy = 0; p.burnW = DEFAULT_WEAPON;
  p.poisonUntil = 0; p.poisonDps = 0; p.poisonBy = 0; p.poisonW = DEFAULT_WEAPON;
  p.slowUntil = 0; p.slowFactor = 1;
  p.stunUntil = 0;
  p.speedBoostUntil = 0;
  p.invisUntil = 0;
  p.rageUntil = 0;
  p.jumpUntil = 0;
}

function createPlayer({ name, weapon, skill = DEFAULT_SKILL, skinIdx = 0, color = null, bot = false }) {
  const validColor = typeof color === "string" && /^#[0-9a-fA-F]{6}$/.test(color)
    ? color
    : COLORS[colorCursor++ % COLORS.length];
  const p = {
    id: nextId++,
    name,
    bot,
    color: validColor,
    skinIdx: clamp(Math.floor(num(skinIdx, 0)), 0, SKIN_COUNT - 1),
    weapon: WEAPONS[weapon] ? weapon : DEFAULT_WEAPON,
    nextWeapon: WEAPONS[weapon] ? weapon : DEFAULT_WEAPON,
    skill: SKILLS[skill] ? skill : DEFAULT_SKILL,
    nextSkill: SKILLS[skill] ? skill : DEFAULT_SKILL,
    skillCdUntil: 0,
    x: 0, y: 0, a: 0,
    hp: MAX_HP,
    alive: false,
    respawnAt: 0,
    shieldUntil: 0,
    cdUntil: 0,
    dashUntil: 0,
    dashCdUntil: 0,
    dashDir: [1, 0],
    jumpDir: [1, 0],
    hitAt: -10,
    dotTick: 0,
    kills: 0, deaths: 0, streak: 0,
    input: { mx: 0, my: 0, a: 0, f: false, d: false, k: false },
    burnUntil: 0, burnDps: 0, burnBy: 0, burnW: DEFAULT_WEAPON,
    poisonUntil: 0, poisonDps: 0, poisonBy: 0, poisonW: DEFAULT_WEAPON,
    slowUntil: 0, slowFactor: 1, stunUntil: 0,
    speedBoostUntil: 0, invisUntil: 0, rageUntil: 0, jumpUntil: 0,
    wanderA: Math.random() * Math.PI * 2, wanderUntil: 0,
    strafe: Math.random() < 0.5 ? 1 : -1, aimErr: 0, lastX: 0, lastY: 0,
  };
  players.set(p.id, p);
  spawn(p);
  rosterDirty = true;
  return p;
}

function spawn(p) {
  const [x, y] = findSpawn();
  p.x = x; p.y = y;
  p.vx = 0; p.vy = 0; p.moveSpeed = 0; p.navPath = []; p.navUntil = 0;
  p.hp = MAX_HP;
  p.alive = true;
  p.weapon = p.nextWeapon;
  p.skill = p.nextSkill;
  p.shieldUntil = now + SPAWN_SHIELD;
  p.cdUntil = now + 0.3;
  p.dashUntil = 0;
  p.skillCdUntil = 0;
  clearStatuses(p);
  p.a = Math.atan2(H / 2 - y, W / 2 - x);
  p.input.a = p.a;
  events.push(["spawn", p.id]);
}

function removePlayer(p) {
  players.delete(p.id);
  rosterDirty = true;
}

function damage(q, dmg, by, wkey, opts = {}) {
  if (!q.alive) return false;
  if (now < q.shieldUntil) {
    if (opts.shieldBreak) {
      q.shieldUntil = 0;
      events.push(["spark", r1(q.x), r1(q.y)]);
    } else return false;
  }
  const rageMult = by && now < by.rageUntil ? 1.55 : 1;
  let finalDmg = dmg * rageMult;
  let isCrit = false;
  if (opts.crit && Math.random() < opts.crit.chance) {
    finalDmg *= opts.crit.mult;
    isCrit = true;
  }
  q.hp -= finalDmg;
  q.hitAt = now;
  events.push([isCrit ? "crit" : "dmg", q.id, Math.round(finalDmg)]);
  if (opts.lifesteal && by && by !== q && by.alive) {
    by.hp = Math.min(MAX_HP, by.hp + finalDmg * opts.lifesteal);
  }
  if (q.hp <= 0) kill(q, by, wkey);
  return true;
}

function applyEffectsFromWeapon(q, by, wkey, w, sx, sy) {
  if (!q.alive) return;
  if (w.burn) { q.burnUntil = Math.max(q.burnUntil, now + w.burn.dur); q.burnDps = Math.max(q.burnDps, w.burn.dps); q.burnBy = by ? by.id : 0; q.burnW = wkey; }
  if (w.poison) { q.poisonUntil = Math.max(q.poisonUntil, now + w.poison.dur); q.poisonDps = Math.max(q.poisonDps, w.poison.dps); q.poisonBy = by ? by.id : 0; q.poisonW = wkey; }
  if (w.slow) { q.slowUntil = Math.max(q.slowUntil, now + w.slow.dur); q.slowFactor = Math.min(q.slowFactor, w.slow.factor); }
  if (w.stun) q.stunUntil = Math.max(q.stunUntil, now + w.stun);
  if (w.knockback) {
    const dx = q.x - sx, dy = q.y - sy, d = Math.hypot(dx, dy) || 1;
    q.x += (dx / d) * Math.min(180, w.knockback * 0.25);
    q.y += (dy / d) * Math.min(180, w.knockback * 0.25);
    collide(q);
  }
  if (w.pull && by) {
    const dx = by.x - q.x, dy = by.y - q.y, d = Math.hypot(dx, dy) || 1;
    if (d > PR * 2.2) {
      const pullDist = Math.min(d - PR * 2.1, w.pull * 0.35);
      q.x += (dx / d) * pullDist; q.y += (dy / d) * pullDist;
      collide(q);
    }
  }
}

function triggerChain(startX, startY, firstTarget, owner, wkey, w) {
  if (!w.chain) return;
  const hit = new Set();
  if (firstTarget) hit.add(firstTarget.id);
  let cx = startX, cy = startY;
  for (let i = 0; i < w.chain.count; i++) {
    let best = null, bestD = w.chain.range;
    for (const q of players.values()) {
      if (!q.alive || q === owner || hit.has(q.id)) continue;
      const d = Math.hypot(q.x - cx, q.y - cy);
      if (d < bestD && !blocked(cx, cy, q.x, q.y)) { bestD = d; best = q; }
    }
    if (!best) break;
    hit.add(best.id);
    events.push(["chain", r1(cx), r1(cy), r1(best.x), r1(best.y)]);
    damage(best, w.chain.dmg, owner, wkey, { shieldBreak: w.shieldBreak, lifesteal: w.lifesteal });
    cx = best.x; cy = best.y;
  }
}

function explode(x, y, owner, wkey, w) {
  const rad = w.explode || 95;
  const edmg = w.explodeDmg || w.dmg || 30;
  events.push(["boom", r1(x), r1(y), rad]);
  for (const q of players.values()) {
    if (!q.alive || q === owner) continue;
    const d = Math.hypot(q.x - x, q.y - y);
    const reach = rad + PR;
    if (d > reach || blocked(x, y, q.x, q.y)) continue;
    const scaled = edmg * (0.45 + 0.55 * (1 - d / reach));
    const dealt = damage(q, scaled, owner, wkey, { shieldBreak: w.shieldBreak, lifesteal: w.lifesteal, crit: w.crit });
    if (dealt) applyEffectsFromWeapon(q, owner, wkey, w, x, y);
  }
}

function useSkill(p) {
  const sk = SKILLS[p.skill];
  if (!sk || now < p.skillCdUntil) return;
  p.skillCdUntil = now + sk.cd;
  events.push(["skill", p.id, skIdxOf(p.skill), r1(p.x), r1(p.y)]);

  switch (p.skill) {
    case "speed_boost":
      p.speedBoostUntil = now + sk.dur;
      break;
    case "jump_leap": {
      const len = Math.hypot(p.input.mx, p.input.my);
      p.jumpDir = len > 0.1 ? [p.input.mx / len, p.input.my / len] : [Math.cos(p.a), Math.sin(p.a)];
      p.jumpUntil = now + sk.dur;
      break;
    }
    case "invisibility":
      p.invisUntil = now + sk.dur;
      break;
    case "shield_dome":
      p.shieldUntil = Math.max(p.shieldUntil, now + sk.dur);
      break;
    case "heal_pulse":
      p.hp = Math.min(MAX_HP, p.hp + 45);
      events.push(["heal", p.id, -1]);
      break;
    case "blink_dash": {
      const dist = 260;
      movementSpace.move(p, Math.cos(p.a) * dist, Math.sin(p.a) * dist, PR);
      collide(p);
      events.push(["spark", r1(p.x), r1(p.y)]);
      break;
    }
    case "rage_aura":
      p.rageUntil = now + sk.dur;
      break;
    case "shockwave": {
      events.push(["boom", r1(p.x), r1(p.y), 185]);
      for (const q of players.values()) {
        if (q === p || !q.alive) continue;
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d > 185 + PR) continue;
        damage(q, 26, p, p.weapon, { shieldBreak: true });
        q.stunUntil = Math.max(q.stunUntil, now + 0.45);
        const dx = (q.x - p.x) / (d || 1), dy = (q.y - p.y) / (d || 1);
        q.x += dx * 120; q.y += dy * 120;
        collide(q);
      }
      break;
    }
    case "freeze_nova": {
      for (const q of players.values()) {
        if (q === p || !q.alive) continue;
        if (Math.hypot(q.x - p.x, q.y - p.y) <= 260 + PR) {
          q.slowUntil = Math.max(q.slowUntil, now + 2.8);
          q.slowFactor = Math.min(q.slowFactor, 0.35);
          damage(q, 14, p, p.weapon);
        }
      }
      break;
    }
    case "vampire_drain": {
      let drained = 0;
      for (const q of players.values()) {
        if (q === p || !q.alive) continue;
        if (Math.hypot(q.x - p.x, q.y - p.y) <= 220 + PR) {
          if (damage(q, 18, p, p.weapon)) drained += 18;
        }
      }
      if (drained > 0) {
        p.hp = Math.min(MAX_HP, p.hp + Math.min(60, drained));
        events.push(["heal", p.id, -1]);
      }
      break;
    }
  }
}

function kill(q, by, wkey) {
  q.alive = false; q.hp = 0; q.deaths++; q.streak = 0;
  clearStatuses(q);
  q.respawnAt = now + RESPAWN;
  if (q.bot) {
    q.nextWeapon = BOT_WEAPON_POOL[(Math.random() * BOT_WEAPON_POOL.length) | 0];
    q.nextSkill = SKILL_ORDER[(Math.random() * SKILL_ORDER.length) | 0];
    q.skinIdx = (Math.random() * SKIN_COUNT) | 0;
  }
  let byId = 0;
  if (by && by !== q && players.has(by.id)) {
    by.kills++; by.streak++;
    if (by.alive) by.hp = Math.min(MAX_HP, by.hp + KILL_HEAL);
    byId = by.id;
  }
  events.push(["kill", byId, q.id, wIdxOf(wkey), by ? by.streak : 0]);
  rosterDirty = true;
}

function spawnSplitBullets(b, w) {
  if (!w.split || b.isSub) return;
  for (let i = 0; i < w.split; i++) {
    const ang = (i / w.split) * Math.PI * 2 + Math.random() * 0.4;
    bullets.push({
      id: nextBulletId++, o: b.o, x: b.x, y: b.y,
      vx: Math.cos(ang) * 560, vy: Math.sin(ang) * 560, a: ang,
      die: now + 0.45, w: b.w, dmg: w.splitDmg || 18,
      r: Math.max(4, (w.radius || 6) * 0.7), pierceLeft: 0, bounceLeft: 0,
      hitIds: new Set(), isSub: true, spawnedAt: now,
    });
  }
}

function fireBeam(p, wkey, w) {
  const maxR = w.range || 1000;
  const dx = Math.cos(p.a), dy = Math.sin(p.a);
  let endX = p.x + dx * maxR, endY = p.y + dy * maxR;
  const steps = Math.ceil(maxR / 14);
  const hitIds = new Set();
  const maxPierce = w.pierce ?? 0;
  for (let i = 1; i <= steps; i++) {
    const nx = p.x + dx * (i * 14), ny = p.y + dy * (i * 14);
    if (nx < 0 || ny < 0 || nx > W || ny > H || pointInWall(nx, ny, 2)) { endX = nx; endY = ny; break; }
    for (const q of players.values()) {
      if (q === p || !q.alive || hitIds.has(q.id)) continue;
      if (Math.hypot(q.x - nx, q.y - ny) <= PR + (w.width || 8) * 0.8) {
        hitIds.add(q.id);
        const dealt = damage(q, w.dmg, p, wkey, { crit: w.crit, lifesteal: w.lifesteal, shieldBreak: w.shieldBreak });
        if (dealt) {
          applyEffectsFromWeapon(q, p, wkey, w, p.x, p.y);
          events.push(["hit", r1(q.x), r1(q.y), 1]);
          if (w.chain) triggerChain(q.x, q.y, q, p, wkey, w);
        }
        if (hitIds.size > maxPierce) { endX = nx; endY = ny; i = steps + 1; break; }
      }
    }
  }
  events.push(["beam", r1(p.x + dx * PR), r1(p.y + dy * PR), r1(endX), r1(endY), wIdxOf(wkey)]);
  events.push(["shot", p.id, wIdxOf(wkey)]);
  if (w.explode) explode(endX, endY, p, wkey, w);
}

function fire(p) {
  const wkey = p.weapon;
  const w = WEAPONS[wkey];
  const rageCd = now < p.rageUntil ? 0.78 : 1;
  p.cdUntil = now + w.cd * rageCd * (p.bot ? 1.25 : 1);
  p.shieldUntil = now < p.shieldUntil ? (p.skill === "shield_dome" ? p.shieldUntil : 0) : 0;
  p.invisUntil = 0; // Attacking breaks invisibility

  if (w.type === "beam") { fireBeam(p, wkey, w); return; }

  if (w.type === "melee") {
    if (w.lunge) { p.x += Math.cos(p.a) * (w.lunge * 0.25); p.y += Math.sin(p.a) * (w.lunge * 0.25); collide(p); }
    events.push(["slash", p.id, r2(p.a), wIdxOf(wkey)]);
    for (const q of players.values()) {
      if (q === p || !q.alive) continue;
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d > w.range + PR) continue;
      if (d > PR * 1.5 && Math.abs(angDiff(Math.atan2(dy, dx), p.a)) > w.arc / 2) continue;
      if (blocked(p.x, p.y, q.x, q.y)) continue;
      const dealt = damage(q, w.dmg, p, wkey, { crit: w.crit, lifesteal: w.lifesteal, shieldBreak: w.shieldBreak });
      if (dealt) {
        applyEffectsFromWeapon(q, p, wkey, w, p.x, p.y);
        events.push(["hit", r1(q.x), r1(q.y), 0]);
        if (w.explode) explode(q.x, q.y, p, wkey, w);
      }
    }
    if (w.fullHpWave && p.hp >= MAX_HP * 0.85) {
      bullets.push({
        id: nextBulletId++, o: p.id,
        x: p.x + Math.cos(p.a) * (PR + 6), y: p.y + Math.sin(p.a) * (PR + 6),
        vx: Math.cos(p.a) * (w.pspeed || 900), vy: Math.sin(p.a) * (w.pspeed || 900),
        a: p.a, die: now + 0.65, w: wkey, dmg: w.waveDmg || 24, r: 9,
        pierceLeft: 2, bounceLeft: 0, hitIds: new Set(), isSub: true, spawnedAt: now,
      });
    }
    return;
  }

  const count = w.count || 1;
  for (let i = 0; i < count; i++) {
    const spread = count > 1
      ? (i / (count - 1) - 0.5) * (w.spread || 0.2) + (Math.random() - 0.5) * 0.04
      : (Math.random() - 0.5) * (w.spread || 0);
    const ang = p.a + spread;
    const speed = (w.pspeed || 950) * (count > 1 ? 0.92 + Math.random() * 0.16 : 1);
    bullets.push({
      id: nextBulletId++, o: p.id,
      x: p.x + Math.cos(ang) * (PR + 4), y: p.y + Math.sin(ang) * (PR + 4),
      vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, a: ang,
      die: now + (w.life || 0.8), life: w.life || 0.8, spawnedAt: now,
      w: wkey, dmg: w.dmg, r: w.radius || 5,
      pierceLeft: w.pierce || 0, bounceLeft: w.bounce || 0, hitIds: new Set(), isSub: false,
    });
  }
  events.push(["shot", p.id, wIdxOf(wkey)]);
}

// ---------------------------------------------------------------------------
// Bots
// ---------------------------------------------------------------------------
function balanceBots() {
  const humans = [...players.values()].filter((p) => !p.bot).length;
  const bots = [...players.values()].filter((p) => p.bot);
  const want = conns.size > 0 ? Math.max(0, MIN_FIGHTERS - humans) : 0;
  if (bots.length < want) {
    const used = new Set(bots.map((b) => b.name));
    const name = BOT_NAMES.find((n) => !used.has(`بوت ${n}`)) || "مجهول";
    createPlayer({
      name: `بوت ${name}`,
      weapon: BOT_WEAPON_POOL[(Math.random() * BOT_WEAPON_POOL.length) | 0],
      skill: SKILL_ORDER[(Math.random() * SKILL_ORDER.length) | 0],
      skinIdx: (Math.random() * SKIN_COUNT) | 0,
      bot: true,
    });
  } else if (bots.length > want) {
    const victim = bots.find((b) => !b.alive) || bots[bots.length - 1];
    removePlayer(victim);
  }
}

function botThink(p) {
  if (!p.alive) return;
  const w = WEAPONS[p.weapon];
  let target = null, best = Infinity;
  for (const q of players.values()) {
    if (q === p || !q.alive || now < q.shieldUntil || now < q.invisUntil) continue;
    const d = Math.hypot(q.x - p.x, q.y - p.y);
    if (d < best) { best = d; target = q; }
  }
  const moved = Math.hypot(p.x - p.lastX, p.y - p.lastY);
  const stuck = moved < 1.5;
  p.lastX = p.x; p.lastY = p.y;

  if (!target || best > 980) {
    if (now > p.wanderUntil || stuck) {
      p.wanderA = Math.atan2(H / 2 - p.y, W / 2 - p.x) + (Math.random() - 0.5) * 2.6;
      p.wanderUntil = now + 1.2 + Math.random() * 1.8;
    }
    p.input.mx = Math.cos(p.wanderA); p.input.my = Math.sin(p.wanderA);
    p.input.a = p.wanderA; p.input.f = false;
    return;
  }

  const ang = Math.atan2(target.y - p.y, target.x - p.x);
  if (Math.random() < 0.05) p.aimErr = (Math.random() - 0.5) * 0.35;
  p.input.a = p.input.a + angDiff(ang + p.aimErr, p.input.a) * 0.22;
  const range = w.type === "melee" ? w.range + PR : w.type === "beam" ? (w.range || 900) * 0.9 : (w.pspeed || 900) * (w.life || 0.8) * 0.85;
  const pref = w.type === "melee" ? 34 : (w.count || 1) >= 5 ? 175 : 380;
  let mv = ang;
  if (best < pref * 0.6 && w.type !== "melee") mv = ang + Math.PI;
  else if (best < pref * 1.15) mv = ang + (Math.PI / 2) * p.strafe;
  if (stuck && now > p.wanderUntil) { p.strafe *= -1; p.wanderUntil = now + 0.6; }
  if (Math.random() < 0.012) p.strafe *= -1;
  p.input.mx = Math.cos(mv); p.input.my = Math.sin(mv);
  const los = !blocked(p.x, p.y, target.x, target.y);
  p.input.f = los && best < range && Math.abs(angDiff(ang, p.input.a)) < 0.5;
  if ((p.hp < 35 || (w.type === "melee" && best < 260 && best > 120)) && Math.random() < 0.03) p.input.d = true;
  if (best < 260 && Math.random() < 0.015) p.input.k = true;
}

// ---------------------------------------------------------------------------
// Simulation
// ---------------------------------------------------------------------------
function step() {
  now += DT;
  tickCount++;
  if (tickCount % 15 === 0) balanceBots();
  for (const p of players.values()) if (p.bot) botThink(p);

  for (const p of players.values()) {
    if (!p.alive) { if (now >= p.respawnAt) spawn(p); continue; }
    if (now >= p.dotTick) {
      p.dotTick = now + 0.5;
      if (now < p.burnUntil) damage(p, p.burnDps * 0.5, players.get(p.burnBy), p.burnW);
      if (p.alive && now < p.poisonUntil) damage(p, p.poisonDps * 0.5, players.get(p.poisonBy), p.poisonW);
    }
    if (!p.alive) continue;
    if (now >= p.slowUntil) p.slowFactor = 1;
    const stunned = now < p.stunUntil;
    const w = WEAPONS[p.weapon];
    let mx = stunned ? 0 : clamp(num(p.input.mx), -1, 1);
    let my = stunned ? 0 : clamp(num(p.input.my), -1, 1);
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }

    if (!stunned && p.input.k) useSkill(p);
    p.input.k = false;

    if (!stunned && p.input.d && now >= p.dashCdUntil) {
      const ml = Math.hypot(mx, my);
      p.dashDir = ml > 0.1 ? [mx / ml, my / ml] : [Math.cos(p.a), Math.sin(p.a)];
      p.dashUntil = now + DASH_TIME;
      p.dashCdUntil = now + (w.ultimate ? DASH_CD * 0.65 : DASH_CD);
      events.push(["dash", p.id]);
    }
    p.input.d = false;

    const wasJumping = now < p.jumpUntil;
    const boost = now < p.speedBoostUntil ? 1.65 : 1;
    const spd = (w.speed || 260) * boost * (now < p.slowUntil ? p.slowFactor : 1);
    p.moveSpeed = stunned ? 0 : spd * MOVEMENT_SCALE;
    if (wasJumping) {
      movementSpace.move(p, p.jumpDir[0] * 780 * DT, p.jumpDir[1] * 780 * DT, PR);
      p.vx = 0; p.vy = 0;
      if (now + DT >= p.jumpUntil) {
        collide(p);
        events.push(["boom", r1(p.x), r1(p.y), 90]);
        for (const q of players.values()) {
          if (q === p || !q.alive) continue;
          if (Math.hypot(q.x - p.x, q.y - p.y) < 90 + PR) {
            damage(q, 20, p, p.weapon);
            q.stunUntil = Math.max(q.stunUntil, now + 0.35);
          }
        }
      }
    } else if (now < p.dashUntil) {
      movementSpace.move(p, p.dashDir[0] * DASH_SPEED * DT, p.dashDir[1] * DASH_SPEED * DT, PR);
      p.vx = 0; p.vy = 0;
    } else {
      if (p.bot && !stunned) [mx, my] = avoidObstacle(movementSpace, navigation, p, mx, my, PR, now);
      stepMovement(movementSpace, p, mx, my, spd * MOVEMENT_SCALE, DT, PR);
    }
    p.a = num(p.input.a, p.a);
    if (!stunned && !wasJumping && p.input.f && now >= p.cdUntil) fire(p);
  }

  // Projectiles
  const alive = [];
  for (const b of bullets) {
    const owner = players.get(b.o);
    const w = WEAPONS[b.w] || {};
    if (w.homing && !b.isSub) {
      let target = null, best = 380;
      for (const q of players.values()) {
        if (!q.alive || q.id === b.o || b.hitIds.has(q.id) || now < q.invisUntil) continue;
        const d = Math.hypot(q.x - b.x, q.y - b.y);
        if (d < best) { best = d; target = q; }
      }
      if (target) {
        const sp = Math.hypot(b.vx, b.vy);
        b.a += angDiff(Math.atan2(target.y - b.y, target.x - b.x), b.a) * w.homing;
        b.vx = Math.cos(b.a) * sp; b.vy = Math.sin(b.a) * sp;
      }
    }
    if (w.boomerang && owner && owner.alive && now - b.spawnedAt > (b.life || 0.8) * 0.48) {
      const sp = Math.hypot(b.vx, b.vy);
      b.a += angDiff(Math.atan2(owner.y - b.y, owner.x - b.x), b.a) * 0.25;
      b.vx = Math.cos(b.a) * sp; b.vy = Math.sin(b.a) * sp;
      if (Math.hypot(owner.x - b.x, owner.y - b.y) < PR + 14) continue;
    }

    const dist = Math.hypot(b.vx, b.vy) * DT;
    const steps = Math.max(1, Math.ceil(dist / 12));
    let dead = false;
    for (let s = 0; s < steps && !dead; s++) {
      const nx = b.x + (b.vx * DT) / steps, ny = b.y + (b.vy * DT) / steps;
      for (const q of players.values()) {
        if (q.id === b.o || !q.alive || b.hitIds.has(q.id)) continue;
        const dx = q.x - nx, dy = q.y - ny;
        if (dx * dx + dy * dy < (PR + b.r) ** 2) {
          b.hitIds.add(q.id);
          const dealt = damage(q, b.dmg, owner, b.w, { crit: w.crit, lifesteal: w.lifesteal, shieldBreak: w.shieldBreak });
          if (dealt) {
            applyEffectsFromWeapon(q, owner, b.w, w, b.x, b.y);
            events.push(["hit", r1(nx), r1(ny), 1]);
            if (w.chain && !b.isSub) triggerChain(nx, ny, q, owner, b.w, w);
          }
          if (w.explode && !b.isSub) explode(nx, ny, owner, b.w, w);
          if (w.split && !b.isSub) spawnSplitBullets({ ...b, x: nx, y: ny }, w);
          if (b.pierceLeft > 0) b.pierceLeft--;
          else { dead = true; break; }
        }
      }
      if (dead) break;
      const hitWall = nx < 0 || ny < 0 || nx > W || ny > H || pointInWall(nx, ny, b.r * 0.5);
      if (hitWall) {
        if (b.bounceLeft > 0) {
          b.bounceLeft--;
          const hitX = nx < 0 || nx > W || pointInWall(nx, b.y, b.r * 0.5);
          const hitY = ny < 0 || ny > H || pointInWall(b.x, ny, b.r * 0.5);
          if (hitX) b.vx = -b.vx;
          if (hitY) b.vy = -b.vy;
          if (!hitX && !hitY) { b.vx = -b.vx; b.vy = -b.vy; }
          b.a = Math.atan2(b.vy, b.vx);
          events.push(["spark", r1(b.x), r1(b.y)]);
          break;
        }
        if (w.explode && !b.isSub) explode(b.x, b.y, owner, b.w, w);
        else events.push(["spark", r1(b.x), r1(b.y)]);
        if (w.split && !b.isSub) spawnSplitBullets(b, w);
        dead = true; break;
      }
      b.x = nx; b.y = ny;
    }
    if (!dead && now >= b.die) {
      if (w.explode && !b.isSub) explode(b.x, b.y, owner, b.w, w);
      if (w.split && !b.isSub) spawnSplitBullets(b, w);
      dead = true;
    }
    if (!dead) alive.push(b);
  }
  bullets = alive;

  for (let i = 0; i < pickups.length; i++) {
    const k = pickups[i];
    if (!k.active) { if (now >= k.respawnAt) k.active = true; continue; }
    for (const p of players.values()) {
      if (!p.alive || p.hp >= MAX_HP) continue;
      if (Math.hypot(p.x - k.x, p.y - k.y) < PR + 20) {
        p.hp = Math.min(MAX_HP, p.hp + PICKUP_HEAL);
        k.active = false; k.respawnAt = now + PICKUP_RESPAWN;
        events.push(["heal", p.id, i]);
        break;
      }
    }
  }
  broadcast();
}

function broadcast() {
  const ps = [];
  for (const p of players.values()) {
    let flags = 0;
    if (p.alive) flags |= 1;
    if (now < p.dashUntil || now < p.jumpUntil) flags |= 2;
    if (now < p.shieldUntil) flags |= 4;
    if (now - p.hitAt < 0.12) flags |= 8;
    if (now < p.burnUntil) flags |= 16;
    if (now < p.slowUntil) flags |= 32;
    if (now < p.stunUntil) flags |= 64;
    if (now < p.poisonUntil) flags |= 128;
    if (now < p.invisUntil) flags |= 256;
    if (now < p.rageUntil) flags |= 512;
    if (now < p.speedBoostUntil) flags |= 1024;
    if (now < p.jumpUntil) flags |= 2048;
    ps.push([p.id, r1(p.x), r1(p.y), r2(p.a), Math.max(0, Math.ceil(p.hp)), wIdxOf(p.weapon), flags]);
  }
  const bs = bullets.map((b) => [b.id, r1(b.x), r1(b.y), wIdxOf(b.w), r2(b.a)]);
  const movementRates = Object.fromEntries(
    [...players.values()].filter(p => !p.bot && p.alive).map(p => [p.id, Math.round(p.moveSpeed || 0)])
  );
  const msg = JSON.stringify({ t: "s", tm: r2(now * 1000) / 1000, p: ps, b: bs, k: pickups.map((k) => (k.active ? 1 : 0)), v: movementRates, e: events });
  events = [];

  let roster = null;
  if (rosterDirty || tickCount % 30 === 0) {
    rosterDirty = false;
    roster = JSON.stringify({
      t: "r",
      n: [...players.values()].filter((p) => !p.bot).length,
      v: conns.size,
      p: [...players.values()].map((p) => [p.id, p.name, p.color, p.bot ? 1 : 0, p.kills, p.deaths, p.skinIdx, skIdxOf(p.skill)]),
    });
  }

  for (const c of conns) {
    if (c.ws.readyState !== 1) continue;
    if (!c.helloSent) { c.helloSent = true; send(c, JSON.stringify(hello())); if (!roster) rosterDirty = true; }
    if (roster) send(c, roster);
    send(c, msg);
    c.msgs = 0;
  }
}

function hello() {
  return {
    t: "hello", w: W, h: H, pr: PR, mapId: activeMapId,
    walls: WALLS, pickups: PICKUP_SPOTS,
    weapons: WEAPON_ORDER, skills: SKILL_ORDER, maps: MAP_ORDER,
    respawn: RESPAWN, dashCd: DASH_CD, maxHp: MAX_HP, tick: TICK,
  };
}

function send(c, data) { try { c.ws.send(data); } catch {} }
function ensureLoop() { if (!loop && conns.size > 0) loop = setInterval(step, 1000 / TICK); }
function maybeStopLoop() {
  if (loop && conns.size === 0) {
    clearInterval(loop); loop = null;
    for (const p of [...players.values()]) if (p.bot) removePlayer(p);
    bullets = [];
  }
}

function cleanName(name) {
  const s = String(name ?? "").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 16);
  return s || "محارب مجهول";
}

function handleMessage(c, raw) {
  c.msgs++;
  if (c.msgs > 90) { try { c.ws.close(1008, "rate limit"); } catch {} return; }
  if (typeof raw !== "string" || raw.length > 512) return;
  let m;
  try { m = JSON.parse(raw); } catch { return; }
  if (!m || typeof m !== "object") return;

  switch (m.t) {
    case "join": {
      if (c.player) return;
      const humans = [...players.values()].filter((p) => !p.bot).length;
      if (humans >= MAX_HUMANS) { send(c, JSON.stringify({ t: "full" })); return; }
      if (m.map && MAPS[m.map]) setMap(m.map);
      c.player = createPlayer({
        name: cleanName(m.name),
        weapon: WEAPONS[m.w] ? m.w : DEFAULT_WEAPON,
        skill: SKILLS[m.sk] ? m.sk : DEFAULT_SKILL,
        skinIdx: m.skin,
        color: m.col,
      });
      send(c, JSON.stringify({ t: "you", id: c.player.id }));
      balanceBots();
      break;
    }
    case "pick": if (c.player && WEAPONS[m.w]) c.player.nextWeapon = m.w; break;
    case "skill": if (c.player && SKILLS[m.sk]) { c.player.nextSkill = m.sk; c.player.skill = m.sk; rosterDirty = true; } break;
    case "skin":
      if (c.player) {
        c.player.skinIdx = clamp(Math.floor(num(m.skin, 0)), 0, SKIN_COUNT - 1);
        if (typeof m.col === "string" && /^#[0-9a-fA-F]{6}$/.test(m.col)) c.player.color = m.col;
        rosterDirty = true;
      }
      break;
    case "map": if (m.id && MAPS[m.id]) setMap(m.id); break;
    case "in": {
      const p = c.player;
      if (!p) return;
      p.input.mx = clamp(num(m.mx), -1, 1);
      p.input.my = clamp(num(m.my), -1, 1);
      p.input.a = num(m.a, p.input.a);
      p.input.f = !!m.f;
      if (m.d) p.input.d = true;
      if (m.k) p.input.k = true;
      break;
    }
    case "ping": send(c, JSON.stringify({ t: "pong", c: num(m.c) })); break;
    case "leave": if (c.player) { removePlayer(c.player); c.player = null; } break;
  }
}

function attach(ws) {
  const c = { ws, player: null, msgs: 0, helloSent: false };
  conns.add(c);
  ensureLoop();
  ws.onmessage = (e) => handleMessage(c, typeof e.data === "string" ? e.data : String(e.data));
  const drop = () => {
    if (!conns.has(c)) return;
    conns.delete(c);
    if (c.player) removePlayer(c.player);
    c.player = null;
    maybeStopLoop();
  };
  ws.onclose = drop;
  ws.onerror = drop;
}

onShutdown(async ({ drained }) => {
  for (const s of getWebSockets()) { try { s.close(1012, "Server restarting"); } catch {} }
  if (loop) clearInterval(loop);
  loop = null;
  await drained;
});

export default async (req) => {
  if ((req.headers.get("upgrade") || "").toLowerCase() !== "websocket") {
    return new Response("نِزال: اتصل عبر WebSocket", { status: 426, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const { socket, response } = upgradeWebSocket(req, { idleTimeout: 30 });
  attach(socket);
  return response;
};
