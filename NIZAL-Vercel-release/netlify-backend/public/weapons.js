// نِزال — 120 iconic game-inspired weapons catalog & procedural SVG/shape metadata.
// Weapon keys and ORDER match netlify/server/index.mjs exactly.

export const ORDER = ["master_blade", "pure_nail", "blades_of_chaos", "leviathan_axe", "energy_sword", "diamond_sword", "netherite_axe", "crucible_blade", "yamato_katana", "rivers_of_blood", "buster_sword", "gravity_hammer", "saw_cleaver", "dragon_blade", "karambit_gold", "scythe_reaper", "bow_of_light", "huntsman_bow", "storm_bow", "bocek_bow", "phantom_crossbow", "explosive_bow", "frost_bow", "venom_crossbow", "ballista_bolt", "starlight_bow", "multishot_bow", "wither_bow", "ak47", "m4a1_silenced", "desert_eagle", "vandal_rifle", "r301_carbine", "wingman", "p90_rush", "scar_gold", "needler", "smart_pistol", "megashark", "thorn_revolver", "tracer_pistols", "golden_gun", "super_shotgun", "pump_shotgun", "peacekeeper", "spas12", "eva8_auto", "flak_cannon", "dragons_breath", "hellfire_shotgun", "blunderbuss", "frost_scatter", "shock_shotgun", "doom_quad", "awp_sniper", "operator_val", "kraber_50", "widow_kiss", "railgun_q3", "gauss_rifle", "spartan_laser", "kar98k", "intervention", "ice_breaker", "sniper_pulse", "wabbajack", "fireball_staff", "frost_staff", "last_prism", "star_wrath", "gaster_blaster", "chain_lightning", "necromancer_orb", "elder_wand", "moonlight_wave", "meteor_tome", "poison_mist", "arcane_missiles", "solar_flare", "rpg7", "gjallarhorn", "tnt_cannon", "fat_man", "tf2_grenade", "minigun_sasha", "flamethrower", "plasma_cannon", "mortar_shell", "cluster_bomb", "saw_launcher", "cryo_cannon", "bfg_9000", "pulse_rifle", "plasma_pistol", "ion_beam", "tesla_cannon", "laser_rifle", "arc_reactor", "photon_lance", "void_cannon", "plasma_repeater", "sonic_wave", "quantum_pistol", "meowmere", "gravity_gun", "portal_gun", "trident_poseidon", "kunai_genji", "shuriken_storm", "scorpion_spear", "chakram_blade", "peashooter", "card_dealer", "whip_vampire", "boomerang_link", "gunblade", "crowbar_gordon", "chainsaw_doom", "mjolnir", "zenith_omega"];

export const CATEGORIES = [
  { id: "all", label: "الكل (120)" },
  { id: "ultimate", label: "الخارق Ω" },
  { id: "melee", label: "السيوف والقريب" },
  { id: "bow", label: "الأقواس والنشّاب" },
  { id: "smg", label: "المسدسات والرشاشات" },
  { id: "shotgun", label: "المِشظات" },
  { id: "sniper", label: "القناصات" },
  { id: "magic", label: "السحر والعصي" },
  { id: "heavy", label: "الثقيل والمتفجر" },
  { id: "energy", label: "الطاقة والمستقبل" },
  { id: "special", label: "خاصة وفريدة" },
];

export const RARITY_META = {
  common: { label: "عادي", color: "#b9a582" },
  rare: { label: "نادر", color: "#38bdf8" },
  epic: { label: "ملحمي", color: "#c084fc" },
  legendary: { label: "أسطوري", color: "#facc15" },
  mythic: { label: "خارق Ω", color: "#ffd700" },
};

export const WEAPONS = {
  "master_blade": {
    "name": "السيف الملكي",
    "game": "Zelda",
    "cat": "melee",
    "rarity": "rare",
    "shape": "sword",
    "color": "#4f8cff",
    "accent": "#ffd23f",
    "ability": "شعاع الطاقة",
    "desc": "يطلق قذيفة ضوئية مع كل ضربة عند صحة كاملة.",
    "stats": [
      4,
      4,
      2
    ]
  },
  "pure_nail": {
    "name": "المسمار النقي",
    "game": "Hollow Knight",
    "cat": "melee",
    "rarity": "common",
    "shape": "rapier",
    "color": "#d8e6f3",
    "accent": "#7ec8e3",
    "ability": "اندفاع سريع",
    "desc": "طعنة رشيقة للغاية تدفعك للأمام في لحظة الهجوم.",
    "stats": [
      3,
      5,
      2
    ]
  },
  "blades_of_chaos": {
    "name": "نصلا الفوضى",
    "game": "God of War",
    "cat": "melee",
    "rarity": "epic",
    "shape": "dual_blade",
    "color": "#ff5a1f",
    "accent": "#ffd04d",
    "ability": "حرق + سحب",
    "desc": "سلسلة نارية بعيدة تحرق الخصوم وتسحبهم نحوك.",
    "stats": [
      4,
      4,
      3
    ]
  },
  "leviathan_axe": {
    "name": "فأس ليفياثان",
    "game": "God of War",
    "cat": "melee",
    "rarity": "epic",
    "shape": "axe",
    "color": "#68c7ff",
    "accent": "#e8f7ff",
    "ability": "ارتداد جليدي",
    "desc": "فأس جليدية تُرمى وتُبطئ الهدف ثم ترتد إلى يدك.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "energy_sword": {
    "name": "سيف الطاقة",
    "game": "Halo",
    "cat": "melee",
    "rarity": "epic",
    "shape": "energy_sword",
    "color": "#00f0ff",
    "accent": "#e0ffff",
    "ability": "وثبة قاتلة",
    "desc": "نصل بلازما يقفز بك نحو الهدف ويُحطم الدرع.",
    "stats": [
      5,
      3,
      2
    ]
  },
  "diamond_sword": {
    "name": "سيف الألماس",
    "game": "Minecraft",
    "cat": "melee",
    "rarity": "common",
    "shape": "pixel_sword",
    "color": "#44e5d8",
    "accent": "#8b5a2b",
    "ability": "دفع قوي",
    "desc": "ضربة كلاسيكية تقذف الخصوم بعيداً عنك.",
    "stats": [
      3,
      4,
      1
    ]
  },
  "netherite_axe": {
    "name": "فأس النذرايت",
    "game": "Minecraft",
    "cat": "melee",
    "rarity": "rare",
    "shape": "heavy_axe",
    "color": "#5a525c",
    "accent": "#a083b5",
    "ability": "كاسر الدروع",
    "desc": "بطيئة لكنها تخترق درع الإحياء وتلحق ضرراً ثقيلاً.",
    "stats": [
      5,
      2,
      2
    ]
  },
  "crucible_blade": {
    "name": "نصل الجحيم",
    "game": "Doom",
    "cat": "melee",
    "rarity": "legendary",
    "shape": "greatsword",
    "color": "#ff2a2a",
    "accent": "#ffb703",
    "ability": "انفجار ناري",
    "desc": "نصل شياطين يُفجّر موجة لهب حول كل إصابة.",
    "stats": [
      5,
      3,
      2
    ]
  },
  "yamato_katana": {
    "name": "كاتانا ياماتو",
    "game": "Devil May Cry",
    "cat": "melee",
    "rarity": "legendary",
    "shape": "katana",
    "color": "#a6d8ff",
    "accent": "#253b6e",
    "ability": "قطع فضائي",
    "desc": "ضربة برق قاطعة بسرعة خاطفة وحسم حرج.",
    "stats": [
      5,
      5,
      2
    ]
  },
  "rivers_of_blood": {
    "name": "أنهار الدم",
    "game": "Elden Ring",
    "cat": "melee",
    "rarity": "epic",
    "shape": "crimson_katana",
    "color": "#d90429",
    "accent": "#5c0011",
    "ability": "نزيف + سرقة حياة",
    "desc": "يُحدث نزيفاً مستمراً ويستعيد جزءاً من صحتك.",
    "stats": [
      4,
      4,
      2
    ]
  },
  "buster_sword": {
    "name": "السيف العملاق",
    "game": "Final Fantasy VII",
    "cat": "melee",
    "rarity": "rare",
    "shape": "buster",
    "color": "#8c92a4",
    "accent": "#3b82f6",
    "ability": "قوس واسع",
    "desc": "نصل ضخم يكتسح نصف الساحة بضربة واحدة.",
    "stats": [
      5,
      1,
      2
    ]
  },
  "gravity_hammer": {
    "name": "مطرقة الجاذبية",
    "game": "Halo",
    "cat": "melee",
    "rarity": "epic",
    "shape": "hammer",
    "color": "#7c3aed",
    "accent": "#c4b5fd",
    "ability": "صدمة ارتدادية",
    "desc": "تدفع كل من حولك بشدة وتُصيبهم بدوار قصير.",
    "stats": [
      5,
      2,
      2
    ]
  },
  "saw_cleaver": {
    "name": "ساطور المنشار",
    "game": "Bloodborne",
    "cat": "melee",
    "rarity": "rare",
    "shape": "cleaver",
    "color": "#9ca3af",
    "accent": "#b91c1c",
    "ability": "ضربة مضاعفة",
    "desc": "تمزيق شرس يشفيك قليلاً مع كل إصابة قريبة.",
    "stats": [
      4,
      4,
      1
    ]
  },
  "dragon_blade": {
    "name": "نصل التنين",
    "game": "Overwatch",
    "cat": "melee",
    "rarity": "epic",
    "shape": "neon_katana",
    "color": "#22c55e",
    "accent": "#dcfce7",
    "ability": "اندفاع النينجا",
    "desc": "كل ضربة تمنحك وثبة خضراء تخترق المسافة.",
    "stats": [
      4,
      5,
      2
    ]
  },
  "karambit_gold": {
    "name": "كارامبيت ذهبي",
    "game": "CS:GO",
    "cat": "melee",
    "rarity": "common",
    "shape": "karambit",
    "color": "#f59e0b",
    "accent": "#fef3c7",
    "ability": "خفة وسرعة",
    "desc": "أسرع حركة قتالية مع طعنات متتالية حادة.",
    "stats": [
      2,
      5,
      1
    ]
  },
  "scythe_reaper": {
    "name": "منجل الحاصد",
    "game": "Darksiders",
    "cat": "melee",
    "rarity": "epic",
    "shape": "scythe",
    "color": "#6b21a8",
    "accent": "#f472b6",
    "ability": "حصاد الأرواح",
    "desc": "مدى واسع جداً يلتف حولك ويمتص صحة الخصوم.",
    "stats": [
      4,
      3,
      3
    ]
  },
  "bow_of_light": {
    "name": "قوس النور",
    "game": "Zelda",
    "cat": "bow",
    "rarity": "legendary",
    "shape": "bow",
    "color": "#fde047",
    "accent": "#ffffff",
    "ability": "اختراق كامل",
    "desc": "سهم ضوئي خارق يخترق حتى 3 خصوم بسرعة عالية.",
    "stats": [
      5,
      2,
      5
    ]
  },
  "huntsman_bow": {
    "name": "قوس الصيّاد",
    "game": "Team Fortress 2",
    "cat": "bow",
    "rarity": "common",
    "shape": "wood_bow",
    "color": "#a16207",
    "accent": "#f3e3c3",
    "ability": "دقة كلاسيكية",
    "desc": "سهم متوازن سريع وقوي من مسافة طويلة.",
    "stats": [
      4,
      3,
      5
    ]
  },
  "storm_bow": {
    "name": "قوس العاصفة",
    "game": "Overwatch",
    "cat": "bow",
    "rarity": "rare",
    "shape": "tech_bow",
    "color": "#38bdf8",
    "accent": "#0284c7",
    "ability": "ارتداد الجدران",
    "desc": "يرتد السهم عن الجدران مرتين لمباغتة الخصوم.",
    "stats": [
      4,
      3,
      5
    ]
  },
  "bocek_bow": {
    "name": "قوس بوسيك",
    "game": "Apex Legends",
    "cat": "bow",
    "rarity": "rare",
    "shape": "compound_bow",
    "color": "#14b8a6",
    "accent": "#ccfbf1",
    "ability": "ثلاثي قريب",
    "desc": "يطلق ثلاثة أسهم متتابعة بدقة عالية.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "phantom_crossbow": {
    "name": "نشّاب الشبح",
    "game": "Valorant",
    "cat": "bow",
    "rarity": "common",
    "shape": "crossbow",
    "color": "#94a3b8",
    "accent": "#e2e8f0",
    "ability": "ثقب حاد",
    "desc": "سهم نشاب صلب يخترق هدفاً واحداً بسهولة.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "explosive_bow": {
    "name": "قوس الديناميت",
    "game": "Minecraft Dungeons",
    "cat": "bow",
    "rarity": "epic",
    "shape": "fire_bow",
    "color": "#f97316",
    "accent": "#fde68a",
    "ability": "تفجير السهم",
    "desc": "ينفجر السهم عند الاصطدام مُلحقاً ضرراً جماعياً.",
    "stats": [
      5,
      2,
      4
    ]
  },
  "frost_bow": {
    "name": "قوس الصقيع",
    "game": "Skyrim",
    "cat": "bow",
    "rarity": "rare",
    "shape": "ice_bow",
    "color": "#7dd3fc",
    "accent": "#ffffff",
    "ability": "تجميد الحركة",
    "desc": "يجمد الخصم مؤقتاً ويُبطئ سرعته كثيراً.",
    "stats": [
      4,
      2,
      5
    ]
  },
  "venom_crossbow": {
    "name": "نشّاب السموم",
    "game": "Diablo",
    "cat": "bow",
    "rarity": "rare",
    "shape": "poison_crossbow",
    "color": "#65a30d",
    "accent": "#d9f99d",
    "ability": "سم مستمر",
    "desc": "يسمم الخصم ويستنزف صحته لثوانٍ.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "ballista_bolt": {
    "name": "باليستا الحصار",
    "game": "Witcher 3",
    "cat": "bow",
    "rarity": "epic",
    "shape": "heavy_crossbow",
    "color": "#78350f",
    "accent": "#f59e0b",
    "ability": "رمح دافع",
    "desc": "مقذوف ثقيل يخترق الخصم ويُرجعه بقوة.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "starlight_bow": {
    "name": "قوس النجوم",
    "game": "Terraria",
    "cat": "bow",
    "rarity": "epic",
    "shape": "star_bow",
    "color": "#e879f9",
    "accent": "#fde047",
    "ability": "انقسام نجمي",
    "desc": "ينقسم السهم إلى 3 شظايا عند نهاية مساره.",
    "stats": [
      4,
      3,
      5
    ]
  },
  "multishot_bow": {
    "name": "قوس المطر",
    "game": "Fortnite",
    "cat": "bow",
    "rarity": "rare",
    "shape": "compound_bow",
    "color": "#eab308",
    "accent": "#fef08a",
    "ability": "مروحة خمسية",
    "desc": "خمسة أسهم سريعة تغطي زاوية واسعة أمامك.",
    "stats": [
      3,
      3,
      4
    ]
  },
  "wither_bow": {
    "name": "قوس الذبول",
    "game": "Minecraft",
    "cat": "bow",
    "rarity": "epic",
    "shape": "dark_bow",
    "color": "#4b5563",
    "accent": "#a855f7",
    "ability": "امتصاص + سم",
    "desc": "سهم مظلم يسمم الخصم ويُعالج الرامي قليلاً.",
    "stats": [
      4,
      2,
      5
    ]
  },
  "ak47": {
    "name": "كلاشينكوف AK-47",
    "game": "CS:GO",
    "cat": "smg",
    "rarity": "common",
    "shape": "rifle",
    "color": "#b45309",
    "accent": "#374151",
    "ability": "ضربة حاسمة",
    "desc": "رشاش موثوق بضرر مرتفع وفرصة إصابة حرجة.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "m4a1_silenced": {
    "name": "M4A1 كاتم",
    "game": "Counter-Strike",
    "cat": "smg",
    "rarity": "common",
    "shape": "silenced_rifle",
    "color": "#475569",
    "accent": "#94a3b8",
    "ability": "دقة ليزرية",
    "desc": "انتشار ضيق جداً وثبات عالٍ أثناء القتال.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "desert_eagle": {
    "name": "نسر الصحراء",
    "game": "CS:GO",
    "cat": "smg",
    "rarity": "rare",
    "shape": "pistol",
    "color": "#cbd5e1",
    "accent": "#1f2937",
    "ability": "طلقة ثقيلة",
    "desc": "مسدس جبار يسقط الخصم بثلاث طلقات فقط.",
    "stats": [
      4,
      2,
      4
    ]
  },
  "vandal_rifle": {
    "name": "فاندال",
    "game": "Valorant",
    "cat": "smg",
    "rarity": "rare",
    "shape": "tactical_rifle",
    "color": "#dc2626",
    "accent": "#111827",
    "ability": "اختراق رأس",
    "desc": "ضرر ثابت عالٍ من أي مسافة مع فرصة حاسمة.",
    "stats": [
      4,
      4,
      5
    ]
  },
  "r301_carbine": {
    "name": "R-301",
    "game": "Apex Legends",
    "cat": "smg",
    "rarity": "common",
    "shape": "carbine",
    "color": "#f97316",
    "accent": "#f8fafc",
    "ability": "رشّ سريع متوازن",
    "desc": "إطلاق سريع وسهل التحكم للمواجهات المتوسطة.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "wingman": {
    "name": "وينجمان",
    "game": "Apex Legends",
    "cat": "smg",
    "rarity": "rare",
    "shape": "revolver",
    "color": "#eab308",
    "accent": "#334155",
    "ability": "مسدس سريع",
    "desc": "رصاص ثقيل وخفة حركة ممتازة عند المراوغة.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "p90_rush": {
    "name": "P90",
    "game": "CS:GO",
    "cat": "smg",
    "rarity": "common",
    "shape": "smg",
    "color": "#64748b",
    "accent": "#38bdf8",
    "ability": "وابل متواصل",
    "desc": "أعلى معدل إطلاق بين الرشاشات مع خفة حركة.",
    "stats": [
      1,
      5,
      3
    ]
  },
  "scar_gold": {
    "name": "سكار الذهبي",
    "game": "Fortnite",
    "cat": "smg",
    "rarity": "rare",
    "shape": "gold_rifle",
    "color": "#facc15",
    "accent": "#78350f",
    "ability": "توازن أسطوري",
    "desc": "رشاش ذهبي قوي في كل المسافات.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "needler": {
    "name": "النيدلر",
    "game": "Halo",
    "cat": "smg",
    "rarity": "epic",
    "shape": "needler",
    "color": "#ec4899",
    "accent": "#f9a8d4",
    "ability": "إبر موجّهة",
    "desc": "إبر وردية تتبع الخصوم تلقائياً عند الاقتراب.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "smart_pistol": {
    "name": "المسدس الذكي",
    "game": "Titanfall 2",
    "cat": "smg",
    "rarity": "epic",
    "shape": "smart_pistol",
    "color": "#22d3ee",
    "accent": "#0e7490",
    "ability": "قفل تلقائي",
    "desc": "يطلق طلقتين موجهتين تلاحقان أقرب هدف.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "megashark": {
    "name": "ميجا شارك",
    "game": "Terraria",
    "cat": "smg",
    "rarity": "epic",
    "shape": "shark_gun",
    "color": "#3b82f6",
    "accent": "#dbeafe",
    "ability": "عضّة متسارعة",
    "desc": "رشاش سمكة القرش يطلق سيلاً لا ينقطع.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "thorn_revolver": {
    "name": "ثورن",
    "game": "Destiny",
    "cat": "smg",
    "rarity": "epic",
    "shape": "dark_revolver",
    "color": "#4ade80",
    "accent": "#14532d",
    "ability": "طلقة سامة",
    "desc": "رصاصة مظلمة تسمم الهدف وتمنع راحته.",
    "stats": [
      3,
      3,
      4
    ]
  },
  "tracer_pistols": {
    "name": "مسدسا تريسر",
    "game": "Overwatch",
    "cat": "smg",
    "rarity": "rare",
    "shape": "dual_pistol",
    "color": "#fb923c",
    "accent": "#38bdf8",
    "ability": "ثنائي خاطف",
    "desc": "طلقتان في آنٍ واحد مع أسرع حركة للرامي.",
    "stats": [
      2,
      5,
      3
    ]
  },
  "golden_gun": {
    "name": "المسدس الذهبي",
    "game": "007 GoldenEye",
    "cat": "smg",
    "rarity": "legendary",
    "shape": "golden_pistol",
    "color": "#ffd700",
    "accent": "#fff8dc",
    "ability": "طلقة الإعدام",
    "desc": "بطيء التعبئة لكن رصاصته الواحدة مدمرة جداً.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "super_shotgun": {
    "name": "السوبر شوتغن",
    "game": "Doom",
    "cat": "shotgun",
    "rarity": "epic",
    "shape": "double_barrel",
    "color": "#dc2626",
    "accent": "#f59e0b",
    "ability": "جحيم مزدوج",
    "desc": "10 شظايا ثقيلة تمسح أي خصم أمامك.",
    "stats": [
      5,
      2,
      2
    ]
  },
  "pump_shotgun": {
    "name": "بامب شوتغن",
    "game": "Fortnite",
    "cat": "shotgun",
    "rarity": "common",
    "shape": "shotgun",
    "color": "#64748b",
    "accent": "#f97316",
    "ability": "شظايا متوازنة",
    "desc": "سبع شظايا قوية للمسافات القريبة.",
    "stats": [
      4,
      2,
      2
    ]
  },
  "peacekeeper": {
    "name": "بيس كيبر",
    "game": "Apex Legends",
    "cat": "shotgun",
    "rarity": "rare",
    "shape": "energy_shotgun",
    "color": "#38bdf8",
    "accent": "#0c4a6e",
    "ability": "نجمة ضيقة",
    "desc": "شظايا مركزة تصل لمسافة أبعد من المعتاد.",
    "stats": [
      4,
      2,
      3
    ]
  },
  "spas12": {
    "name": "SPAS-12",
    "game": "Half-Life 2",
    "cat": "shotgun",
    "rarity": "common",
    "shape": "tactical_shotgun",
    "color": "#4b5563",
    "accent": "#d1d5db",
    "ability": "إيقاع أسرع",
    "desc": "بندقية قتال سريعة التلقيم وموثوقة.",
    "stats": [
      4,
      3,
      2
    ]
  },
  "eva8_auto": {
    "name": "EVA-8 أوتو",
    "game": "Apex Legends",
    "cat": "shotgun",
    "rarity": "rare",
    "shape": "auto_shotgun",
    "color": "#a855f7",
    "accent": "#e9d5ff",
    "ability": "إطلاق متواصل",
    "desc": "شوتغن آلي يطلق رشقات سريعة دون توقف.",
    "stats": [
      3,
      4,
      2
    ]
  },
  "flak_cannon": {
    "name": "مدفع الفلاك",
    "game": "Unreal Tournament",
    "cat": "shotgun",
    "rarity": "epic",
    "shape": "flak",
    "color": "#f59e0b",
    "accent": "#7c2d12",
    "ability": "شظايا مرتدة",
    "desc": "8 قطع معدنية ساخنة ترتد عن الجدران.",
    "stats": [
      5,
      2,
      3
    ]
  },
  "dragons_breath": {
    "name": "أنفاس التنين",
    "game": "Call of Duty",
    "cat": "shotgun",
    "rarity": "epic",
    "shape": "fire_shotgun",
    "color": "#ea580c",
    "accent": "#fef08a",
    "ability": "شظايا حارقة",
    "desc": "تشعل الخصوم بنيران مستمرة عند الإصابة.",
    "stats": [
      4,
      2,
      2
    ]
  },
  "hellfire_shotgun": {
    "name": "بنادق الجحيم",
    "game": "Overwatch",
    "cat": "shotgun",
    "rarity": "rare",
    "shape": "dual_shotgun",
    "color": "#1f2937",
    "accent": "#ef4444",
    "ability": "سرقة صحة",
    "desc": "قذائف قريبة تمتص جزءاً من حياة الخصم.",
    "stats": [
      4,
      3,
      2
    ]
  },
  "blunderbuss": {
    "name": "المكحلة",
    "game": "Sea of Thieves",
    "cat": "shotgun",
    "rarity": "common",
    "shape": "blunder",
    "color": "#78350f",
    "accent": "#d97706",
    "ability": "دفع عنيف",
    "desc": "تقذف الخصوم بقوة هائلة للخلف.",
    "stats": [
      4,
      2,
      1
    ]
  },
  "frost_scatter": {
    "name": "مِشظاة الجليد",
    "game": "Borderlands",
    "cat": "shotgun",
    "rarity": "rare",
    "shape": "ice_shotgun",
    "color": "#0ea5e9",
    "accent": "#e0f2fe",
    "ability": "تبطيء جماعي",
    "desc": "تجمد كل من تصيبه في مدى قريب.",
    "stats": [
      3,
      3,
      2
    ]
  },
  "shock_shotgun": {
    "name": "مِشظاة الصاعقة",
    "game": "Destiny 2",
    "cat": "shotgun",
    "rarity": "epic",
    "shape": "volt_shotgun",
    "color": "#22d3ee",
    "accent": "#f0f9ff",
    "ability": "برق متسلسل",
    "desc": "شظاياها تطلق شرارات تقفز نحو خصم مجاور.",
    "stats": [
      4,
      2,
      2
    ]
  },
  "doom_quad": {
    "name": "الرباعي الجهنمي",
    "game": "Borderlands",
    "cat": "shotgun",
    "rarity": "legendary",
    "shape": "quad_barrel",
    "color": "#b91c1c",
    "accent": "#fde047",
    "ability": "انفجار 14 شظية",
    "desc": "كمية هائلة من الشظايا القاتلة دفعة واحدة.",
    "stats": [
      5,
      1,
      2
    ]
  },
  "awp_sniper": {
    "name": "AWP القناص",
    "game": "CS:GO",
    "cat": "sniper",
    "rarity": "epic",
    "shape": "sniper",
    "color": "#15803d",
    "accent": "#facc15",
    "ability": "اختراق حاسم",
    "desc": "أيقونة القناصات برصاصة خارقة بعيدة المدى.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "operator_val": {
    "name": "أوبريتور",
    "game": "Valorant",
    "cat": "sniper",
    "rarity": "legendary",
    "shape": "heavy_sniper",
    "color": "#be123c",
    "accent": "#f8fafc",
    "ability": "كاسر الدروع",
    "desc": "شعاع فوري يضرب فوراً قبل أن يرمش الخصم.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "kraber_50": {
    "name": "كرابر .50",
    "game": "Apex Legends",
    "cat": "sniper",
    "rarity": "legendary",
    "shape": "heavy_sniper",
    "color": "#0f172a",
    "accent": "#38bdf8",
    "ability": "ضربة مدوية",
    "desc": "قذيفة قناصة عملاقة تقذف الهدف وتخترق الجدارية.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "widow_kiss": {
    "name": "قبلة الأرملة",
    "game": "Overwatch",
    "cat": "sniper",
    "rarity": "rare",
    "shape": "tech_sniper",
    "color": "#7e22ce",
    "accent": "#e879f9",
    "ability": "رصاصة سمية",
    "desc": "قناصة سريعة تُلحق سماً خفيفاً بعد الإصابة.",
    "stats": [
      4,
      2,
      5
    ]
  },
  "railgun_q3": {
    "name": "ريل غان",
    "game": "Quake III",
    "cat": "sniper",
    "rarity": "epic",
    "shape": "railgun",
    "color": "#22c55e",
    "accent": "#bbf7d0",
    "ability": "شعاع ليزر فوري",
    "desc": "يضرب في نفس اللحظة على خط مستقيم بالكامل.",
    "stats": [
      5,
      2,
      5
    ]
  },
  "gauss_rifle": {
    "name": "بندقية غاوس",
    "game": "Crysis",
    "cat": "sniper",
    "rarity": "rare",
    "shape": "gauss",
    "color": "#06b6d4",
    "accent": "#cffafe",
    "ability": "شرارة مغناطيسية",
    "desc": "قذيفة سريعة جداً تقفز شحنتها لعدو قريب.",
    "stats": [
      4,
      2,
      5
    ]
  },
  "spartan_laser": {
    "name": "ليزر سبارتان",
    "game": "Halo",
    "cat": "sniper",
    "rarity": "legendary",
    "shape": "laser_cannon",
    "color": "#dc2626",
    "accent": "#fef08a",
    "ability": "شعاع متفجر",
    "desc": "ليزر ضخم ينفجر حيث ينتهي ويمسح الصفوف.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "kar98k": {
    "name": "Kar98k",
    "game": "PUBG",
    "cat": "sniper",
    "rarity": "common",
    "shape": "classic_rifle",
    "color": "#78350f",
    "accent": "#9ca3af",
    "ability": "إصابة حرجة",
    "desc": "سلاح قناص كلاسيكي بفرصة ضربات حرجة ممتازة.",
    "stats": [
      4,
      2,
      5
    ]
  },
  "intervention": {
    "name": "إنترفنشن",
    "game": "Modern Warfare 2",
    "cat": "sniper",
    "rarity": "rare",
    "shape": "sniper",
    "color": "#334155",
    "accent": "#f97316",
    "ability": "مدى خارق",
    "desc": "ثابتة ودقيقة وسريعة للقتال الحاسم.",
    "stats": [
      5,
      2,
      5
    ]
  },
  "ice_breaker": {
    "name": "كاسر الجليد",
    "game": "Destiny",
    "cat": "sniper",
    "rarity": "epic",
    "shape": "ice_sniper",
    "color": "#38bdf8",
    "accent": "#f97316",
    "ability": "تجميد + انفجار",
    "desc": "تبطئ الهدف ثم تفجّر شرارة نارية حوله.",
    "stats": [
      5,
      2,
      5
    ]
  },
  "sniper_pulse": {
    "name": "قناص النبض",
    "game": "Half-Life",
    "cat": "sniper",
    "rarity": "rare",
    "shape": "pulse_sniper",
    "color": "#6366f1",
    "accent": "#c7d2fe",
    "ability": "مرتد بعيد",
    "desc": "رصاصة طاقة ترتد مرة واحدة عن الجدار.",
    "stats": [
      4,
      2,
      5
    ]
  },
  "wabbajack": {
    "name": "واباجاك",
    "game": "Skyrim",
    "cat": "magic",
    "rarity": "epic",
    "shape": "staff",
    "color": "#d946ef",
    "accent": "#fde047",
    "ability": "انفجار فوضوي",
    "desc": "كرة سحر عجيبة تصدم الخصوم بضرر عشوائي ضخم.",
    "stats": [
      4,
      2,
      4
    ]
  },
  "fireball_staff": {
    "name": "عصا اللهب",
    "game": "Warcraft",
    "cat": "magic",
    "rarity": "common",
    "shape": "fire_staff",
    "color": "#f97316",
    "accent": "#c77dff",
    "ability": "كرة نار",
    "desc": "تُفجّر كرة لهب تحرق كل من يقف في محيطها.",
    "stats": [
      4,
      2,
      3
    ]
  },
  "frost_staff": {
    "name": "عصا الجليد",
    "game": "Diablo II",
    "cat": "magic",
    "rarity": "common",
    "shape": "ice_staff",
    "color": "#38bdf8",
    "accent": "#e0f2fe",
    "ability": "صقيع شامل",
    "desc": "كرة ثلج تتفجر وتُجمّد كل الأعداء القريبين.",
    "stats": [
      3,
      2,
      4
    ]
  },
  "last_prism": {
    "name": "المنشور الأخير",
    "game": "Terraria",
    "cat": "magic",
    "rarity": "legendary",
    "shape": "prism",
    "color": "#f472b6",
    "accent": "#38bdf8",
    "ability": "شعاع قوس قزح",
    "desc": "حزمة ضوئية خارقة تخترق كل من في طريقها.",
    "stats": [
      5,
      4,
      5
    ]
  },
  "star_wrath": {
    "name": "غضب النجوم",
    "game": "Terraria",
    "cat": "magic",
    "rarity": "legendary",
    "shape": "star_staff",
    "color": "#facc15",
    "accent": "#f472b6",
    "ability": "وابل نجمي",
    "desc": "ثلاث نجوم متسارعة تنفجر عند الإصابة.",
    "stats": [
      5,
      3,
      4
    ]
  },
  "gaster_blaster": {
    "name": "غاستر بلاستر",
    "game": "Undertale",
    "cat": "magic",
    "rarity": "legendary",
    "shape": "skull_cannon",
    "color": "#f8fafc",
    "accent": "#38bdf8",
    "ability": "شعاع الجماجم",
    "desc": "شعاع أبيض-أزرق عملاق يمسح خطاً كاملاً فوراً.",
    "stats": [
      5,
      2,
      5
    ]
  },
  "chain_lightning": {
    "name": "صولجان الصاعقة",
    "game": "Dota 2",
    "cat": "magic",
    "rarity": "epic",
    "shape": "lightning_staff",
    "color": "#60a5fa",
    "accent": "#fef08a",
    "ability": "برق متسلسل ×4",
    "desc": "صاعقة تنتقل بين 4 أعداء متجاورين فوراً.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "necromancer_orb": {
    "name": "جرم الأرواح",
    "game": "Diablo III",
    "cat": "magic",
    "rarity": "rare",
    "shape": "orb_staff",
    "color": "#4ade80",
    "accent": "#052e16",
    "ability": "امتصاص أرواح",
    "desc": "كرة شبحية تلاحق العدو وتمتص حياته.",
    "stats": [
      3,
      3,
      4
    ]
  },
  "elder_wand": {
    "name": "عصا البيلسان",
    "game": "Harry Potter",
    "cat": "magic",
    "rarity": "epic",
    "shape": "wand",
    "color": "#fef3c7",
    "accent": "#22c55e",
    "ability": "صاعقة خضراء",
    "desc": "تعويذة سريعة جداً تخترق الحماية.",
    "stats": [
      4,
      3,
      5
    ]
  },
  "moonlight_wave": {
    "name": "ضوء القمر",
    "game": "Elden Ring",
    "cat": "magic",
    "rarity": "epic",
    "shape": "moon_staff",
    "color": "#67e8f9",
    "accent": "#1e3a8a",
    "ability": "موجة قمرية",
    "desc": "قذيفة قمرية باردة تخترق وتبطئ الأعداء.",
    "stats": [
      4,
      3,
      5
    ]
  },
  "meteor_tome": {
    "name": "كتاب النيازك",
    "game": "Final Fantasy",
    "cat": "magic",
    "rarity": "epic",
    "shape": "tome",
    "color": "#ef4444",
    "accent": "#fb923c",
    "ability": "نيزك منفجر",
    "desc": "بطيء لكنه يُحدث أكبر انفجار ناري بين الكتب.",
    "stats": [
      5,
      1,
      4
    ]
  },
  "poison_mist": {
    "name": "عصا الطاعون",
    "game": "Dark Souls",
    "cat": "magic",
    "rarity": "rare",
    "shape": "poison_staff",
    "color": "#84cc16",
    "accent": "#3f6212",
    "ability": "غيمة سامة",
    "desc": "تطلق 3 كرات سامة تنفجر وتُضعف الخصوم.",
    "stats": [
      3,
      3,
      3
    ]
  },
  "arcane_missiles": {
    "name": "سهام الأركين",
    "game": "World of Warcraft",
    "cat": "magic",
    "rarity": "rare",
    "shape": "arcane_wand",
    "color": "#c084fc",
    "accent": "#f5d0fe",
    "ability": "تتبع سحري",
    "desc": "ثلاث كرات أرجوانية تطارد الخصم تلقائياً.",
    "stats": [
      3,
      3,
      4
    ]
  },
  "solar_flare": {
    "name": "وهج الشمس",
    "game": "Genshin Impact",
    "cat": "magic",
    "rarity": "rare",
    "shape": "sun_staff",
    "color": "#fbbf24",
    "accent": "#fff7ed",
    "ability": "إشعاع شمسي",
    "desc": "انفجار ذهبي سريع يُصعق الخصوم لحظياً.",
    "stats": [
      4,
      2,
      4
    ]
  },
  "rpg7": {
    "name": "قاذف RPG-7",
    "game": "Call of Duty",
    "cat": "heavy",
    "rarity": "rare",
    "shape": "rocket",
    "color": "#6b7280",
    "accent": "#f97316",
    "ability": "انفجار واسع",
    "desc": "صاروخ كلاسيكي يضرب كل من في محيطه.",
    "stats": [
      5,
      1,
      4
    ]
  },
  "gjallarhorn": {
    "name": "جيالارهورن",
    "game": "Destiny",
    "cat": "heavy",
    "rarity": "legendary",
    "shape": "gold_rocket",
    "color": "#eab308",
    "accent": "#f8fafc",
    "ability": "صواريخ عنقودية",
    "desc": "صاروخ ذهبي ينقسم عند الانفجار إلى 4 شظايا موجهة.",
    "stats": [
      5,
      1,
      5
    ]
  },
  "tnt_cannon": {
    "name": "مدفع TNT",
    "game": "Minecraft",
    "cat": "heavy",
    "rarity": "rare",
    "shape": "tnt_launcher",
    "color": "#ef4444",
    "accent": "#fef2f2",
    "ability": "مكعب مرتد",
    "desc": "يقذف كتلة TNT ترتد مرة ثم تنفجر بقوة.",
    "stats": [
      5,
      1,
      3
    ]
  },
  "fat_man": {
    "name": "فات مان",
    "game": "Fallout",
    "cat": "heavy",
    "rarity": "legendary",
    "shape": "nuke_launcher",
    "color": "#65a30d",
    "accent": "#facc15",
    "ability": "انفجار نووي",
    "desc": "أكبر نطاق انفجار متفجر يغطي مساحة شاسعة.",
    "stats": [
      5,
      1,
      4
    ]
  },
  "tf2_grenade": {
    "name": "قاذف القنابل",
    "game": "Team Fortress 2",
    "cat": "heavy",
    "rarity": "common",
    "shape": "grenade_launcher",
    "color": "#475569",
    "accent": "#fbbf24",
    "ability": "قنابل مرتدة",
    "desc": "ترتد عن الجدران مرتين وتنفجر عند لمس العدو.",
    "stats": [
      4,
      2,
      4
    ]
  },
  "minigun_sasha": {
    "name": "ساشا ميني غان",
    "game": "Team Fortress 2",
    "cat": "heavy",
    "rarity": "epic",
    "shape": "minigun",
    "color": "#374151",
    "accent": "#f97316",
    "ability": "مطر الرصاص",
    "desc": "معدل إطلاق جنوني مقابل حركة أثقل.",
    "stats": [
      3,
      5,
      4
    ]
  },
  "flamethrower": {
    "name": "قاذف اللهب",
    "game": "Team Fortress 2",
    "cat": "heavy",
    "rarity": "rare",
    "shape": "flamethrower",
    "color": "#ea580c",
    "accent": "#fde047",
    "ability": "حريق مستمر",
    "desc": "سيل ناري قصير المدى يحرق الأعداء بشدة.",
    "stats": [
      3,
      5,
      2
    ]
  },
  "plasma_cannon": {
    "name": "مدفع البلازما",
    "game": "Quake",
    "cat": "heavy",
    "rarity": "rare",
    "shape": "plasma_cannon",
    "color": "#06b6d4",
    "accent": "#a5f3fc",
    "ability": "كرات متفجرة",
    "desc": "يطلق كرات بلازما متوسطة تنفجر عند الاصطدام.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "mortar_shell": {
    "name": "هاون الحرب",
    "game": "Battlefield",
    "cat": "heavy",
    "rarity": "rare",
    "shape": "mortar",
    "color": "#57534e",
    "accent": "#fb923c",
    "ability": "دوي وصعق",
    "desc": "قذيفة ثقيلة تُحدث صدمة وتُصعق الخصوم لحظياً.",
    "stats": [
      5,
      1,
      4
    ]
  },
  "cluster_bomb": {
    "name": "قنبلة عنقودية",
    "game": "Worms",
    "cat": "heavy",
    "rarity": "epic",
    "shape": "cluster",
    "color": "#f43f5e",
    "accent": "#fda4af",
    "ability": "انقسام خماسي",
    "desc": "تنقسم إلى 5 قنابل صغيرة متفجرة!",
    "stats": [
      5,
      1,
      4
    ]
  },
  "saw_launcher": {
    "name": "قاذف المناشير",
    "game": "Dead Space",
    "cat": "heavy",
    "rarity": "epic",
    "shape": "saw_gun",
    "color": "#9ca3af",
    "accent": "#38bdf8",
    "ability": "ارتداد واختراق",
    "desc": "شفرة دوارة تخترق الأعداء وترتد عن الجدران.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "cryo_cannon": {
    "name": "مدفع الكرايو",
    "game": "Deep Rock Galactic",
    "cat": "heavy",
    "rarity": "rare",
    "shape": "cryo_cannon",
    "color": "#0284c7",
    "accent": "#bae6fd",
    "ability": "تجميد شامل",
    "desc": "رذاذ بارد جداً يبطئ حركة كل الأعداء بشدة.",
    "stats": [
      2,
      5,
      2
    ]
  },
  "bfg_9000": {
    "name": "BFG-9000",
    "game": "Doom",
    "cat": "energy",
    "rarity": "legendary",
    "shape": "bfg",
    "color": "#22c55e",
    "accent": "#bbf7d0",
    "ability": "تدمير كاسح",
    "desc": "كرة طاقة خضراء عملاقة تصعق المحيط وتنفجر!",
    "stats": [
      5,
      1,
      5
    ]
  },
  "pulse_rifle": {
    "name": "بندقية النبض",
    "game": "Half-Life 2",
    "cat": "energy",
    "rarity": "common",
    "shape": "pulse_rifle",
    "color": "#3fb6c9",
    "accent": "#e0f2fe",
    "ability": "ليزر سريع",
    "desc": "وابل متواصل من نبضات البلازما الزرقاء.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "plasma_pistol": {
    "name": "مسدس البلازما",
    "game": "Halo",
    "cat": "energy",
    "rarity": "common",
    "shape": "plasma_pistol",
    "color": "#10b981",
    "accent": "#a7f3d0",
    "ability": "إسقاط الدرع",
    "desc": "طلقات طاقة خضراء تُضعف دروع الحماية.",
    "stats": [
      2,
      4,
      4
    ]
  },
  "ion_beam": {
    "name": "شعاع الأيون",
    "game": "Overwatch",
    "cat": "energy",
    "rarity": "epic",
    "shape": "beam_rifle",
    "color": "#ec4899",
    "accent": "#fbcfe8",
    "ability": "خط متواصل",
    "desc": "شعاع وردي يخترق الأهداف فوراً بسرعة مذهلة.",
    "stats": [
      3,
      4,
      5
    ]
  },
  "tesla_cannon": {
    "name": "مدفع تسلا",
    "game": "Overwatch",
    "cat": "energy",
    "rarity": "epic",
    "shape": "tesla",
    "color": "#38bdf8",
    "accent": "#fef08a",
    "ability": "كهرباء متسلسلة",
    "desc": "يصعق حتى 3 خصوم في وقت واحد دون الحاجة لدقة فائقة.",
    "stats": [
      3,
      4,
      3
    ]
  },
  "laser_rifle": {
    "name": "ليزر الإمبراطورية",
    "game": "Star Wars",
    "cat": "energy",
    "rarity": "common",
    "shape": "blaster",
    "color": "#ef4444",
    "accent": "#fecaca",
    "ability": "طاقة حمراء",
    "desc": "بندقية سريعة وموثوقة بأشعة ليزر حمراء.",
    "stats": [
      2,
      4,
      4
    ]
  },
  "arc_reactor": {
    "name": "مفاعل آرك",
    "game": "Marvel's Avengers",
    "cat": "energy",
    "rarity": "legendary",
    "shape": "arc_cannon",
    "color": "#7dd3fc",
    "accent": "#ffffff",
    "ability": "صدمة دائرية",
    "desc": "شعاع صدر فوري خارق يُرجع كل من في خطه.",
    "stats": [
      5,
      2,
      5
    ]
  },
  "photon_lance": {
    "name": "رمح الفوتون",
    "game": "Starcraft",
    "cat": "energy",
    "rarity": "rare",
    "shape": "photon",
    "color": "#facc15",
    "accent": "#e0f2fe",
    "ability": "اختراق متواصل",
    "desc": "قذيفة ضوء ذهبية تخترق حتى 3 أهداف.",
    "stats": [
      3,
      3,
      5
    ]
  },
  "void_cannon": {
    "name": "مدفع الفراغ",
    "game": "Destiny",
    "cat": "energy",
    "rarity": "epic",
    "shape": "void_gun",
    "color": "#7c3aed",
    "accent": "#ddd6fe",
    "ability": "انفجار + سحب",
    "desc": "كرة سوداء أرجوانية تسحب الخصم وتنفجر.",
    "stats": [
      4,
      2,
      4
    ]
  },
  "plasma_repeater": {
    "name": "مكرر البلازما",
    "game": "Fallout",
    "cat": "energy",
    "rarity": "rare",
    "shape": "plasma_rifle",
    "color": "#84cc16",
    "accent": "#ecfccb",
    "ability": "طلقات ثلاثية",
    "desc": "يرسل 3 كرات بلازما متفرقة بسرعة.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "sonic_wave": {
    "name": "الموجة الصوتية",
    "game": "Overwatch",
    "cat": "energy",
    "rarity": "rare",
    "shape": "sonic",
    "color": "#22c55e",
    "accent": "#bbf7d0",
    "ability": "إزاحة قوية",
    "desc": "موجة صوتية واسعة تدفع كل الأعداء بعيداً.",
    "stats": [
      3,
      3,
      3
    ]
  },
  "quantum_pistol": {
    "name": "المسدس الكمي",
    "game": "Cyberpunk 2077",
    "cat": "energy",
    "rarity": "rare",
    "shape": "cyber_pistol",
    "color": "#f43f5e",
    "accent": "#22d3ee",
    "ability": "ارتداد مزدوج",
    "desc": "رصاصتان طاقة ترتدان مرتين عن الجدران.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "meowmere": {
    "name": "مياومير",
    "game": "Terraria",
    "cat": "special",
    "rarity": "legendary",
    "shape": "rainbow_sword",
    "color": "#f472b6",
    "accent": "#fde047",
    "ability": "قذائف قوس قزح",
    "desc": "سيف يطلق قططاً ضوئية ترتد 3 مرات وتنفجر!",
    "stats": [
      5,
      3,
      5
    ]
  },
  "gravity_gun": {
    "name": "بندقية الجاذبية",
    "game": "Half-Life 2",
    "cat": "special",
    "rarity": "epic",
    "shape": "gravity_gun",
    "color": "#f59e0b",
    "accent": "#fef3c7",
    "ability": "دفع ساحق",
    "desc": "موجة كهرومغناطيسية تقذف الأعداء بقوة جنونية.",
    "stats": [
      3,
      3,
      3
    ]
  },
  "portal_gun": {
    "name": "بندقية البورتال",
    "game": "Portal",
    "cat": "special",
    "rarity": "epic",
    "shape": "portal_gun",
    "color": "#f8fafc",
    "accent": "#38bdf8",
    "ability": "شحنة مرتدة خارقة",
    "desc": "تطلق كرتين برتقالية وزرقاء ترتدان 3 مرات.",
    "stats": [
      3,
      4,
      5
    ]
  },
  "trident_poseidon": {
    "name": "رمح بوسايدون",
    "game": "Minecraft",
    "cat": "special",
    "rarity": "epic",
    "shape": "trident",
    "color": "#06b6d4",
    "accent": "#fef08a",
    "ability": "اندفاع + صاعقة",
    "desc": "رمح بحري يخترق العدو ويستدعي صاعقة قافزة.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "kunai_genji": {
    "name": "كوناي النينجا",
    "game": "Overwatch",
    "cat": "special",
    "rarity": "common",
    "shape": "kunai",
    "color": "#94a3b8",
    "accent": "#22c55e",
    "ability": "ثلاثية دقيقة",
    "desc": "ثلاثة سكاكين رمي متتالية بحركة خاطفة.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "shuriken_storm": {
    "name": "عاصفة الشوريكين",
    "game": "Naruto Ninja Storm",
    "cat": "special",
    "rarity": "rare",
    "shape": "shuriken",
    "color": "#e2e8f0",
    "accent": "#38bdf8",
    "ability": "ارتداد واختراق",
    "desc": "نجوم دوارة ترتد عن الجدران وتقطع كل من تمر به.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "scorpion_spear": {
    "name": "رمح العقرب",
    "game": "Mortal Kombat",
    "cat": "special",
    "rarity": "epic",
    "shape": "spear",
    "color": "#facc15",
    "accent": "#1c1917",
    "ability": "سحب «تعال هنا!»",
    "desc": "يخطف الخصم من بعيد ويسحبه مباشرة نحوك.",
    "stats": [
      4,
      2,
      4
    ]
  },
  "chakram_blade": {
    "name": "شاكرام الرياح",
    "game": "Kingdoms of Amalur",
    "cat": "special",
    "rarity": "rare",
    "shape": "chakram",
    "color": "#06b6d4",
    "accent": "#facc15",
    "ability": "ارتداد دائر",
    "desc": "قرص قاطع يعود إليك بعد تمزيق الأعداء.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "peashooter": {
    "name": "الطلقة السريعة",
    "game": "Cuphead",
    "cat": "special",
    "rarity": "common",
    "shape": "finger_gun",
    "color": "#38bdf8",
    "accent": "#fef08a",
    "ability": "إيقاع متناغم",
    "desc": "كرات طاقة زرقاء رشيقة وسريعة جداً.",
    "stats": [
      2,
      5,
      4
    ]
  },
  "card_dealer": {
    "name": "أوراق المصير",
    "game": "League of Legends",
    "cat": "special",
    "rarity": "rare",
    "shape": "cards",
    "color": "#eab308",
    "accent": "#ef4444",
    "ability": "بطاقات ثلاثية",
    "desc": "ثلاث أوراق سحرية تخترق الهدف وتُبطئه.",
    "stats": [
      3,
      4,
      4
    ]
  },
  "whip_vampire": {
    "name": "سوط مصاص الدماء",
    "game": "Castlevania",
    "cat": "special",
    "rarity": "rare",
    "shape": "whip",
    "color": "#991b1b",
    "accent": "#fde68a",
    "ability": "مدى مرن + شفاء",
    "desc": "ضربة بعيدة المدى تسرق صحة الخصوم.",
    "stats": [
      3,
      4,
      3
    ]
  },
  "boomerang_link": {
    "name": "بوميرانج الرياح",
    "game": "Zelda",
    "cat": "special",
    "rarity": "common",
    "shape": "boomerang",
    "color": "#3b82f6",
    "accent": "#fde047",
    "ability": "عودة + دوار",
    "desc": "يصعق الهدف لحظياً ثم يعود إلى راميه.",
    "stats": [
      2,
      4,
      4
    ]
  },
  "gunblade": {
    "name": "غان بليد",
    "game": "Final Fantasy VIII",
    "cat": "special",
    "rarity": "epic",
    "shape": "gunblade",
    "color": "#cbd5e1",
    "accent": "#ef4444",
    "ability": "سيف + رصاص",
    "desc": "يمزج بين ضربة واسعة ورصاصة فورية بعيدة.",
    "stats": [
      4,
      3,
      4
    ]
  },
  "crowbar_gordon": {
    "name": "عتلة غوردون",
    "game": "Half-Life",
    "cat": "special",
    "rarity": "common",
    "shape": "crowbar",
    "color": "#dc2626",
    "accent": "#9ca3af",
    "ability": "سريعة وبسيطة",
    "desc": "عتلة أسطورية خفيفة الوزن وسريعة الضرب.",
    "stats": [
      3,
      5,
      1
    ]
  },
  "chainsaw_doom": {
    "name": "منشار الجحيم",
    "game": "Doom",
    "cat": "special",
    "rarity": "epic",
    "shape": "chainsaw",
    "color": "#f97316",
    "accent": "#374151",
    "ability": "تقطيع متواصل",
    "desc": "أسرع سلاح قريب على الإطلاق يمزق الصحة فوراً.",
    "stats": [
      4,
      5,
      1
    ]
  },
  "mjolnir": {
    "name": "مطرقة ثور (ميولنير)",
    "game": "Marvel / God of War",
    "cat": "special",
    "rarity": "legendary",
    "shape": "mjolnir",
    "color": "#94a3b8",
    "accent": "#38bdf8",
    "ability": "صاعقة راجعة",
    "desc": "مطرقة تعود إليك وتطلق برقاً متسلسلاً ×3.",
    "stats": [
      5,
      3,
      4
    ]
  },
  "zenith_omega": {
    "name": "نصل أوميغا الخارق (Zenith-Ω)",
    "game": "Terraria × Doom × Zelda",
    "cat": "ultimate",
    "rarity": "mythic",
    "shape": "zenith_omega",
    "color": "#ffd700",
    "accent": "#00f5ff",
    "ability": "سيادة مطلقة ∞",
    "desc": "السلاح الأعلى بلا منازع: 3 شفرات ضوئية موجهة ومخترقة، برق متسلسل ×4، انفجار نووي صغير، سرقة حياة، حرق وتجميد واختراق الدروع!",
    "stats": [
      5,
      5,
      5
    ]
  }
};

// Distinct SVG silhouettes keyed by weapon shape.
export function weaponIconSvg(shape, accent = "#ffffff") {
  const s = {
    sword: `<path d="M40 6 L42 8 L18 32 L14 28 Z" fill="currentColor"/><path d="M10 24 L24 38" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><path d="M15 33 L7 41" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,
    pixel_sword: `<path d="M36 6h6v6h-4v4h-4v4h-4v4h-4v4h-4v-6h4v-4h4v-4h4v-4h2z" fill="currentColor"/><path d="M10 24l14 14" stroke="${accent}" stroke-width="5" stroke-linecap="square"/><path d="M13 35l-6 6" stroke="${accent}" stroke-width="4" stroke-linecap="square"/>`,
    rapier: `<path d="M43 5 L17 31" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="15" cy="33" r="6" fill="none" stroke="${accent}" stroke-width="3"/><path d="M10 38 L6 42" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,
    katana: `<path d="M43 5 Q28 16 16 32 L13 29 Q24 14 40 4 Z" fill="currentColor"/><path d="M12 27 L20 35" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/><path d="M15 32 L6 41" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`,
    crimson_katana: `<path d="M43 5 Q28 16 16 32 L13 29 Q24 14 40 4 Z" fill="currentColor"/><path d="M36 10 Q24 22 18 28" stroke="${accent}" stroke-width="2" opacity=".8"/><path d="M12 27 L20 35" stroke="${accent}" stroke-width="3.5"/><path d="M15 32 L6 41" stroke="currentColor" stroke-width="3.5"/>`,
    neon_katana: `<path d="M43 5 L16 32 L13 29 L40 2 Z" fill="currentColor"/><path d="M42 6 L16 32" stroke="${accent}" stroke-width="1.8"/><path d="M11 26 L21 36" stroke="${accent}" stroke-width="3.5"/><path d="M15 32 L7 40" stroke="#1e293b" stroke-width="4"/>`,
    greatsword: `<path d="M43 4 L39 16 L18 35 L13 30 L32 9 Z" fill="currentColor"/><path d="M20 26 L36 10" stroke="${accent}" stroke-width="2"/><path d="M9 24 L24 39" stroke="${accent}" stroke-width="5" stroke-linecap="round"/><path d="M14 34 L6 42" stroke="currentColor" stroke-width="5"/>`,
    buster: `<path d="M42 4 L44 13 L21 36 L12 27 L35 4 Z" fill="currentColor"/><circle cx="20" cy="28" r="2.2" fill="${accent}"/><circle cx="26" cy="22" r="2.2" fill="${accent}"/><path d="M9 24 L24 39" stroke="${accent}" stroke-width="4"/><path d="M15 33 L6 42" stroke="#1f2937" stroke-width="5"/>`,
    dual_blade: `<path d="M42 8 L22 24 L19 20 L38 6 Z" fill="currentColor"/><path d="M42 36 L22 24 L20 28 L39 40 Z" fill="currentColor"/><path d="M8 24 H22" stroke="${accent}" stroke-width="3" stroke-dasharray="3 2"/>`,
    energy_sword: `<path d="M44 8 C34 8 24 14 14 26 L22 24 L14 36 C28 32 38 22 44 8 Z" fill="currentColor"/><path d="M40 12 C32 14 24 20 18 28" stroke="${accent}" stroke-width="2"/><rect x="8" y="24" width="9" height="8" rx="2" fill="${accent}"/>`,
    rainbow_sword: `<path d="M43 5 L44 12 L20 34 L14 28 Z" fill="currentColor"/><path d="M39 9 L19 29" stroke="${accent}" stroke-width="3"/><path d="M9 23 L25 39" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="10" r="3" fill="${accent}"/>`,
    axe: `<path d="M12 40 L36 10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M26 10 C38 8 42 22 31 28 L22 20 Z" fill="${accent}"/><path d="M26 10 C34 12 37 20 31 28" fill="none" stroke="currentColor" stroke-width="2.5"/>`,
    heavy_axe: `<path d="M10 42 L34 12" stroke="${accent}" stroke-width="5" stroke-linecap="round"/><path d="M22 6 C40 4 44 20 34 30 L24 20 L18 14 Z" fill="currentColor"/><path d="M33 9 L38 22" stroke="${accent}" stroke-width="2.5"/>`,
    hammer: `<path d="M10 40 L30 18" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/><rect x="20" y="6" width="22" height="16" rx="4" transform="rotate(42 31 14)" fill="currentColor"/>`,
    mjolnir: `<path d="M10 40 L28 20" stroke="${accent}" stroke-width="4" stroke-linecap="round"/><rect x="19" y="8" width="22" height="15" rx="3" transform="rotate(42 30 15)" fill="currentColor"/><path d="M26 12 L34 20" stroke="${accent}" stroke-width="2"/>`,
    scythe: `<path d="M10 42 L34 10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M34 10 C20 2 6 10 8 24 C14 14 24 12 34 18 Z" fill="${accent}"/>`,
    cleaver: `<path d="M10 40 L24 24" stroke="${accent}" stroke-width="5" stroke-linecap="round"/><path d="M20 24 L38 6 L44 16 L28 30 Z" fill="currentColor"/>`,
    chainsaw: `<rect x="6" y="20" width="16" height="13" rx="3" fill="${accent}"/><rect x="20" y="22" width="24" height="9" rx="4" fill="currentColor"/><path d="M22 20h4m3 0h4m3 0h4M22 33h4m3 0h4m3 0h4" stroke="${accent}" stroke-width="2"/>`,
    crowbar: `<path d="M10 38 L32 14 C36 9 42 12 40 19 L36 17" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><path d="M10 38 L7 42" stroke="${accent}" stroke-width="4.5" stroke-linecap="round"/>`,
    whip: `<path d="M8 38 C16 28 18 14 28 12 C38 10 42 22 36 30" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="36" cy="30" r="3" fill="${accent}"/>`,
    trident: `<path d="M8 40 L34 14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M28 8 L40 8 L40 20 M34 14 L43 5" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    spear: `<path d="M6 42 L34 14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M44 4 L30 10 L38 18 Z" fill="${accent}"/>`,
    karambit: `<path d="M16 32 C12 20 22 8 38 12 C28 16 22 24 22 32 Z" fill="currentColor"/><circle cx="14" cy="36" r="5" fill="none" stroke="${accent}" stroke-width="3"/>`,
    gunblade: `<path d="M42 6 L44 10 L20 32 L16 26 Z" fill="currentColor"/><rect x="8" y="25" width="14" height="10" rx="2" fill="${accent}"/><path d="M11 35 L8 42 H14 Z" fill="currentColor"/>`,
    bow: `<path d="M12 8 C30 10 38 18 40 36" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M12 8 L40 36" stroke="${accent}" stroke-width="1.5" opacity=".8"/><path d="M8 40 L33 15" stroke="${accent}" stroke-width="2.5"/><path d="M38 10 L29 13 L35 19 Z" fill="currentColor"/>`,
    wood_bow: `<path d="M12 8 C30 10 38 18 40 36" fill="none" stroke="currentColor" stroke-width="3.8"/><path d="M12 8 L40 36" stroke="${accent}" stroke-width="1.4"/><path d="M8 40 L34 14" stroke="${accent}" stroke-width="2.2"/><path d="M38 10 L30 12 L36 18 Z" fill="${accent}"/>`,
    tech_bow: `<path d="M12 7 L24 12 L36 24 L41 36" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M12 7 L41 36" stroke="${accent}" stroke-width="1.5"/><path d="M9 39 L34 14" stroke="${accent}" stroke-width="2.5"/>`,
    compound_bow: `<path d="M12 8 C28 10 36 18 39 36" fill="none" stroke="currentColor" stroke-width="3.5"/><circle cx="12" cy="8" r="3" fill="${accent}"/><circle cx="39" cy="36" r="3" fill="${accent}"/><path d="M8 40 L34 14" stroke="${accent}" stroke-width="2.4"/>`,
    fire_bow: `<path d="M12 8 C30 10 38 18 40 36" fill="none" stroke="currentColor" stroke-width="3.8"/><path d="M8 40 L33 15" stroke="${accent}" stroke-width="2.6"/><circle cx="35" cy="13" r="5" fill="${accent}"/>`,
    ice_bow: `<path d="M12 8 L28 14 L40 36" fill="none" stroke="currentColor" stroke-width="3.6"/><path d="M8 40 L34 14" stroke="${accent}" stroke-width="2.6"/><polygon points="39,9 32,12 36,18" fill="${accent}"/>`,
    star_bow: `<path d="M12 8 C30 10 38 18 40 36" fill="none" stroke="currentColor" stroke-width="3.6"/><path d="M34 14 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="${accent}"/>`,
    dark_bow: `<path d="M12 8 C30 10 38 18 40 36" fill="none" stroke="currentColor" stroke-width="4"/><path d="M8 40 L33 15" stroke="${accent}" stroke-width="2.8"/><path d="M39 9 L30 13 L35 19 Z" fill="${accent}"/>`,
    crossbow: `<rect x="8" y="21" width="32" height="5" rx="2" fill="currentColor"/><path d="M30 8 C38 16 38 30 30 38" fill="none" stroke="${accent}" stroke-width="3.5"/><path d="M14 26 L10 38 H17 Z" fill="currentColor"/>`,
    heavy_crossbow: `<rect x="6" y="20" width="36" height="7" rx="2" fill="currentColor"/><path d="M28 6 C40 16 40 32 28 42" fill="none" stroke="${accent}" stroke-width="4.5"/><path d="M12 27 L8 40 H16 Z" fill="currentColor"/>`,
    poison_crossbow: `<rect x="8" y="21" width="32" height="5" rx="2" fill="currentColor"/><path d="M30 8 C38 16 38 30 30 38" fill="none" stroke="${accent}" stroke-width="3.5"/><circle cx="42" cy="23.5" r="3" fill="${accent}"/>`,
    pistol: `<rect x="10" y="16" width="28" height="10" rx="2" fill="currentColor"/><path d="M14 26 L10 40 H19 L22 26 Z" fill="${accent}"/><rect x="34" y="18" width="6" height="4" fill="${accent}"/>`,
    golden_pistol: `<rect x="10" y="16" width="29" height="9" rx="2" fill="currentColor"/><path d="M14 25 L10 40 H19 L22 25 Z" fill="currentColor"/><rect x="18" y="18" width="16" height="3" fill="${accent}"/>`,
    revolver: `<rect x="10" y="16" width="30" height="7" rx="2" fill="currentColor"/><circle cx="20" cy="23" r="5" fill="${accent}"/><path d="M12 25 L8 39 H16 L19 26 Z" fill="currentColor"/>`,
    dark_revolver: `<rect x="10" y="15" width="32" height="7" rx="2" fill="currentColor"/><circle cx="20" cy="23" r="5" fill="${accent}"/><path d="M12 26 L8 40 H16 Z" fill="currentColor"/>`,
    dual_pistol: `<rect x="6" y="12" width="26" height="8" rx="2" fill="currentColor"/><rect x="16" y="26" width="26" height="8" rx="2" fill="${accent}"/><path d="M10 20 L8 28 H14 Z M20 34 L18 42 H24 Z" fill="currentColor"/>`,
    smg: `<rect x="6" y="17" width="34" height="10" rx="2" fill="currentColor"/><rect x="24" y="27" width="6" height="13" fill="${accent}"/><path d="M10 27 L8 39 H15 Z" fill="currentColor"/>`,
    rifle: `<rect x="4" y="18" width="38" height="7" rx="2" fill="currentColor"/><path d="M24 25 Q26 36 22 39" fill="none" stroke="${accent}" stroke-width="5"/><path d="M8 25 L4 35 H14 Z" fill="${accent}"/>`,
    silenced_rifle: `<rect x="4" y="19" width="28" height="7" rx="2" fill="currentColor"/><rect x="32" y="20" width="12" height="5" rx="1.5" fill="${accent}"/><rect x="22" y="26" width="5" height="12" fill="currentColor"/>`,
    tactical_rifle: `<rect x="4" y="17" width="38" height="8" rx="2" fill="currentColor"/><rect x="14" y="12" width="12" height="4" fill="${accent}"/><rect x="24" y="25" width="5" height="13" fill="${accent}"/>`,
    carbine: `<rect x="5" y="18" width="36" height="8" rx="2" fill="currentColor"/><rect x="16" y="13" width="10" height="4" fill="${accent}"/><path d="M24 26 L21 38 H27 Z" fill="currentColor"/>`,
    gold_rifle: `<rect x="4" y="17" width="38" height="9" rx="2" fill="currentColor"/><rect x="16" y="12" width="14" height="4" rx="1" fill="${accent}"/><rect x="24" y="26" width="6" height="12" fill="${accent}"/>`,
    needler: `<rect x="8" y="19" width="28" height="10" rx="4" fill="currentColor"/><path d="M14 19 L18 9 M22 19 L26 8 M30 19 L34 10" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,
    smart_pistol: `<rect x="9" y="16" width="30" height="11" rx="3" fill="currentColor"/><circle cx="34" cy="21.5" r="3" fill="${accent}"/><path d="M13 27 L10 40 H19 Z" fill="currentColor"/>`,
    shark_gun: `<path d="M6 26 Q18 10 38 18 L44 24 L36 30 Q18 32 6 26 Z" fill="currentColor"/><circle cx="34" cy="22" r="2" fill="${accent}"/><path d="M16 16 L22 8 L26 16 Z" fill="${accent}"/>`,
    shotgun: `<rect x="4" y="18" width="40" height="7" rx="2" fill="currentColor"/><rect x="18" y="25" width="12" height="5" fill="${accent}"/><path d="M8 25 L4 39 H12 L16 25 Z" fill="currentColor"/>`,
    double_barrel: `<rect x="4" y="15" width="40" height="5" rx="1.5" fill="currentColor"/><rect x="4" y="22" width="40" height="5" rx="1.5" fill="${accent}"/><path d="M8 27 L4 40 H12 L16 27 Z" fill="currentColor"/>`,
    quad_barrel: `<rect x="4" y="13" width="38" height="4" fill="currentColor"/><rect x="4" y="18" width="38" height="4" fill="${accent}"/><rect x="4" y="23" width="38" height="4" fill="currentColor"/><rect x="4" y="28" width="38" height="4" fill="${accent}"/>`,
    energy_shotgun: `<rect x="5" y="17" width="38" height="10" rx="3" fill="currentColor"/><rect x="18" y="20" width="22" height="4" fill="${accent}"/><path d="M8 27 L5 39 H13 Z" fill="currentColor"/>`,
    tactical_shotgun: `<rect x="4" y="18" width="38" height="7" rx="2" fill="currentColor"/><rect x="20" y="25" width="10" height="4" fill="${accent}"/><path d="M8 25 L4 38 H13 Z" fill="currentColor"/>`,
    auto_shotgun: `<rect x="4" y="17" width="38" height="9" rx="2" fill="currentColor"/><circle cx="24" cy="30" r="6" fill="${accent}"/><path d="M8 26 L5 39 H12 Z" fill="currentColor"/>`,
    flak: `<rect x="6" y="14" width="36" height="15" rx="3" fill="currentColor"/><circle cx="40" cy="21.5" r="5" fill="${accent}"/><path d="M12 29 L9 40 H16 Z" fill="currentColor"/>`,
    fire_shotgun: `<rect x="4" y="17" width="38" height="8" rx="2" fill="currentColor"/><circle cx="42" cy="21" r="4" fill="${accent}"/><path d="M8 25 L4 39 H12 Z" fill="currentColor"/>`,
    dual_shotgun: `<rect x="5" y="12" width="30" height="7" rx="2" fill="currentColor"/><rect x="13" y="27" width="30" height="7" rx="2" fill="${accent}"/>`,
    blunder: `<path d="M6 20 L32 20 L42 13 V33 L32 26 L6 26 Z" fill="currentColor"/><path d="M8 26 L5 38 H13 Z" fill="${accent}"/>`,
    ice_shotgun: `<rect x="4" y="17" width="38" height="8" rx="2" fill="currentColor"/><path d="M22 17 L28 11 L34 17" stroke="${accent}" stroke-width="2.5" fill="none"/><path d="M8 25 L4 39 H12 Z" fill="currentColor"/>`,
    volt_shotgun: `<rect x="4" y="17" width="38" height="8" rx="2" fill="currentColor"/><path d="M18 21 L24 14 L26 21 L32 15" stroke="${accent}" stroke-width="2.4" fill="none"/><path d="M8 25 L4 39 H12 Z" fill="currentColor"/>`,
    sniper: `<rect x="4" y="21" width="40" height="4.5" rx="1.5" fill="currentColor"/><rect x="14" y="13" width="16" height="5" rx="2" fill="${accent}"/><path d="M8 25 L4 36 H13 Z" fill="currentColor"/>`,
    heavy_sniper: `<rect x="3" y="20" width="42" height="6" rx="1.5" fill="currentColor"/><rect x="12" y="12" width="20" height="5.5" rx="2" fill="${accent}"/><path d="M8 26 L5 38 H13 Z" fill="currentColor"/>`,
    tech_sniper: `<rect x="4" y="20" width="40" height="5" rx="2" fill="currentColor"/><rect x="16" y="13" width="14" height="4.5" rx="2" fill="${accent}"/><path d="M40 20 L45 22.5 L40 25 Z" fill="${accent}"/>`,
    classic_rifle: `<rect x="4" y="20" width="40" height="4.5" rx="1.5" fill="currentColor"/><path d="M8 24 L4 34 H15 Z" fill="currentColor"/><rect x="20" y="16" width="10" height="3" fill="${accent}"/>`,
    railgun: `<rect x="4" y="17" width="40" height="10" rx="2" fill="currentColor"/><rect x="10" y="20" width="34" height="4" fill="${accent}"/>`,
    gauss: `<rect x="4" y="18" width="40" height="8" rx="2" fill="currentColor"/><path d="M18 16v12M25 16v12M32 16v12" stroke="${accent}" stroke-width="2.5"/>`,
    laser_cannon: `<rect x="5" y="15" width="36" height="14" rx="4" fill="currentColor"/><circle cx="40" cy="22" r="5" fill="${accent}"/>`,
    ice_sniper: `<rect x="4" y="21" width="40" height="5" rx="1.5" fill="currentColor"/><rect x="14" y="13" width="18" height="5" rx="2" fill="${accent}"/>`,
    pulse_sniper: `<rect x="4" y="20" width="40" height="5.5" rx="2" fill="currentColor"/><rect x="16" y="13" width="14" height="4.5" rx="2" fill="${accent}"/>`,
    staff: `<path d="M10 42 L32 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="35" cy="12" r="7" fill="${accent}"/><circle cx="35" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".6"/>`,
    fire_staff: `<path d="M10 42 L31 17" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="35" cy="12" r="7" fill="currentColor"/><circle cx="35" cy="12" r="11.5" fill="none" stroke="${accent}" stroke-width="1.8" opacity=".6"/>`,
    ice_staff: `<path d="M10 42 L31 17" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><polygon points="35,3 42,12 35,21 28,12" fill="${accent}"/>`,
    prism: `<polygon points="24,6 42,38 6,38" fill="currentColor"/><polygon points="24,14 35,34 13,34" fill="${accent}" opacity=".85"/>`,
    star_staff: `<path d="M10 42 L30 18" stroke="currentColor" stroke-width="4"/><path d="M35 5 l2.5 5.5 6 1 -4.5 4 1 6 -5 -3 -5 3 1 -6 -4.5 -4 6 -1z" fill="${accent}"/>`,
    skull_cannon: `<circle cx="24" cy="22" r="14" fill="currentColor"/><circle cx="19" cy="20" r="3" fill="#0f172a"/><circle cx="29" cy="20" r="3" fill="#0f172a"/><rect x="19" y="30" width="10" height="7" rx="2" fill="${accent}"/>`,
    lightning_staff: `<path d="M10 42 L31 17" stroke="currentColor" stroke-width="4"/><path d="M36 4 L28 16 H35 L31 27 L42 13 H35 Z" fill="${accent}"/>`,
    orb_staff: `<path d="M10 42 L28 20" stroke="currentColor" stroke-width="4"/><circle cx="34" cy="13" r="8" fill="${accent}" opacity=".9"/>`,
    wand: `<path d="M8 40 L36 12" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M38 6 L40 12 L46 14 L40 16 L38 22 L36 16 L30 14 L36 12 Z" fill="${accent}"/>`,
    moon_staff: `<path d="M10 42 L30 18" stroke="currentColor" stroke-width="4"/><path d="M38 6 A9 9 0 1 0 38 22 A6 6 0 1 1 38 6 Z" fill="${accent}"/>`,
    tome: `<rect x="10" y="9" width="28" height="30" rx="4" fill="currentColor"/><rect x="16" y="15" width="16" height="18" rx="2" fill="${accent}" opacity=".85"/>`,
    poison_staff: `<path d="M10 42 L30 18" stroke="currentColor" stroke-width="4"/><circle cx="35" cy="12" r="7" fill="${accent}"/>`,
    arcane_wand: `<path d="M8 40 L34 14" stroke="currentColor" stroke-width="3.5"/><circle cx="37" cy="11" r="6" fill="${accent}"/>`,
    sun_staff: `<path d="M10 42 L29 19" stroke="currentColor" stroke-width="4"/><circle cx="35" cy="12" r="7" fill="${accent}"/><circle cx="35" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>`,
    rocket: `<rect x="6" y="17" width="32" height="11" rx="3" fill="currentColor"/><polygon points="38,14 46,22.5 38,31" fill="${accent}"/><path d="M14 28 L10 38 H18 Z" fill="currentColor"/>`,
    gold_rocket: `<rect x="6" y="16" width="32" height="13" rx="3" fill="currentColor"/><polygon points="38,13 46,22.5 38,32" fill="${accent}"/>`,
    tnt_launcher: `<rect x="8" y="14" width="26" height="18" rx="3" fill="currentColor"/><rect x="14" y="19" width="14" height="8" fill="${accent}"/>`,
    nuke_launcher: `<rect x="4" y="15" width="34" height="16" rx="4" fill="currentColor"/><circle cx="39" cy="23" r="6" fill="${accent}"/>`,
    grenade_launcher: `<rect x="6" y="17" width="32" height="10" rx="2" fill="currentColor"/><circle cx="22" cy="29" r="6" fill="${accent}"/>`,
    minigun: `<rect x="6" y="14" width="18" height="18" rx="3" fill="${accent}"/><rect x="24" y="16" width="20" height="3.5" fill="currentColor"/><rect x="24" y="21" width="20" height="3.5" fill="currentColor"/><rect x="24" y="26" width="20" height="3.5" fill="currentColor"/>`,
    flamethrower: `<rect x="6" y="18" width="26" height="10" rx="3" fill="currentColor"/><path d="M32 23 C36 14 44 16 44 23 C44 30 36 32 32 23 Z" fill="${accent}"/>`,
    plasma_cannon: `<rect x="6" y="15" width="34" height="15" rx="5" fill="currentColor"/><circle cx="38" cy="22.5" r="5.5" fill="${accent}"/>`,
    mortar: `<path d="M12 38 L34 10 L42 18 L20 42 Z" fill="currentColor"/><circle cx="38" cy="14" r="5" fill="${accent}"/>`,
    cluster: `<circle cx="24" cy="24" r="14" fill="currentColor"/><circle cx="19" cy="19" r="3.5" fill="${accent}"/><circle cx="30" cy="20" r="3.5" fill="${accent}"/><circle cx="24" cy="30" r="3.5" fill="${accent}"/>`,
    saw_gun: `<rect x="6" y="18" width="22" height="10" rx="2" fill="currentColor"/><circle cx="34" cy="23" r="10" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="4 3"/>`,
    cryo_cannon: `<rect x="6" y="16" width="32" height="13" rx="4" fill="currentColor"/><polygon points="38,14 46,22.5 38,31" fill="${accent}"/>`,
    bfg: `<rect x="4" y="13" width="36" height="20" rx="6" fill="currentColor"/><circle cx="36" cy="23" r="7" fill="${accent}"/>`,
    pulse_rifle: `<rect x="6" y="17" width="32" height="11" rx="3" fill="currentColor"/><rect x="34" y="19" width="10" height="7" rx="2" fill="${accent}"/>`,
    plasma_pistol: `<path d="M10 18 H34 L40 23 L34 28 H10 Z" fill="currentColor"/><circle cx="32" cy="23" r="4" fill="${accent}"/>`,
    beam_rifle: `<rect x="4" y="17" width="36" height="10" rx="3" fill="currentColor"/><rect x="16" y="20" width="28" height="4" fill="${accent}"/>`,
    tesla: `<rect x="6" y="18" width="26" height="11" rx="3" fill="currentColor"/><path d="M32 23 L38 14 L36 22 L44 16" stroke="${accent}" stroke-width="3" fill="none"/>`,
    blaster: `<rect x="6" y="18" width="30" height="9" rx="2.5" fill="currentColor"/><rect x="36" y="20" width="8" height="5" fill="${accent}"/>`,
    arc_cannon: `<circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="24" cy="24" r="7" fill="${accent}"/>`,
    photon: `<path d="M6 24 L38 12 L44 24 L38 36 Z" fill="currentColor"/><circle cx="36" cy="24" r="4" fill="${accent}"/>`,
    void_gun: `<rect x="6" y="15" width="32" height="15" rx="6" fill="currentColor"/><circle cx="36" cy="22.5" r="6" fill="${accent}"/>`,
    plasma_rifle: `<rect x="5" y="17" width="36" height="10" rx="3" fill="currentColor"/><rect x="20" y="19" width="18" height="6" rx="2" fill="${accent}"/>`,
    sonic: `<path d="M8 18 H22 L38 10 V38 L22 30 H8 Z" fill="currentColor"/><path d="M40 16 Q46 24 40 32" stroke="${accent}" stroke-width="3" fill="none"/>`,
    cyber_pistol: `<rect x="8" y="16" width="32" height="10" rx="2" fill="currentColor"/><path d="M12 26 L9 40 H18 Z" fill="${accent}"/>`,
    gravity_gun: `<rect x="6" y="17" width="24" height="12" rx="3" fill="currentColor"/><path d="M30 14 L42 10 M30 32 L42 36 M30 23 L42 23" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,
    portal_gun: `<path d="M8 18 H32 Q42 18 42 24 Q42 30 32 30 H8 Z" fill="currentColor"/><circle cx="32" cy="24" r="4.5" fill="${accent}"/>`,
    kunai: `<polygon points="44,4 22,18 28,26" fill="currentColor"/><path d="M25 22 L14 33" stroke="${accent}" stroke-width="3"/><circle cx="11" cy="36" r="4" fill="none" stroke="${accent}" stroke-width="2.5"/>`,
    shuriken: `<path d="M24 4 L29 19 L44 24 L29 29 L24 44 L19 29 L4 24 L19 19 Z" fill="currentColor"/><circle cx="24" cy="24" r="4" fill="${accent}"/>`,
    chakram: `<circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="24" cy="24" r="6" fill="none" stroke="${accent}" stroke-width="2"/>`,
    finger_gun: `<rect x="10" y="18" width="26" height="9" rx="4" fill="currentColor"/><circle cx="40" cy="22.5" r="4" fill="${accent}"/>`,
    cards: `<rect x="10" y="10" width="16" height="24" rx="2" transform="rotate(-12 18 22)" fill="currentColor"/><rect x="20" y="12" width="16" height="24" rx="2" transform="rotate(14 28 24)" fill="${accent}"/>`,
    boomerang: `<path d="M10 12 Q24 8 38 14 Q36 28 32 38" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="14" r="2.5" fill="${accent}"/>`,
    zenith_omega: `<defs><linearGradient id="zog" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffd700"/><stop offset="50%" stop-color="#00f5ff"/><stop offset="100%" stop-color="#ff4fd8"/></linearGradient></defs><path d="M44 4 L40 18 L20 36 L12 28 L30 8 Z" fill="url(#zog)" stroke="#fff" stroke-width="1.2"/><path d="M9 22 L26 39" stroke="#ffd700" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="24" r="18" fill="none" stroke="#00f5ff" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="36" cy="12" r="3.5" fill="#fff"/>`,
  };
  return s[shape] || s.sword;
}
