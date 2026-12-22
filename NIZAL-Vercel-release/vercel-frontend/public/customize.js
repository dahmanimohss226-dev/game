import { scaleMapLayout } from "./world-layout.js";

// نِزال — 9 unique maps, 10 character skills, and 100 customizable character skins.

export const MAPS = [
  {
    "id": "sand_arena",
    "name": "الساحة الرملية",
    "desc": "الساحة الكلاسيكية المتوازنة بألوان الصحراء والعنبر.",
    "theme": {
      "floor": "#24291d",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#6c7652",
      "wallTop": "#9b9d78",
      "wallStroke": "#b4b18a",
      "border": "#c4aa70",
      "bg": "#11160f",
      "motifType": "star"
    },
    "walls": [
      [
        1100,
        700,
        200,
        200
      ],
      [
        700,
        450,
        120,
        120
      ],
      [
        1580,
        450,
        120,
        120
      ],
      [
        700,
        1030,
        120,
        120
      ],
      [
        1580,
        1030,
        120,
        120
      ],
      [
        1050,
        250,
        300,
        50
      ],
      [
        1050,
        1300,
        300,
        50
      ],
      [
        350,
        600,
        50,
        400
      ],
      [
        2000,
        600,
        50,
        400
      ],
      [
        250,
        200,
        250,
        50
      ],
      [
        250,
        200,
        50,
        200
      ],
      [
        1900,
        200,
        250,
        50
      ],
      [
        2100,
        200,
        50,
        200
      ],
      [
        250,
        1350,
        250,
        50
      ],
      [
        250,
        1200,
        50,
        200
      ],
      [
        1900,
        1350,
        250,
        50
      ],
      [
        2100,
        1200,
        50,
        200
      ]
    ],
    "pickups": [
      [
        1200,
        520
      ],
      [
        1200,
        1080
      ],
      [
        540,
        800
      ],
      [
        1860,
        800
      ]
    ]
  },
  {
    "id": "ice_citadel",
    "name": "قلعة الجليد",
    "desc": "حصن متجمد بأعمدة بلورية وممرات زرقاء ضيقة.",
    "theme": {
      "floor": "#202923",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#617466",
      "wallTop": "#8b9b89",
      "wallStroke": "#a6b29d",
      "border": "#9caa91",
      "bg": "#101712",
      "motifType": "diamond"
    },
    "walls": [
      [
        1140,
        420,
        120,
        120
      ],
      [
        1140,
        1060,
        120,
        120
      ],
      [
        620,
        740,
        120,
        120
      ],
      [
        1660,
        740,
        120,
        120
      ],
      [
        860,
        540,
        90,
        90
      ],
      [
        1450,
        540,
        90,
        90
      ],
      [
        860,
        970,
        90,
        90
      ],
      [
        1450,
        970,
        90,
        90
      ],
      [
        300,
        300,
        320,
        46
      ],
      [
        1780,
        300,
        320,
        46
      ],
      [
        300,
        1254,
        320,
        46
      ],
      [
        1780,
        1254,
        320,
        46
      ],
      [
        180,
        620,
        46,
        360
      ],
      [
        2174,
        620,
        46,
        360
      ]
    ],
    "pickups": [
      [
        1200,
        800
      ],
      [
        460,
        460
      ],
      [
        1940,
        1140
      ],
      [
        460,
        1140
      ],
      [
        1940,
        460
      ]
    ]
  },
  {
    "id": "volcano_core",
    "name": "فوهة البركان",
    "desc": "صخور بركانية سوداء وحمم مشتعلة في قلب الساحة.",
    "theme": {
      "floor": "#29251d",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#75664e",
      "wallTop": "#9b8b6c",
      "wallStroke": "#b0a17e",
      "border": "#c2a36a",
      "bg": "#17130f",
      "motifType": "crack"
    },
    "walls": [
      [
        1080,
        680,
        240,
        240
      ],
      [
        520,
        340,
        160,
        70
      ],
      [
        1720,
        340,
        160,
        70
      ],
      [
        520,
        1190,
        160,
        70
      ],
      [
        1720,
        1190,
        160,
        70
      ],
      [
        520,
        730,
        80,
        140
      ],
      [
        1800,
        730,
        80,
        140
      ],
      [
        1020,
        260,
        360,
        52
      ],
      [
        1020,
        1288,
        360,
        52
      ],
      [
        800,
        520,
        64,
        180
      ],
      [
        1536,
        520,
        64,
        180
      ],
      [
        800,
        900,
        64,
        180
      ],
      [
        1536,
        900,
        64,
        180
      ]
    ],
    "pickups": [
      [
        1200,
        480
      ],
      [
        1200,
        1120
      ],
      [
        340,
        800
      ],
      [
        2060,
        800
      ]
    ]
  },
  {
    "id": "neon_cyber",
    "name": "المدينة الرقمية",
    "desc": "ممرات نيون مستقبلية سريعة ومليئة بالالتفافات.",
    "theme": {
      "floor": "#1d2524",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#5d7167",
      "wallTop": "#87988b",
      "wallStroke": "#a0ada0",
      "border": "#9cae9d",
      "bg": "#101615",
      "motifType": "grid"
    },
    "walls": [
      [
        420,
        420,
        380,
        48
      ],
      [
        1600,
        420,
        380,
        48
      ],
      [
        420,
        1132,
        380,
        48
      ],
      [
        1600,
        1132,
        380,
        48
      ],
      [
        1176,
        180,
        48,
        340
      ],
      [
        1176,
        1080,
        48,
        340
      ],
      [
        920,
        776,
        560,
        48
      ],
      [
        420,
        620,
        48,
        360
      ],
      [
        1932,
        620,
        48,
        360
      ],
      [
        700,
        620,
        48,
        130
      ],
      [
        1652,
        850,
        48,
        130
      ]
    ],
    "pickups": [
      [
        1200,
        640
      ],
      [
        1200,
        960
      ],
      [
        250,
        800
      ],
      [
        2150,
        800
      ]
    ]
  },
  {
    "id": "emerald_jungle",
    "name": "معبد الغابة",
    "desc": "أعمدة معبد قديم وسط أدغال زمردية كثيفة.",
    "theme": {
      "floor": "#20281f",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#63754d",
      "wallTop": "#91a078",
      "wallStroke": "#a7b58c",
      "border": "#b6a56e",
      "bg": "#11170f",
      "motifType": "leaf"
    },
    "walls": [
      [
        360,
        360,
        110,
        110
      ],
      [
        820,
        360,
        110,
        110
      ],
      [
        1470,
        360,
        110,
        110
      ],
      [
        1930,
        360,
        110,
        110
      ],
      [
        360,
        1130,
        110,
        110
      ],
      [
        820,
        1130,
        110,
        110
      ],
      [
        1470,
        1130,
        110,
        110
      ],
      [
        1930,
        1130,
        110,
        110
      ],
      [
        620,
        745,
        110,
        110
      ],
      [
        1145,
        745,
        110,
        110
      ],
      [
        1670,
        745,
        110,
        110
      ],
      [
        1145,
        220,
        110,
        110
      ],
      [
        1145,
        1270,
        110,
        110
      ]
    ],
    "pickups": [
      [
        1000,
        800
      ],
      [
        1400,
        800
      ],
      [
        1200,
        520
      ],
      [
        1200,
        1080
      ]
    ]
  },
  {
    "id": "sky_fortress",
    "name": "حصن السماء",
    "desc": "ساحة مفتوحة عالية الإيقاع مع قلاع ذهبية في الأطراف.",
    "theme": {
      "floor": "#24272a",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#6d7775",
      "wallTop": "#929c99",
      "wallStroke": "#adb4aa",
      "border": "#b6ad8a",
      "bg": "#141719",
      "motifType": "ring"
    },
    "walls": [
      [
        1050,
        750,
        300,
        100
      ],
      [
        450,
        260,
        160,
        160
      ],
      [
        1790,
        260,
        160,
        160
      ],
      [
        450,
        1180,
        160,
        160
      ],
      [
        1790,
        1180,
        160,
        160
      ],
      [
        240,
        740,
        150,
        120
      ],
      [
        2010,
        740,
        150,
        120
      ]
    ],
    "pickups": [
      [
        1200,
        420
      ],
      [
        1200,
        1180
      ],
      [
        720,
        800
      ],
      [
        1680,
        800
      ]
    ]
  },
  {
    "id": "toxic_factory",
    "name": "مصنع السموم",
    "desc": "مخابئ صناعية رمادية تحيط بأحواض كيميائية خضراء.",
    "theme": {
      "floor": "#252820",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#6e7650",
      "wallTop": "#969a73",
      "wallStroke": "#adb18a",
      "border": "#c0aa70",
      "bg": "#15170f",
      "motifType": "hazard"
    },
    "walls": [
      [
        300,
        460,
        280,
        80
      ],
      [
        300,
        1060,
        280,
        80
      ],
      [
        1820,
        460,
        280,
        80
      ],
      [
        1820,
        1060,
        280,
        80
      ],
      [
        780,
        240,
        80,
        360
      ],
      [
        1540,
        240,
        80,
        360
      ],
      [
        780,
        1000,
        80,
        360
      ],
      [
        1540,
        1000,
        80,
        360
      ],
      [
        1080,
        720,
        240,
        160
      ]
    ],
    "pickups": [
      [
        580,
        800
      ],
      [
        1820,
        800
      ],
      [
        1200,
        360
      ],
      [
        1200,
        1240
      ]
    ]
  },
  {
    "id": "void_rift",
    "name": "صدع الفراغ",
    "desc": "فضاء أرجواني غامض بجزر حجرية عائمة وزوايا خدّاعة.",
    "theme": {
      "floor": "#202322",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#5e6d60",
      "wallTop": "#879487",
      "wallStroke": "#a2ac9e",
      "border": "#a9a77d",
      "bg": "#111513",
      "motifType": "hex"
    },
    "walls": [
      [
        1120,
        560,
        160,
        70
      ],
      [
        1120,
        970,
        160,
        70
      ],
      [
        680,
        340,
        220,
        60
      ],
      [
        1500,
        1200,
        220,
        60
      ],
      [
        1500,
        340,
        220,
        60
      ],
      [
        680,
        1200,
        220,
        60
      ],
      [
        360,
        680,
        180,
        60
      ],
      [
        1860,
        860,
        180,
        60
      ],
      [
        860,
        740,
        90,
        120
      ],
      [
        1450,
        740,
        90,
        120
      ]
    ],
    "pickups": [
      [
        1200,
        800
      ],
      [
        340,
        320
      ],
      [
        2060,
        1280
      ],
      [
        2060,
        320
      ],
      [
        340,
        1280
      ]
    ]
  },
  {
    "id": "pharaoh_tomb",
    "name": "مقبرة الفرعون",
    "desc": "أروقة ملكية زرقاء وذهبية تقود إلى غرفة الكنز.",
    "theme": {
      "floor": "#29271f",
      "grid": "rgba(220,225,205,0.055)",
      "motif": "rgba(196,170,112,0.085)",
      "wall": "#796b50",
      "wallTop": "#a09170",
      "wallStroke": "#b6a581",
      "border": "#c7ad73",
      "bg": "#17140f",
      "motifType": "pyramid"
    },
    "walls": [
      [
        920,
        560,
        200,
        48
      ],
      [
        1280,
        560,
        200,
        48
      ],
      [
        920,
        992,
        200,
        48
      ],
      [
        1280,
        992,
        200,
        48
      ],
      [
        920,
        560,
        48,
        170
      ],
      [
        1432,
        560,
        48,
        170
      ],
      [
        920,
        870,
        48,
        170
      ],
      [
        1432,
        870,
        48,
        170
      ],
      [
        360,
        280,
        240,
        60
      ],
      [
        1800,
        280,
        240,
        60
      ],
      [
        360,
        1260,
        240,
        60
      ],
      [
        1800,
        1260,
        240,
        60
      ],
      [
        360,
        640,
        60,
        320
      ],
      [
        1980,
        640,
        60,
        320
      ]
    ],
    "pickups": [
      [
        1200,
        800
      ],
      [
        640,
        800
      ],
      [
        1760,
        800
      ],
      [
        1200,
        260
      ],
      [
        1200,
        1340
      ]
    ]
  }
];
for (const map of MAPS) Object.assign(map, scaleMapLayout(map));

export const MAP_BY_ID = Object.fromEntries(MAPS.map((m) => [m.id, m]));

export const SKILLS = [
  {
    "id": "speed_boost",
    "name": "سرعة البرق",
    "cd": 8.0,
    "dur": 3.0,
    "color": "#38bdf8",
    "icon": "⚡",
    "desc": "يزيد سرعة حركتك بنسبة +65% لمدة 3 ثوانٍ."
  },
  {
    "id": "jump_leap",
    "name": "القفزة الخارقة",
    "cd": 6.0,
    "dur": 0.35,
    "color": "#f59e0b",
    "icon": "🦘",
    "desc": "تقفز مسافة بعيدة متجاوزاً الجدران مع صدمة عند الهبوط."
  },
  {
    "id": "invisibility",
    "name": "الاختفاء الشبحـي",
    "cd": 12.0,
    "dur": 3.2,
    "color": "#c084fc",
    "icon": "👻",
    "desc": "تصبح غير مرئي للأعداء والبوتات (ينتهي عند الهجوم)."
  },
  {
    "id": "shield_dome",
    "name": "الدرع الحصين",
    "cd": 11.0,
    "dur": 2.5,
    "color": "#67e8f9",
    "icon": "🛡️",
    "desc": "يمنحك درعاً يمنع كل الضرر لمدة 2.5 ثانية."
  },
  {
    "id": "heal_pulse",
    "name": "نبضة الشفاء",
    "cd": 13.0,
    "dur": 0.2,
    "color": "#4ade80",
    "icon": "💚",
    "desc": "تستعيد +45 نقطة صحة فوراً مع هالة علاجية."
  },
  {
    "id": "blink_dash",
    "name": "الانتقال الفوري",
    "cd": 7.0,
    "dur": 0.1,
    "color": "#f472b6",
    "icon": "🌀",
    "desc": "تنتقل لحظياً للأمام في اتجاه التصويب مخترقاً الجدران."
  },
  {
    "id": "rage_aura",
    "name": "غضب المحارب",
    "cd": 12.0,
    "dur": 3.5,
    "color": "#ef4444",
    "icon": "🔥",
    "desc": "يزيد ضرر هجماتك +55% وسرعة الإطلاق لمدة 3.5 ثوانٍ."
  },
  {
    "id": "shockwave",
    "name": "موجة الصدمة",
    "cd": 9.0,
    "dur": 0.2,
    "color": "#fb923c",
    "icon": "💥",
    "desc": "تفجير حولك يدفع الأعداء للخلف ويلحق 26 ضرراً + دوار."
  },
  {
    "id": "freeze_nova",
    "name": "انفجار الصقيع",
    "cd": 10.0,
    "dur": 0.2,
    "color": "#7dd3fc",
    "icon": "❄️",
    "desc": "يجمد ويُبطئ كل خصم قريب منك بشدة لمدة 2.8 ثانية."
  },
  {
    "id": "vampire_drain",
    "name": "امتصاص الحياة",
    "cd": 11.0,
    "dur": 0.2,
    "color": "#dc2626",
    "icon": "🩸",
    "desc": "يمتص 18 صحة من كل عدو قريب ويُشفيك فوراً."
  }
];
export const SKILL_ORDER = SKILLS.map((s) => s.id);
export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));

export const SKIN_CATEGORIES = [
  { id: "all", label: "الكل (100)" },
  { id: "geo", label: "هندسي" },
  { id: "armor", label: "دروع" },
  { id: "hero", label: "أبطال" },
  { id: "beast", label: "وحوش" },
  { id: "cyber", label: "آلي" },
  { id: "mythic", label: "خارق Ω" },
];

export const SKINS = [
  {
    "id": "skin_001",
    "name": "كروي كلاسيكي",
    "cat": "geo",
    "body": "circle",
    "deco": "none",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_002",
    "name": "كروي التاج",
    "cat": "geo",
    "body": "circle",
    "deco": "crown",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_003",
    "name": "كروي القرون",
    "cat": "geo",
    "body": "circle",
    "deco": "horns",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_004",
    "name": "كروي الهالة",
    "cat": "geo",
    "body": "circle",
    "deco": "halo",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_005",
    "name": "كروي النظّارة",
    "cat": "geo",
    "body": "circle",
    "deco": "visor",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_006",
    "name": "كروي أذني قط",
    "cat": "geo",
    "body": "circle",
    "deco": "cat_ears",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_007",
    "name": "كروي هوائيات",
    "cat": "geo",
    "body": "circle",
    "deco": "antennae",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_008",
    "name": "كروي أشواك",
    "cat": "geo",
    "body": "circle",
    "deco": "spikes",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_009",
    "name": "كروي أجنحة",
    "cat": "geo",
    "body": "circle",
    "deco": "wings",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_010",
    "name": "كروي وشاح",
    "cat": "geo",
    "body": "circle",
    "deco": "scarf",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_011",
    "name": "مكعّب كلاسيكي",
    "cat": "geo",
    "body": "square",
    "deco": "none",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_012",
    "name": "مكعّب التاج",
    "cat": "geo",
    "body": "square",
    "deco": "crown",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_013",
    "name": "مكعّب القرون",
    "cat": "geo",
    "body": "square",
    "deco": "horns",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_014",
    "name": "مكعّب الهالة",
    "cat": "geo",
    "body": "square",
    "deco": "halo",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_015",
    "name": "مكعّب النظّارة",
    "cat": "geo",
    "body": "square",
    "deco": "visor",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_016",
    "name": "مكعّب أذني قط",
    "cat": "geo",
    "body": "square",
    "deco": "cat_ears",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_017",
    "name": "مكعّب هوائيات",
    "cat": "geo",
    "body": "square",
    "deco": "antennae",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_018",
    "name": "مكعّب أشواك",
    "cat": "geo",
    "body": "square",
    "deco": "spikes",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_019",
    "name": "مكعّب أجنحة",
    "cat": "geo",
    "body": "square",
    "deco": "wings",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_020",
    "name": "مكعّب وشاح",
    "cat": "geo",
    "body": "square",
    "deco": "scarf",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_021",
    "name": "معيّن كلاسيكي",
    "cat": "geo",
    "body": "diamond",
    "deco": "none",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_022",
    "name": "معيّن التاج",
    "cat": "geo",
    "body": "diamond",
    "deco": "crown",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_023",
    "name": "معيّن القرون",
    "cat": "geo",
    "body": "diamond",
    "deco": "horns",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_024",
    "name": "معيّن الهالة",
    "cat": "geo",
    "body": "diamond",
    "deco": "halo",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_025",
    "name": "معيّن النظّارة",
    "cat": "geo",
    "body": "diamond",
    "deco": "visor",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_026",
    "name": "معيّن أذني قط",
    "cat": "geo",
    "body": "diamond",
    "deco": "cat_ears",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_027",
    "name": "معيّن هوائيات",
    "cat": "geo",
    "body": "diamond",
    "deco": "antennae",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_028",
    "name": "معيّن أشواك",
    "cat": "geo",
    "body": "diamond",
    "deco": "spikes",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_029",
    "name": "معيّن أجنحة",
    "cat": "geo",
    "body": "diamond",
    "deco": "wings",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_030",
    "name": "معيّن وشاح",
    "cat": "geo",
    "body": "diamond",
    "deco": "scarf",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_031",
    "name": "سداسي كلاسيكي",
    "cat": "armor",
    "body": "hexagon",
    "deco": "none",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_032",
    "name": "سداسي التاج",
    "cat": "armor",
    "body": "hexagon",
    "deco": "crown",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_033",
    "name": "سداسي القرون",
    "cat": "armor",
    "body": "hexagon",
    "deco": "horns",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_034",
    "name": "سداسي الهالة",
    "cat": "armor",
    "body": "hexagon",
    "deco": "halo",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_035",
    "name": "سداسي النظّارة",
    "cat": "armor",
    "body": "hexagon",
    "deco": "visor",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_036",
    "name": "سداسي أذني قط",
    "cat": "armor",
    "body": "hexagon",
    "deco": "cat_ears",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_037",
    "name": "سداسي هوائيات",
    "cat": "armor",
    "body": "hexagon",
    "deco": "antennae",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_038",
    "name": "سداسي أشواك",
    "cat": "armor",
    "body": "hexagon",
    "deco": "spikes",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_039",
    "name": "سداسي أجنحة",
    "cat": "armor",
    "body": "hexagon",
    "deco": "wings",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_040",
    "name": "سداسي وشاح",
    "cat": "armor",
    "body": "hexagon",
    "deco": "scarf",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_041",
    "name": "مثمّن كلاسيكي",
    "cat": "armor",
    "body": "octagon",
    "deco": "none",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_042",
    "name": "مثمّن التاج",
    "cat": "armor",
    "body": "octagon",
    "deco": "crown",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_043",
    "name": "مثمّن القرون",
    "cat": "armor",
    "body": "octagon",
    "deco": "horns",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_044",
    "name": "مثمّن الهالة",
    "cat": "armor",
    "body": "octagon",
    "deco": "halo",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_045",
    "name": "مثمّن النظّارة",
    "cat": "armor",
    "body": "octagon",
    "deco": "visor",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_046",
    "name": "مثمّن أذني قط",
    "cat": "armor",
    "body": "octagon",
    "deco": "cat_ears",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_047",
    "name": "مثمّن هوائيات",
    "cat": "armor",
    "body": "octagon",
    "deco": "antennae",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_048",
    "name": "مثمّن أشواك",
    "cat": "armor",
    "body": "octagon",
    "deco": "spikes",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_049",
    "name": "مثمّن أجنحة",
    "cat": "armor",
    "body": "octagon",
    "deco": "wings",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_050",
    "name": "مثمّن وشاح",
    "cat": "armor",
    "body": "octagon",
    "deco": "scarf",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_051",
    "name": "نجمي كلاسيكي",
    "cat": "hero",
    "body": "star",
    "deco": "none",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_052",
    "name": "نجمي التاج",
    "cat": "hero",
    "body": "star",
    "deco": "crown",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_053",
    "name": "نجمي القرون",
    "cat": "hero",
    "body": "star",
    "deco": "horns",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_054",
    "name": "نجمي الهالة",
    "cat": "hero",
    "body": "star",
    "deco": "halo",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_055",
    "name": "نجمي النظّارة",
    "cat": "hero",
    "body": "star",
    "deco": "visor",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_056",
    "name": "نجمي أذني قط",
    "cat": "hero",
    "body": "star",
    "deco": "cat_ears",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_057",
    "name": "نجمي هوائيات",
    "cat": "hero",
    "body": "star",
    "deco": "antennae",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_058",
    "name": "نجمي أشواك",
    "cat": "hero",
    "body": "star",
    "deco": "spikes",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_059",
    "name": "نجمي أجنحة",
    "cat": "hero",
    "body": "star",
    "deco": "wings",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_060",
    "name": "نجمي وشاح",
    "cat": "hero",
    "body": "star",
    "deco": "scarf",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_061",
    "name": "درعي كلاسيكي",
    "cat": "hero",
    "body": "shield",
    "deco": "none",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_062",
    "name": "درعي التاج",
    "cat": "hero",
    "body": "shield",
    "deco": "crown",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_063",
    "name": "درعي القرون",
    "cat": "hero",
    "body": "shield",
    "deco": "horns",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_064",
    "name": "درعي الهالة",
    "cat": "hero",
    "body": "shield",
    "deco": "halo",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_065",
    "name": "درعي النظّارة",
    "cat": "hero",
    "body": "shield",
    "deco": "visor",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_066",
    "name": "درعي أذني قط",
    "cat": "hero",
    "body": "shield",
    "deco": "cat_ears",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_067",
    "name": "درعي هوائيات",
    "cat": "hero",
    "body": "shield",
    "deco": "antennae",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_068",
    "name": "درعي أشواك",
    "cat": "hero",
    "body": "shield",
    "deco": "spikes",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_069",
    "name": "درعي أجنحة",
    "cat": "hero",
    "body": "shield",
    "deco": "wings",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_070",
    "name": "درعي وشاح",
    "cat": "hero",
    "body": "shield",
    "deco": "scarf",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_071",
    "name": "مثلث كلاسيكي",
    "cat": "beast",
    "body": "triangle",
    "deco": "none",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_072",
    "name": "مثلث التاج",
    "cat": "beast",
    "body": "triangle",
    "deco": "crown",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_073",
    "name": "مثلث القرون",
    "cat": "beast",
    "body": "triangle",
    "deco": "horns",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_074",
    "name": "مثلث الهالة",
    "cat": "beast",
    "body": "triangle",
    "deco": "halo",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_075",
    "name": "مثلث النظّارة",
    "cat": "beast",
    "body": "triangle",
    "deco": "visor",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_076",
    "name": "مثلث أذني قط",
    "cat": "beast",
    "body": "triangle",
    "deco": "cat_ears",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_077",
    "name": "مثلث هوائيات",
    "cat": "beast",
    "body": "triangle",
    "deco": "antennae",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_078",
    "name": "مثلث أشواك",
    "cat": "beast",
    "body": "triangle",
    "deco": "spikes",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_079",
    "name": "مثلث أجنحة",
    "cat": "beast",
    "body": "triangle",
    "deco": "wings",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_080",
    "name": "مثلث وشاح",
    "cat": "beast",
    "body": "triangle",
    "deco": "scarf",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_081",
    "name": "هلامي كلاسيكي",
    "cat": "beast",
    "body": "blob",
    "deco": "none",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_082",
    "name": "هلامي التاج",
    "cat": "beast",
    "body": "blob",
    "deco": "crown",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_083",
    "name": "هلامي القرون",
    "cat": "beast",
    "body": "blob",
    "deco": "horns",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_084",
    "name": "هلامي الهالة",
    "cat": "beast",
    "body": "blob",
    "deco": "halo",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_085",
    "name": "هلامي النظّارة",
    "cat": "beast",
    "body": "blob",
    "deco": "visor",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_086",
    "name": "هلامي أذني قط",
    "cat": "beast",
    "body": "blob",
    "deco": "cat_ears",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_087",
    "name": "هلامي هوائيات",
    "cat": "beast",
    "body": "blob",
    "deco": "antennae",
    "primary": "#ec4899",
    "secondary": "#fbcfe8"
  },
  {
    "id": "skin_088",
    "name": "هلامي أشواك",
    "cat": "beast",
    "body": "blob",
    "deco": "spikes",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_089",
    "name": "هلامي أجنحة",
    "cat": "beast",
    "body": "blob",
    "deco": "wings",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_090",
    "name": "هلامي وشاح",
    "cat": "beast",
    "body": "blob",
    "deco": "scarf",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_091",
    "name": "ميكانيكي كلاسيكي",
    "cat": "cyber",
    "body": "gear",
    "deco": "none",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  },
  {
    "id": "skin_092",
    "name": "ميكانيكي التاج",
    "cat": "cyber",
    "body": "gear",
    "deco": "crown",
    "primary": "#38bdf8",
    "secondary": "#e0f2fe"
  },
  {
    "id": "skin_093",
    "name": "ميكانيكي القرون",
    "cat": "cyber",
    "body": "gear",
    "deco": "horns",
    "primary": "#f97316",
    "secondary": "#fed7aa"
  },
  {
    "id": "skin_094",
    "name": "ميكانيكي الهالة",
    "cat": "cyber",
    "body": "gear",
    "deco": "halo",
    "primary": "#94a3b8",
    "secondary": "#f8fafc"
  },
  {
    "id": "skin_095",
    "name": "ميكانيكي النظّارة",
    "cat": "cyber",
    "body": "gear",
    "deco": "visor",
    "primary": "#e0393e",
    "secondary": "#fca5a5"
  },
  {
    "id": "skin_096",
    "name": "ميكانيكي أذني قط",
    "cat": "cyber",
    "body": "gear",
    "deco": "cat_ears",
    "primary": "#a855f7",
    "secondary": "#f3e8ff"
  },
  {
    "id": "skin_097",
    "name": "ميكانيكي هوائيات",
    "cat": "cyber",
    "body": "gear",
    "deco": "antennae",
    "primary": "#14b8a6",
    "secondary": "#ccfbf1"
  },
  {
    "id": "skin_098",
    "name": "ميكانيكي أشواك",
    "cat": "cyber",
    "body": "gear",
    "deco": "spikes",
    "primary": "#f0a830",
    "secondary": "#fef3c7"
  },
  {
    "id": "skin_099",
    "name": "ميكانيكي أجنحة",
    "cat": "cyber",
    "body": "gear",
    "deco": "wings",
    "primary": "#22c55e",
    "secondary": "#bbf7d0"
  },
  {
    "id": "skin_100",
    "name": "كيان أوميغا Ω",
    "cat": "mythic",
    "body": "gear",
    "deco": "scarf",
    "primary": "#ffd700",
    "secondary": "#00f5ff"
  }
];
export const SKIN_ORDER = SKINS.map((s) => s.id);
export const SKIN_BY_ID = Object.fromEntries(SKINS.map((s) => [s.id, s]));

// Draw a character body + accessory in Canvas 2D around origin (0,0) with radius R.
export function drawSkinBody(ctx, skin, R, fillColor, t = 0) {
  const body = skin?.body || "circle";
  const deco = skin?.deco || "none";
  const primary = fillColor || skin?.primary || "#f0a830";
  const accent = skin?.secondary || "#fef3c7";

  // Accessories BEHIND body
  if (deco === "wings") {
    const flap = Math.sin(t / 120) * 0.14;
    ctx.save();
    ctx.fillStyle = accent;
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.scale(1, s);
      ctx.rotate(flap);
      ctx.beginPath();
      ctx.moveTo(-R * 0.3, R * 0.5);
      ctx.quadraticCurveTo(-R * 1.15, R * 1.3, -R * 0.2, R * 1.55);
      ctx.quadraticCurveTo(R * 0.15, R * 1.05, 0, R * 0.5);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  } else if (deco === "scarf") {
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-R * 0.5, 0);
    ctx.quadraticCurveTo(-R * 1.2, Math.sin(t / 140) * 8, -R * 1.55, Math.sin(t / 140 + 1) * 10);
    ctx.stroke();
    ctx.restore();
  }

  // Body shape
  ctx.fillStyle = primary;
  ctx.beginPath();
  if (body === "square") {
    const s = R * 0.92;
    ctx.roundRect(-s, -s, s * 2, s * 2, 7);
  } else if (body === "diamond") {
    ctx.moveTo(R * 1.15, 0);
    ctx.lineTo(0, R * 1.05);
    ctx.lineTo(-R * 1.15, 0);
    ctx.lineTo(0, -R * 1.05);
    ctx.closePath();
  } else if (body === "hexagon" || body === "octagon") {
    const n = body === "hexagon" ? 6 : 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const x = Math.cos(a) * R * 1.04;
      const y = Math.sin(a) * R * 1.04;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  } else if (body === "star") {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rad = i % 2 === 0 ? R * 1.15 : R * 0.68;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  } else if (body === "shield") {
    ctx.moveTo(R * 1.1, 0);
    ctx.quadraticCurveTo(R * 0.6, R * 1.05, -R * 0.9, R * 0.85);
    ctx.lineTo(-R * 0.9, -R * 0.85);
    ctx.quadraticCurveTo(R * 0.6, -R * 1.05, R * 1.1, 0);
    ctx.closePath();
  } else if (body === "triangle") {
    ctx.moveTo(R * 1.2, 0);
    ctx.lineTo(-R * 0.9, R * 0.95);
    ctx.lineTo(-R * 0.9, -R * 0.95);
    ctx.closePath();
  } else if (body === "blob") {
    const w = 1 + Math.sin(t / 150) * 0.06;
    ctx.ellipse(0, 0, R * w, R * (2 - w), 0, 0, Math.PI * 2);
  } else if (body === "gear") {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rad = i % 2 === 0 ? R * 1.12 : R * 0.86;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  } else {
    ctx.arc(0, 0, R, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.48)";
  ctx.stroke();

  // Shade the selected silhouette while preserving its outline.
  ctx.save();
  ctx.clip();
  const shade = ctx.createLinearGradient(-R, -R, R, R);
  shade.addColorStop(0, "rgba(255,255,255,.26)");
  shade.addColorStop(.5, "rgba(255,255,255,0)");
  shade.addColorStop(1, "rgba(0,0,0,.28)");
  ctx.fillStyle = shade;
  ctx.fillRect(-R * 1.3, -R * 1.3, R * 2.6, R * 2.6);
  ctx.restore();

  // Accessories ON TOP / FRONT
  if (deco === "crown") {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(-4, -R * 0.55);
    ctx.lineTo(-10, -R * 1.15);
    ctx.lineTo(0, -R * 0.9);
    ctx.lineTo(10, -R * 1.15);
    ctx.lineTo(4, -R * 0.55);
    ctx.closePath();
    ctx.fill();
  } else if (deco === "horns") {
    ctx.fillStyle = accent;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(R * 0.2, s * R * 0.65);
      ctx.lineTo(R * 0.85, s * R * 1.12);
      ctx.lineTo(-R * 0.1, s * R * 0.92);
      ctx.closePath();
      ctx.fill();
    }
  } else if (deco === "cat_ears") {
    ctx.fillStyle = accent;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, s * R * 0.6);
      ctx.lineTo(R * 0.2, s * R * 1.25);
      ctx.lineTo(-R * 0.45, s * R * 0.85);
      ctx.closePath();
      ctx.fill();
    }
  } else if (deco === "halo") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-R * 0.15, 0, R * 0.65, R * 1.18, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (deco === "visor") {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(R * 0.18, -R * 0.55, R * 0.45, R * 1.1, 4);
    ctx.fill();
  } else if (deco === "antennae") {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, s * R * 0.6);
      ctx.lineTo(R * 0.5, s * R * 1.2);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(R * 0.5, s * R * 1.2, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (deco === "spikes") {
    ctx.fillStyle = accent;
    for (const a of [-2.4, -1.8, 1.8, 2.4]) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a - 0.18) * R * 0.9, Math.sin(a - 0.18) * R * 0.9);
      ctx.lineTo(Math.cos(a) * R * 1.38, Math.sin(a) * R * 1.38);
      ctx.lineTo(Math.cos(a + 0.18) * R * 0.9, Math.sin(a + 0.18) * R * 0.9);
      ctx.closePath();
      ctx.fill();
    }
  }
}

// Compact SVG preview for the character skin picker cards.
export function skinIconSvg(skin) {
  const p = skin.primary;
  const s = skin.secondary;
  let b = `<circle cx="24" cy="24" r="14" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  if (skin.body === "square") b = `<rect x="10" y="10" width="28" height="28" rx="6" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "diamond") b = `<polygon points="24,7 41,24 24,41 7,24" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "hexagon") b = `<polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "octagon") b = `<polygon points="18,8 30,8 40,18 40,30 30,40 18,40 8,30 8,18" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "star") b = `<polygon points="24,6 29,17 41,18 32,27 34,39 24,33 14,39 16,27 7,18 19,17" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "shield") b = `<path d="M24 7 L38 13 V25 C38 34 31 39 24 42 C17 39 10 34 10 25 V13 Z" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "triangle") b = `<polygon points="24,8 40,37 8,37" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "blob") b = `<ellipse cx="24" cy="25" rx="15" ry="13" fill="${p}" stroke="#000" stroke-opacity=".45" stroke-width="2"/>`;
  else if (skin.body === "gear") b = `<circle cx="24" cy="24" r="13" fill="${p}" stroke="${s}" stroke-width="4" stroke-dasharray="5 3"/>`;

  let d = "";
  if (skin.deco === "crown") d = `<path d="M16 12 L19 5 L24 10 L29 5 L32 12 Z" fill="${s}"/>`;
  else if (skin.deco === "horns") d = `<path d="M14 14 L8 5 L18 10 M34 14 L40 5 L30 10" fill="${s}"/>`;
  else if (skin.deco === "cat_ears") d = `<path d="M13 15 L15 5 L21 12 M35 15 L33 5 L27 12" fill="${s}"/>`;
  else if (skin.deco === "halo") d = `<ellipse cx="24" cy="7" rx="10" ry="3" fill="none" stroke="${s}" stroke-width="2.5"/>`;
  else if (skin.deco === "visor") d = `<rect x="14" y="19" width="20" height="7" rx="3" fill="${s}"/>`;
  else if (skin.deco === "antennae") d = `<path d="M18 12 L13 4 M30 12 L35 4" stroke="${s}" stroke-width="2.2"/><circle cx="13" cy="4" r="2.2" fill="${s}"/><circle cx="35" cy="4" r="2.2" fill="${s}"/>`;
  else if (skin.deco === "spikes") d = `<path d="M10 14 L5 10 M38 14 L43 10 M10 34 L5 38 M38 34 L43 38" stroke="${s}" stroke-width="3" stroke-linecap="round"/>`;
  else if (skin.deco === "wings") d = `<path d="M10 24 L2 16 L6 30 Z M38 24 L46 16 L42 30 Z" fill="${s}"/>`;
  else if (skin.deco === "scarf") d = `<path d="M12 31 Q24 36 36 31 L42 39" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round"/>`;

  const eyes = skin.deco === "visor" ? "" : `<circle cx="19" cy="23" r="2.4" fill="#120d0a"/><circle cx="29" cy="23" r="2.4" fill="#120d0a"/>`;
  return `${d}${b}${eyes}`;
}
