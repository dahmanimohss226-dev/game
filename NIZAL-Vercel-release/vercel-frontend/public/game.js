import { GAME_SOCKET_URL } from "./hosting-config.js";
// نِزال — browser client: 120 weapons · 9 maps · 10 skills · 100 character skins.
import { ORDER, CATEGORIES, RARITY_META, WEAPONS, weaponIconSvg } from "./weapons.js";
import { WORLD_WIDTH, WORLD_HEIGHT } from "./world-layout.js";
import { makeTerrainPattern, drawTerrainStructure, drawTerrainMarkings, terrainFloor } from "./terrain-art.js";
import { drawOperator } from "./operator-art.js";
import { drawPropBase, drawProp, drawCanopy } from "./world-art.js";
import { createSpace } from "./world-physics.js";
import { projectMovement } from "./movement-preview.js";
import { advanceOperatorMotion } from "./operator-motion.js";
import { settings, initStudio, updateOperator, recordSession, setStudioMuted } from "./studio.js";
import {
  MAPS, MAP_BY_ID, SKILLS, SKILL_ORDER, SKILL_BY_ID,
  SKIN_CATEGORIES, SKINS, skinIconSvg,
} from "./customize.js";

const STAT_LABELS = ["القوة", "الإيقاع", "المدى"];
const INTERP = 0.1;
const DEFAULT_WEAPON = "master_blade";
const ULTIMATE_WEAPON = "zenith_omega";
const DEFAULT_MAP = "sand_arena";
const DEFAULT_SKILL = "speed_boost";

const $ = (id) => document.getElementById(id);
const canvas = $("game");
const ctx = canvas.getContext("2d");
const ui = {
  lobby: $("lobby"),
  lobbySummary: $("lobbySummary"),
  online: $("online"),
  form: $("joinForm"),
  name: $("name"),
  grid: $("weaponGrid"),
  weaponCount: $("weaponCount"),
  catTabs: $("categoryTabs"),
  search: $("weaponSearch"),
  preview: $("selectedPreview"),
  pickUltimate: $("pickUltimateBtn"),
  pickRandom: $("pickRandomBtn"),
  mapGrid: $("mapGrid"),
  pickRandomMap: $("pickRandomMapBtn"),
  skillGrid: $("skillGrid"),
  pickRandomSkill: $("pickRandomSkillBtn"),
  skinGrid: $("skinGrid"),
  skinCount: $("skinCount"),
  skinCatTabs: $("skinCatTabs"),
  skinSearch: $("skinSearch"),
  skinColorPicker: $("skinColorPicker"),
  resetSkinColor: $("resetSkinColorBtn"),
  pickRandomSkin: $("pickRandomSkinBtn"),
  joinBtn: $("joinBtn"),
  note: $("formNote"),
  hud: $("hud"),
  hudMapSelect: $("hudMapSelect"),
  board: $("scoreboard"),
  feed: $("feed"),
  hudOnline: $("hudOnline"),
  ping: $("ping"),
  chip: $("weaponChip"),
  hpFill: $("hpFill"),
  hpText: $("hpText"),
  dashFill: $("dashFill"),
  skillFill: $("skillFill"),
  skillLabel: $("skillLabel"),
  banner: $("banner"),
  mute: $("muteBtn"),
  leave: $("leaveBtn"),
  dashBtn: $("dashBtn"),
  skillBtn: $("skillBtn"),
  fireBtn: $("fireBtn"),
  gamepadBadge: $("gamepadBadge"),
  hudGamepad: $("hudGamepad"),
  rotatePrompt: $("rotatePrompt"),
  dismissRotateBtn: $("dismissRotateBtn"),
  death: $("death"),
  killedBy: $("killedBy"),
  respawnIn: $("respawnIn"),
  deathWeapons: $("deathWeapons"),
  deathSearch: $("deathSearch"),
  deathUltimate: $("deathUltimateBtn"),
  deathRandom: $("deathRandomBtn"),
  conn: $("conn"),
};

// ------------------------------------------------------------------ state
let ws = null;
let world = null;
let movementSpace = null, localProjection = null;
let myId = null;
let wantJoin = null;

let selected = localStorage.getItem("nizal.weapon");
if (!WEAPONS[selected]) selected = DEFAULT_WEAPON;
let selectedMap = localStorage.getItem("nizal.map");
if (!MAP_BY_ID[selectedMap]) selectedMap = DEFAULT_MAP;
let selectedSkill = localStorage.getItem("nizal.skill");
if (!SKILL_BY_ID[selectedSkill]) selectedSkill = DEFAULT_SKILL;
let selectedSkin = parseInt(localStorage.getItem("nizal.skin") || "0", 10);
if (!Number.isFinite(selectedSkin) || selectedSkin < 0 || selectedSkin >= SKINS.length) selectedSkin = 0;
let customColor = localStorage.getItem("nizal.color") || "";

let activeCat = "all";
let searchQuery = "";
let deathSearchQuery = "";
let activeSkinCat = "all";
let skinSearchQuery = "";

ui.name.value = localStorage.getItem("nizal.name") || "";
if (customColor) ui.skinColorPicker.value = customColor;
else ui.skinColorPicker.value = SKINS[selectedSkin]?.primary || "#f0a830";

const roster = new Map();
let humans = 0;
let snapshots = [];
let offset = null;
let pendingEvents = [];
let view = { players: new Map(), bullets: [], pickups: [] };
let reconnectDelay = 0;
let reconnectTimer = null;
let pageHidden = document.hidden;
let pingMs = null;
let deadUntil = 0;
let dashReadyAt = 0;
let skillReadyAt = 0;
let lastMe = { x: WORLD_WIDTH / 2, y: WORLD_HEIGHT / 2 };
let shake = 0;
let hurtFlash = 0;
let muted = localStorage.getItem("nizal.muted") === "1";

let activeMapId = selectedMap;
let floorPattern = null;
let floorPatternMapId = null;

// ------------------------------------------------------------------ main lobby tabs
for (const tab of document.querySelectorAll(".main-tab")) {
  tab.id = `tab-${tab.dataset.tab}`;
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", `pane-${tab.dataset.tab}`);
  tab.setAttribute("aria-selected", String(tab.classList.contains("active")));
  tab.tabIndex = tab.classList.contains("active") ? 0 : -1;
  const pane = document.querySelector(`.tab-pane[data-pane="${tab.dataset.tab}"]`);
  if (pane) {
    pane.id = `pane-${tab.dataset.tab}`;
    pane.setAttribute("role", "tabpanel");
    pane.setAttribute("aria-labelledby", tab.id);
  }
  tab.addEventListener("click", () => {
    const id = tab.dataset.tab;
    for (const t of document.querySelectorAll(".main-tab")) {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
      t.tabIndex = t === tab ? 0 : -1;
    }
    for (const p of document.querySelectorAll(".tab-pane")) {
      const show = p.dataset.pane === id;
      p.classList.toggle("active", show);
      p.hidden = !show;
    }
  });
  tab.addEventListener("keydown", (e) => {
    const tabs = [...document.querySelectorAll(".main-tab")];
    const i = tabs.indexOf(tab);
    let next;
    if (e.key === "ArrowLeft") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowRight") next = (i + tabs.length - 1) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault(); tabs[next].click(); tabs[next].focus();
  });
}

function updateLobbySummary() {
  updateOperator(SKINS[selectedSkin], customColor);
  const wm = WEAPONS[selected];
  const mp = MAP_BY_ID[selectedMap];
  const sk = SKILL_BY_ID[selectedSkill];
  const sn = SKINS[selectedSkin];
  ui.lobbySummary.replaceChildren(
    ...[
      `⚔️ ${wm?.name || ""}`,
      `🗺️ ${mp?.name || ""}`,
      `${sk?.icon || "✨"} ${sk?.name || ""}`,
      `🎭 ${sn?.name || ""}`,
    ].map((txt) => {
      const s = document.createElement("span");
      s.className = "summary-pill";
      s.textContent = txt;
      return s;
    }),
  );
}

// ------------------------------------------------------------------ weapons UI
function weaponCard(key, compact = false) {
  const w = WEAPONS[key];
  const r = RARITY_META[w.rarity] || RARITY_META.common;
  const b = document.createElement("button");
  b.type = "button";
  b.className = `weapon rarity-${w.rarity}`;
  b.dataset.w = key;
  b.setAttribute("role", "radio");
  b.setAttribute("aria-checked", key === selected ? "true" : "false");
  b.style.setProperty("--wc", w.color);
  b.style.setProperty("--rc", r.color);

  const svg = weaponIconSvg(w.shape, w.accent);
  if (compact) {
    b.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg><span class="wname"></span>`;
    b.querySelector(".wname").textContent = w.name;
  } else {
    b.innerHTML =
      `<div class="weapon-top-row"><svg viewBox="0 0 48 48" aria-hidden="true">${svg}</svg><span class="wbadge"></span></div>` +
      `<span class="wname"></span><span class="wgame"></span><span class="wability"></span>` +
      w.stats.map((v, i) => `<span class="stat"><span>${STAT_LABELS[i]}</span><span class="bars">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= v ? "on" : ""}"></i>`).join("")}</span></span>`).join("");
    b.querySelector(".wbadge").textContent = r.label;
    b.querySelector(".wname").textContent = w.name;
    b.querySelector(".wgame").textContent = `مستوحى من: ${w.game}`;
    b.querySelector(".wability").textContent = w.ability;
  }
  b.addEventListener("click", () => selectWeapon(key));
  return b;
}

function matchesQuery(key, q) {
  if (!q) return true;
  const w = WEAPONS[key];
  const r = RARITY_META[w.rarity]?.label || "";
  return `${w.name} ${w.game} ${w.ability} ${w.desc} ${r} ${key}`.toLowerCase().includes(q);
}

function renderPreview(key) {
  const w = WEAPONS[key];
  if (!w) return;
  const r = RARITY_META[w.rarity] || RARITY_META.common;
  ui.preview.className = `selected-preview ${w.rarity}`;
  ui.preview.style.setProperty("--wc", w.color);
  ui.preview.innerHTML =
    `<svg viewBox="0 0 48 48" aria-hidden="true">${weaponIconSvg(w.shape, w.accent)}</svg>` +
    `<div class="preview-body"><div class="preview-top"><span class="preview-name"></span><span class="preview-ability"></span><span class="preview-game"></span></div><p class="preview-desc"></p></div>`;
  ui.preview.querySelector(".preview-name").textContent = w.name;
  ui.preview.querySelector(".preview-ability").textContent = `${r.label} · ${w.ability}`;
  ui.preview.querySelector(".preview-game").textContent = `(${w.game})`;
  ui.preview.querySelector(".preview-desc").textContent = w.desc;
}

function renderCategoryTabs() {
  ui.catTabs.replaceChildren(
    ...CATEGORIES.map((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-tab${c.id === activeCat ? " active" : ""}${c.id === "ultimate" ? " ultimate" : ""}`;
      btn.textContent = c.label;
      btn.addEventListener("click", () => { activeCat = c.id; renderCategoryTabs(); renderWeaponGrid(); });
      return btn;
    }),
  );
}

function renderWeaponGrid() {
  const q = searchQuery.trim().toLowerCase();
  const list = ORDER.filter((k) => (activeCat === "all" || WEAPONS[k].cat === activeCat) && matchesQuery(k, q));
  ui.weaponCount.textContent = list.length;
  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.textContent = "لا توجد أسلحة مطابقة للبحث.";
    ui.grid.replaceChildren(empty);
    return;
  }
  ui.grid.replaceChildren(...list.map((k) => weaponCard(k, false)));
}

function renderDeathWeapons() {
  const q = deathSearchQuery.trim().toLowerCase();
  const list = ORDER.filter((k) => matchesQuery(k, q));
  const sorted = list.includes(ULTIMATE_WEAPON) ? [ULTIMATE_WEAPON, ...list.filter((k) => k !== ULTIMATE_WEAPON)] : list;
  ui.deathWeapons.replaceChildren(...sorted.map((k) => weaponCard(k, true)));
}

function selectWeapon(key) {
  if (!WEAPONS[key]) return;
  selected = key;
  localStorage.setItem("nizal.weapon", key);
  if (wantJoin) wantJoin.w = key;
  renderPreview(key);
  updateLobbySummary();
  for (const el of document.querySelectorAll(".weapon")) el.setAttribute("aria-checked", el.dataset.w === key ? "true" : "false");
  if (myId != null) send({ t: "pick", w: key });
}

ui.search.addEventListener("input", () => { searchQuery = ui.search.value; renderWeaponGrid(); });
ui.deathSearch.addEventListener("input", () => { deathSearchQuery = ui.deathSearch.value; renderDeathWeapons(); });
ui.pickUltimate.addEventListener("click", () => {
  activeCat = "ultimate"; searchQuery = ""; ui.search.value = "";
  renderCategoryTabs(); renderWeaponGrid(); selectWeapon(ULTIMATE_WEAPON);
});
ui.pickRandom.addEventListener("click", () => selectWeapon(ORDER[(Math.random() * ORDER.length) | 0]));
ui.deathUltimate.addEventListener("click", () => selectWeapon(ULTIMATE_WEAPON));
ui.deathRandom.addEventListener("click", () => selectWeapon(ORDER[(Math.random() * ORDER.length) | 0]));

// ------------------------------------------------------------------ maps UI
function mapPreviewSvg(m) {
  const walls = m.walls.slice(0, m.wallCount).map(([x,y,w,h]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${m.theme.wallTop}"/>`
  ).join("");
  const props = m.props.map(p => p.type === "tree"
    ? `<circle cx="${p.x}" cy="${p.y}" r="46" fill="#648450"/>`
    : `<rect x="${p.box[0]}" y="${p.box[1]}" width="${p.box[2]}" height="${p.box[3]}" rx="8" fill="${p.type === "car" ? "#78877e" : "#9a8059"}"/>`
  ).join("");
  const pickups = m.pickups.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="38" fill="#5fd38d"/>`).join("");
  return `<svg class="map-preview" viewBox="0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}" role="presentation" style="background:${terrainFloor(m.id, m.theme.floor)}">${walls}${props}${pickups}</svg>`;
}

function renderMapGrid() {
  ui.mapGrid.replaceChildren(
    ...MAPS.map((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "map-card";
      b.dataset.map = m.id;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", m.id === selectedMap ? "true" : "false");
      b.style.setProperty("--mc", m.theme.border);
      b.innerHTML = `${mapPreviewSvg(m)}<span class="mname"></span><span class="mdesc"></span>`;
      b.querySelector(".mname").textContent = m.name;
      b.querySelector(".mdesc").textContent = m.desc;
      b.addEventListener("click", () => selectMap(m.id, true));
      return b;
    }),
  );
  ui.hudMapSelect.replaceChildren(
    ...MAPS.map((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `خريطة: ${m.name}`;
      return opt;
    }),
  );
  ui.hudMapSelect.value = activeMapId;
}

function selectMap(id, notifyServer = false) {
  if (!MAP_BY_ID[id]) return;
  selectedMap = id;
  activeMapId = id;
  floorPattern = null;
  floorPatternMapId = null;
  localStorage.setItem("nizal.map", id);
  if (wantJoin) wantJoin.map = id;
  for (const el of document.querySelectorAll(".map-card")) el.setAttribute("aria-checked", el.dataset.map === id ? "true" : "false");
  ui.hudMapSelect.value = id;
  updateLobbySummary();
  if (notifyServer) send({ t: "map", id });
}

ui.pickRandomMap.addEventListener("click", () => selectMap(MAPS[(Math.random() * MAPS.length) | 0].id, true));
ui.hudMapSelect.addEventListener("change", () => selectMap(ui.hudMapSelect.value, true));

// ------------------------------------------------------------------ skills UI
function renderSkillGrid() {
  ui.skillGrid.replaceChildren(
    ...SKILLS.map((sk) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "skill-card";
      b.dataset.sk = sk.id;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", sk.id === selectedSkill ? "true" : "false");
      b.style.setProperty("--sc", sk.color);
      b.innerHTML = `<div class="skill-top"><span class="skill-ico"></span><span class="skill-cd"></span></div><span class="sname"></span><span class="sdesc"></span>`;
      b.querySelector(".skill-ico").textContent = sk.icon;
      b.querySelector(".skill-cd").textContent = `${sk.cd} ث`;
      b.querySelector(".sname").textContent = sk.name;
      b.querySelector(".sdesc").textContent = sk.desc;
      b.addEventListener("click", () => selectSkill(sk.id));
      return b;
    }),
  );
}

function selectSkill(id) {
  if (!SKILL_BY_ID[id]) return;
  selectedSkill = id;
  localStorage.setItem("nizal.skill", id);
  if (wantJoin) wantJoin.sk = id;
  for (const el of document.querySelectorAll(".skill-card")) el.setAttribute("aria-checked", el.dataset.sk === id ? "true" : "false");
  updateLobbySummary();
  if (myId != null) send({ t: "skill", sk: id });
}

ui.pickRandomSkill.addEventListener("click", () => selectSkill(SKILLS[(Math.random() * SKILLS.length) | 0].id));

// ------------------------------------------------------------------ skins UI
function renderSkinCatTabs() {
  ui.skinCatTabs.replaceChildren(
    ...SKIN_CATEGORIES.map((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-tab${c.id === activeSkinCat ? " active" : ""}${c.id === "mythic" ? " ultimate" : ""}`;
      btn.textContent = c.label;
      btn.addEventListener("click", () => { activeSkinCat = c.id; renderSkinCatTabs(); renderSkinGrid(); });
      return btn;
    }),
  );
}

function renderSkinGrid() {
  const q = skinSearchQuery.trim().toLowerCase();
  const list = SKINS.map((sk, idx) => ({ sk, idx })).filter(({ sk }) => {
    const okCat = activeSkinCat === "all" || sk.cat === activeSkinCat;
    const okQ = !q || `${sk.name} ${sk.body} ${sk.deco} ${sk.id}`.toLowerCase().includes(q);
    return okCat && okQ;
  });
  ui.skinCount.textContent = list.length;
  ui.skinGrid.replaceChildren(
    ...list.map(({ sk, idx }) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `skin-card${sk.cat === "mythic" ? " mythic" : ""}`;
      b.dataset.skin = idx;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", idx === selectedSkin ? "true" : "false");
      b.style.setProperty("--kc", sk.primary);
      b.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${skinIconSvg(sk)}</svg><span class="skname"></span>`;
      b.querySelector(".skname").textContent = sk.name;
      b.addEventListener("click", () => selectSkin(idx));
      return b;
    }),
  );
}

function selectSkin(idx) {
  if (idx < 0 || idx >= SKINS.length) return;
  selectedSkin = idx;
  localStorage.setItem("nizal.skin", String(idx));
  if (!customColor) ui.skinColorPicker.value = SKINS[idx].primary;
  if (wantJoin) { wantJoin.skin = idx; wantJoin.col = customColor || SKINS[idx].primary; }
  for (const el of document.querySelectorAll(".skin-card")) el.setAttribute("aria-checked", Number(el.dataset.skin) === idx ? "true" : "false");
  updateLobbySummary();
  if (myId != null) send({ t: "skin", skin: idx, col: customColor || SKINS[idx].primary });
}

ui.skinSearch.addEventListener("input", () => { skinSearchQuery = ui.skinSearch.value; renderSkinGrid(); });
ui.skinColorPicker.addEventListener("input", () => {
  customColor = ui.skinColorPicker.value;
  localStorage.setItem("nizal.color", customColor);
  updateLobbySummary();
  if (wantJoin) wantJoin.col = customColor;
  if (myId != null) send({ t: "skin", skin: selectedSkin, col: customColor });
});
ui.resetSkinColor.addEventListener("click", () => {
  customColor = "";
  localStorage.removeItem("nizal.color");
  updateLobbySummary();
  const col = SKINS[selectedSkin]?.primary || "#f0a830";
  ui.skinColorPicker.value = col;
  if (myId != null) send({ t: "skin", skin: selectedSkin, col });
});
ui.pickRandomSkin.addEventListener("click", () => selectSkin((Math.random() * SKINS.length) | 0));

// Initial UI renders
renderCategoryTabs();
renderWeaponGrid();
renderDeathWeapons();
renderMapGrid();
renderSkillGrid();
renderSkinCatTabs();
renderSkinGrid();
initStudio();
selectWeapon(selected);
updateLobbySummary();

// ------------------------------------------------------------------ network
function wsUrl() { return GAME_SOCKET_URL || `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws`; }

function connect() {
  clearTimeout(reconnectTimer);
  if (ws && (ws.readyState === 0 || ws.readyState === 1)) return;
  const sock = new WebSocket(wsUrl());
  ws = sock;
  sock.addEventListener("open", () => { reconnectDelay = 0; ui.conn.hidden = true; });
  sock.addEventListener("message", (e) => {
    let m;
    try { m = JSON.parse(e.data); } catch { return; }
    onMessage(m);
  });
  sock.addEventListener("close", (e) => {
    if (ws !== sock) return;
    ws = null; world = null; myId = null; snapshots = []; pendingEvents = []; offset = null;
    if (pageHidden) return;
    ui.conn.hidden = false;
    const delay = e.code === 1012 ? 0 : Math.min(5000, reconnectDelay || 800);
    reconnectDelay = Math.min(5000, (reconnectDelay || 800) * 1.6);
    reconnectTimer = setTimeout(connect, delay);
  });
}

function send(obj) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); }

function onMessage(m) {
  switch (m.t) {
    case "hello":
      world = m;
      movementSpace = createSpace(m.walls, m.w, m.h);
      localProjection = null;
      if (m.mapId && MAP_BY_ID[m.mapId]) {
        activeMapId = m.mapId;
        floorPattern = null;
        ui.hudMapSelect.value = m.mapId;
      }
      if (wantJoin) send({ t: "join", ...wantJoin });
      break;
    case "map":
      if (world) {
        world.mapId = m.mapId;
        world.walls = m.walls;
        movementSpace = createSpace(m.walls, world.w, world.h);
        localProjection = null;
        world.pickups = m.pickups;
      }
      activeMapId = m.mapId;
      floorPattern = null;
      floorPatternMapId = null;
      ui.hudMapSelect.value = m.mapId;
      showBanner(`خريطة: ${MAP_BY_ID[m.mapId]?.name || ""}`);
      break;
    case "you":
      myId = m.id;
      enterArena();
      break;
    case "full":
      wantJoin = null; ui.joinBtn.disabled = false;
      ui.note.textContent = "الساحة ممتلئة الآن. حاول بعد قليل.";
      break;
    case "r": onRoster(m); break;
    case "s": onSnapshot(m); break;
    case "pong": pingMs = Math.round(performance.now() - m.c); break;
  }
}

function fighters(n) {
  if (n === 0) return "لا أحد";
  if (n === 1) return "محارب واحد";
  if (n === 2) return "محاربان";
  if (n <= 10) return `${n} محاربين`;
  return `${n} محاربًا`;
}

function onRoster(m) {
  roster.clear();
  for (const [id, name, color, bot, kills, deaths, skinIdx = 0, skillIdx = 0] of m.p) {
    roster.set(id, { name, color, bot: !!bot, kills, deaths, skinIdx, skillIdx });
  }
  for (const id of operatorMotion.keys()) if (!roster.has(id)) operatorMotion.delete(id);
  humans = m.n;
  ui.online.textContent = humans === 0 ? "الساحة تنتظر أول محارب" : `${fighters(humans)} في الساحة الآن`;
  ui.hudOnline.textContent = `${fighters(humans)} · ${roster.size - humans} بوت`;
  renderBoard();
}

function renderBoard() {
  const list = [...roster.entries()].sort((a, b) => b[1].kills - a[1].kills || a[1].deaths - b[1].deaths);
  let rows = list.slice(0, 6);
  const meIdx = list.findIndex(([id]) => id === myId);
  if (meIdx >= 6) rows = [...rows.slice(0, 5), list[meIdx]];
  ui.board.replaceChildren(
    ...rows.map(([id, r]) => {
      const li = document.createElement("li");
      if (id === myId) li.classList.add("me");
      if (r.bot) li.classList.add("bot");
      const rk = document.createElement("span"); rk.className = "rk"; rk.textContent = list.findIndex(([i]) => i === id) + 1;
      const sw = document.createElement("span"); sw.className = "sw"; sw.style.background = r.color;
      const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = r.name;
      const sc = document.createElement("span"); sc.className = "sc"; sc.textContent = r.kills;
      li.append(rk, sw, nm, sc);
      return li;
    }),
  );
}

function onSnapshot(m) {
  const local = performance.now() / 1000;
  const sample = m.tm - local;
  if (offset == null || sample > offset) offset = sample;
  else offset += (sample - offset) * 0.02;

  const pmap = new Map();
  for (const p of m.p) pmap.set(p[0], p);
  const bmap = new Map();
  for (const b of m.b) bmap.set(b[0], b);
  snapshots.push({ tm: m.tm, pmap, bmap, k: m.k, v: m.v });
  if (snapshots.length > 40) snapshots.shift();
  for (const e of m.e) pendingEvents.push({ tm: m.tm, e });
}

// ------------------------------------------------------------------ interpolation
const lerp = (a, b, t) => a + (b - a) * t;
function lerpAngle(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function sampleAt(rt) {
  const n = snapshots.length;
  if (n === 0) return null;
  if (n === 1 || rt <= snapshots[0].tm) return [snapshots[0], snapshots[0], 0];
  for (let i = n - 2; i >= 0; i--) {
    const s0 = snapshots[i];
    if (s0.tm <= rt) {
      const s1 = snapshots[i + 1];
      return [s0, s1, Math.min(1, (rt - s0.tm) / (s1.tm - s0.tm || 1))];
    }
  }
  return [snapshots[n - 1], snapshots[n - 1], 0];
}

function blendPlayer(p0, p1, t) {
  const wkey = ORDER[p1[5]] || DEFAULT_WEAPON;
  if (!p0 || !(p0[6] & 1) || !(p1[6] & 1) || Math.hypot(p1[1] - p0[1], p1[2] - p0[2]) > 220) {
    return { id: p1[0], x: p1[1], y: p1[2], a: p1[3], hp: p1[4], w: wkey, f: p1[6] };
  }
  return { id: p1[0], x: lerp(p0[1], p1[1], t), y: lerp(p0[2], p1[2], t), a: lerpAngle(p0[3], p1[3], t), hp: p1[4], w: wkey, f: p1[6] };
}

function computeView() {
  if (offset == null || !snapshots.length) return null;
  const nowS = performance.now() / 1000;
  const rt = nowS + offset - INTERP;
  const s = sampleAt(rt);
  if (!s) return null;
  const [s0, s1, t] = s;
  const players = new Map();
  for (const [id, p1] of s1.pmap) players.set(id, blendPlayer(s0.pmap.get(id), p1, t));
  if (myId != null) {
    const s2 = sampleAt(nowS + offset - 0.012);
    const mine = s2 && s2[1].pmap.get(myId);
    if (mine) players.set(myId, blendPlayer(s2[0].pmap.get(myId), mine, s2[2]));
  }
  const bullets = [];
  for (const [id, b1] of s1.bmap) {
    const b0 = s0.bmap.get(id);
    if (!b0) continue;
    bullets.push({ x: lerp(b0[1], b1[1], t), y: lerp(b0[2], b1[2], t), w: b1[3], a: b1[4] });
  }
  while (snapshots.length > 3 && snapshots[1].tm < rt - 0.5) snapshots.shift();
  return { players, bullets, pickups: s1.k || [], moveSpeed: s1.v?.[myId], rt };
}

// ------------------------------------------------------------------ effects
const particles = [];
const rings = [];
const slashes = [];
const beams = [];
const chains = [];
const floaters = [];

function burst(x, y, color, n = 10, speed = 220, size = 3, life = 0.45) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = speed * (0.3 + Math.random() * 0.7);
    particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life, max: life, size: size * (0.6 + Math.random() * 0.8), color });
  }
}

function handleEvent(e) {
  const kind = e[0];
  const me = view.players.get(myId);
  const near = (x, y) => (me ? Math.max(0, 1 - Math.hypot(x - me.x, y - me.y) / 950) : 0);
  switch (kind) {
    case "spawn": {
      const p = view.players.get(e[1]);
      if (p) { rings.push({ x: p.x, y: p.y, r0: 10, r1: 70, life: 0.5, max: 0.5, color: "#9be7ff", w: 3 }); burst(p.x, p.y, "#9be7ff", 14, 160, 2.5); }
      if (e[1] === myId) { ui.death.hidden = true; deadUntil = 0; sfx.spawn(); }
      break;
    }
    case "skill": {
      const [, pid, skIdx, sx, sy] = e;
      const sk = SKILLS[skIdx];
      if (sk) {
        rings.push({ x: sx, y: sy, r0: 12, r1: sk.id === "freeze_nova" ? 260 : sk.id === "shockwave" ? 190 : 95, life: 0.45, max: 0.45, color: sk.color, w: 6 });
        burst(sx, sy, sk.color, 18, 260, 3.5, 0.55);
      }
      if (pid === myId && sk) {
        skillReadyAt = performance.now() + sk.cd * 1000;
        showBanner(`${sk.icon} ${sk.name}`);
        sfx.heal();
      }
      break;
    }
    case "dmg":
    case "crit": {
      const isCrit = kind === "crit";
      const p = view.players.get(e[1]);
      if (p) floaters.push({ x: p.x + (Math.random() - 0.5) * 20, y: p.y - 30, txt: isCrit ? `★-${e[2]}` : `-${e[2]}`, life: isCrit ? 1.0 : 0.8, max: isCrit ? 1.0 : 0.8, color: e[1] === myId ? "#ff6b5b" : isCrit ? "#ffd700" : "#f3e3c3", big: isCrit });
      if (e[1] === myId) { shake = Math.min(16, shake + 4 + e[2] * 0.14); hurtFlash = 0.35; sfx.hurt(); }
      break;
    }
    case "kill": {
      const [, killer, victim, wIdx, streak] = e;
      const vp = view.players.get(victim), vr = roster.get(victim);
      if (vp) { burst(vp.x, vp.y, vr ? vr.color : "#e0393e", 26, 320, 4, 0.7); burst(vp.x, vp.y, "#e0393e", 14, 200, 3, 0.6); }
      addFeed(killer, victim, wIdx);
      if (victim === myId) showDeath(killer, wIdx);
      if (killer === myId && victim !== myId) { showBanner(streak >= 3 ? `سلسلة دم ×${streak}!` : `أسقطت ${vr ? vr.name : "خصم"}!`); sfx.kill(); }
      break;
    }
    case "slash": {
      const wkey = ORDER[e[3]] || DEFAULT_WEAPON;
      slashes.push({ id: e[1], a: e[2], color: WEAPONS[wkey]?.color || "#fff1c2", life: 0.18, max: 0.18 });
      const p = view.players.get(e[1]);
      if (p) sfx.play(wkey, e[1] === myId ? 1 : near(p.x, p.y) * 0.5);
      break;
    }
    case "shot": {
      const p = view.players.get(e[1]);
      if (!p) break;
      const wkey = ORDER[e[2]] || DEFAULT_WEAPON, wm = WEAPONS[wkey];
      burst(p.x + Math.cos(p.a) * 40, p.y + Math.sin(p.a) * 40, wm.color, wm.cat === "shotgun" ? 9 : wm.cat === "ultimate" ? 12 : 3, 140, wm.cat === "ultimate" ? 3 : 2, 0.2);
      sfx.play(wkey, e[1] === myId ? 1 : near(p.x, p.y) * 0.35);
      if (e[1] === myId && (wm.cat === "shotgun" || wm.cat === "heavy")) shake = Math.min(10, shake + 3);
      break;
    }
    case "beam": {
      const wkey = ORDER[e[5]] || DEFAULT_WEAPON, wm = WEAPONS[wkey];
      beams.push({ x0: e[1], y0: e[2], x1: e[3], y1: e[4], color: wm?.color || "#38bdf8", accent: wm?.accent || "#fff", life: 0.22, max: 0.22 });
      burst(e[3], e[4], wm?.accent || "#fff", 8, 180, 2.5, 0.25);
      break;
    }
    case "chain": chains.push({ x0: e[1], y0: e[2], x1: e[3], y1: e[4], life: 0.24, max: 0.24 }); burst(e[3], e[4], "#7dd3fc", 6, 160, 2.5, 0.22); break;
    case "hit": burst(e[1], e[2], e[3] ? "#ffd27a" : "#fff3d6", 8, 200, 2.5, 0.3); sfx.hit(near(e[1], e[2])); break;
    case "spark": burst(e[1], e[2], "#d9b98a", 4, 110, 1.8, 0.22); break;
    case "boom": {
      const rad = e[3] || 100;
      rings.push({ x: e[1], y: e[2], r0: 10, r1: rad * 1.15, life: 0.45, max: 0.45, color: "#ff9a3c", w: 8 });
      rings.push({ x: e[1], y: e[2], r0: 0, r1: rad * 0.78, life: 0.3, max: 0.3, color: "#fff1c2", w: 12 });
      burst(e[1], e[2], "#ff7b2c", 22, 340, 4, 0.55);
      const n = near(e[1], e[2]);
      shake = Math.min(18, shake + 9 * n);
      sfx.boom(n);
      break;
    }
    case "heal": {
      const p = view.players.get(e[1]);
      if (p) { burst(p.x, p.y, "#5fd38d", 16, 140, 3, 0.6); floaters.push({ x: p.x, y: p.y - 34, txt: "+HP", life: 0.9, max: 0.9, color: "#5fd38d" }); }
      if (e[1] === myId) sfx.heal();
      break;
    }
    case "dash": {
      const p = view.players.get(e[1]);
      if (p) burst(p.x, p.y, "#3fb6c9", 10, 90, 3, 0.35);
      if (e[1] === myId) {
        const w = WEAPONS[me?.w || selected];
        dashReadyAt = performance.now() + (world ? world.dashCd : 2.2) * (w?.cat === "ultimate" ? 0.65 : 1) * 1000;
        sfx.dash();
      }
      break;
    }
  }
}

function addFeed(killer, victim, wIdx) {
  const kr = roster.get(killer), vr = roster.get(victim);
  const row = document.createElement("div");
  if (killer === myId || victim === myId) row.classList.add("me");
  const k = document.createElement("span"), w = document.createElement("span"), v = document.createElement("span");
  w.className = "wpn";
  if (kr && killer !== victim) { k.textContent = kr.name; k.style.color = kr.color; w.textContent = `⟵ ${WEAPONS[ORDER[wIdx]]?.name ?? ""} ⟵`; }
  else w.textContent = "سقط";
  v.textContent = vr ? vr.name : "؟";
  if (vr) v.style.color = vr.color;
  row.append(k, w, v);
  ui.feed.prepend(row);
  while (ui.feed.children.length > 5) ui.feed.lastChild.remove();
  setTimeout(() => (row.style.opacity = "0"), 5000);
  setTimeout(() => row.remove(), 5600);
}

function showBanner(text) {
  ui.banner.textContent = text;
  ui.banner.classList.remove("show");
  void ui.banner.offsetWidth;
  ui.banner.classList.add("show");
}

function showDeath(killer, wIdx) {
  const kr = roster.get(killer);
  ui.killedBy.textContent = kr && killer !== myId ? `على يد ${kr.name} بـ${WEAPONS[ORDER[wIdx]]?.name ?? "سلاحه"}` : "سقطت!";
  deadUntil = performance.now() + (world ? world.respawn : 3) * 1000;
  ui.death.hidden = false;
  sfx.die();
}

// ------------------------------------------------------------------ sound
let actx = null;
function audio() {
  if (muted || settings.volume === 0) return null;
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (actx.state === "suspended") actx.resume();
  return actx;
}
function tone(f0, f1, dur, type = "square", vol = 0.1) {
  const a = audio(); if (!a || vol <= 0.01) return;
  const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(Math.max(0.0001, vol * settings.volume / 100), t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
let noiseBuf = null;
function noise(dur, vol, freq, type = "lowpass") {
  const a = audio(); if (!a || vol <= 0.01) return;
  if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = a.currentTime, s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
  g.gain.setValueAtTime(Math.max(0.0001, vol * settings.volume / 100), t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(a.destination); s.start(t); s.stop(t + dur + 0.02);
}
const sfx = {
  play(wkey, v) {
    if (myId == null || v <= 0.02) return;
    const cat = WEAPONS[wkey]?.cat || "smg";
    if (cat === "ultimate") { tone(880, 220, 0.16, "sawtooth", 0.09 * v); tone(1320, 660, 0.18, "triangle", 0.08 * v); }
    else if (cat === "melee") noise(0.12, 0.22 * v, 2400, "bandpass");
    else if (cat === "bow") tone(620, 160, 0.12, "triangle", 0.11 * v);
    else if (cat === "smg") tone(960, 280, 0.055, "square", 0.045 * v);
    else if (cat === "shotgun") noise(0.2, 0.34 * v, 1250);
    else if (cat === "sniper") tone(420, 90, 0.22, "sawtooth", 0.12 * v);
    else if (cat === "magic") tone(540, 180, 0.2, "sine", 0.09 * v);
    else if (cat === "heavy") noise(0.28, 0.32 * v, 720);
    else if (cat === "energy") tone(1240, 320, 0.11, "sawtooth", 0.06 * v);
    else tone(720, 260, 0.1, "triangle", 0.08 * v);
  },
  hit: (v) => myId != null && tone(300, 120, 0.06, "square", 0.05 * v),
  hurt: () => tone(190, 80, 0.16, "square", 0.09),
  kill() { tone(660, 660, 0.09, "triangle", 0.14); setTimeout(() => tone(990, 990, 0.16, "triangle", 0.14), 90); },
  die: () => tone(300, 50, 0.6, "sawtooth", 0.12),
  boom: (v) => myId != null && noise(0.45, 0.45 * v, 480),
  heal: () => tone(480, 980, 0.22, "sine", 0.14),
  dash: () => noise(0.14, 0.15, 900, "highpass"),
  spawn: () => tone(320, 760, 0.25, "sine", 0.1),
};
function syncMute(gesture = false) { ui.mute.textContent = muted ? "الصوت: مكتوم" : "الصوت: يعمل"; setStudioMuted(muted, gesture); }
syncMute();
ui.mute.addEventListener("click", () => { muted = !muted; localStorage.setItem("nizal.muted", muted ? "1" : "0"); syncMute(true); });

// ------------------------------------------------------------------ join / leave
ui.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = ui.name.value.trim().slice(0, 16);
  if (!name) { ui.note.textContent = "اكتب اسماً يعرفك به خصومك."; ui.name.focus(); return; }
  localStorage.setItem("nizal.name", name);
  ui.note.textContent = ""; ui.joinBtn.disabled = true; audio();
  wantJoin = {
    name,
    w: selected,
    map: selectedMap,
    sk: selectedSkill,
    skin: selectedSkin,
    col: customColor || SKINS[selectedSkin]?.primary || "#f0a830",
  };
  if (world) send({ t: "join", ...wantJoin });
  else connect();
});

let sessionStartedAt = null;
function finishLocalSession() {
  const me = myId != null ? roster.get(myId) : null;
  if (sessionStartedAt == null || !me || me.bot) return;
  recordSession(me.kills, me.deaths, (performance.now() - sessionStartedAt) / 1000);
  sessionStartedAt = null;
}
window.addEventListener("pagehide", finishLocalSession);
function enterArena() {
  if (sessionStartedAt == null) sessionStartedAt = performance.now();
  ui.joinBtn.disabled = false;
  ui.lobby.hidden = true;
  ui.hud.hidden = false;
  ui.death.hidden = true;
  dashReadyAt = 0;
  skillReadyAt = 0;
  canvas.focus?.();
}

function leaveArena() {
  finishLocalSession();
  send({ t: "leave" });
  wantJoin = null; myId = null;
  ui.hud.hidden = true; ui.death.hidden = true; ui.lobby.hidden = false;
  ui.feed.replaceChildren();
}
ui.leave.addEventListener("click", leaveArena);

document.addEventListener("visibilitychange", () => {
  pageHidden = document.hidden;
  if (pageHidden) {
    finishLocalSession();
    clearTimeout(reconnectTimer);
    if (ws) { const s = ws; ws = null; world = null; myId = null; snapshots = []; pendingEvents = []; offset = null; s.close(1000, "hidden"); }
  } else connect();
});

// ------------------------------------------------------------------ input (Mouse + Fixed Touch + Gamepad)
const keys = new Set();
let mouse = { x: 0, y: 0, down: false, active: false };
let touchFireHeld = false;
let aim = 0, dashQueued = false, skillQueued = false;
let isTouch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches;
if (isTouch) document.body.classList.add("touch");

const sticks = { move: null, aim: null };
let rotateDismissed = false;

function checkOrientation() {
  if (!isTouch || !ui.rotatePrompt) return;
  const portrait = innerHeight > innerWidth && innerWidth < 920;
  ui.rotatePrompt.hidden = !portrait || rotateDismissed;
}
ui.dismissRotateBtn?.addEventListener("click", () => {
  rotateDismissed = true;
  if (ui.rotatePrompt) ui.rotatePrompt.hidden = true;
});
addEventListener("resize", checkOrientation);
addEventListener("orientationchange", () => { rotateDismissed = false; setTimeout(checkOrientation, 120); });
checkOrientation();

// Keyboard
addEventListener("keydown", (e) => {
  if (myId == null || e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
  keys.add(e.code);
  if ((e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") && !e.repeat) dashQueued = true;
  if ((e.code === "KeyQ" || e.code === "KeyE") && !e.repeat) skillQueued = true;
  if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
});
addEventListener("keyup", (e) => keys.delete(e.code));
addEventListener("blur", () => { keys.clear(); mouse.down = false; touchFireHeld = false; });

// Mouse controls (desktop)
canvas.addEventListener("mousedown", (e) => {
  if (isTouch && e.sourceCapabilities?.firesTouchEvents) return;
  if (e.button === 0) mouse.down = true;
  if (e.button === 2) dashQueued = true;
  mouse.active = true;
});
addEventListener("mousemove", (e) => {
  if (isTouch && e.sourceCapabilities?.firesTouchEvents) return;
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;
});
addEventListener("mouseup", (e) => { if (e.button === 0) mouse.down = false; });
canvas.addEventListener("contextmenu", (e) => e.preventDefault());

// Dedicated Touch Events (fixed reliable mobile dual-stick!)
function activateTouch() {
  if (!isTouch) {
    isTouch = true;
    document.body.classList.add("touch");
    checkOrientation();
  }
}

canvas.addEventListener("touchstart", (e) => {
  if (myId == null) return;
  e.preventDefault();
  activateTouch();
  for (const touch of e.changedTouches) {
    const side = touch.clientX < innerWidth / 2 ? "move" : "aim";
    if (!sticks[side]) {
      sticks[side] = {
        id: touch.identifier,
        ox: touch.clientX,
        oy: touch.clientY,
        x: touch.clientX,
        y: touch.clientY,
      };
    }
  }
}, { passive: false });

canvas.addEventListener("touchmove", (e) => {
  if (myId == null) return;
  e.preventDefault();
  for (const touch of e.changedTouches) {
    for (const side of ["move", "aim"]) {
      const s = sticks[side];
      if (s && s.id === touch.identifier) {
        s.x = touch.clientX;
        s.y = touch.clientY;
      }
    }
  }
}, { passive: false });

function endTouches(e) {
  for (const touch of e.changedTouches) {
    for (const side of ["move", "aim"]) {
      if (sticks[side] && sticks[side].id === touch.identifier) sticks[side] = null;
    }
  }
}
canvas.addEventListener("touchend", endTouches, { passive: false });
canvas.addEventListener("touchcancel", endTouches, { passive: false });

// Ergonomic touch action buttons
function bindHoldBtn(el, onDown, onUp) {
  if (!el) return;
  el.addEventListener("touchstart", (e) => { e.preventDefault(); e.stopPropagation(); activateTouch(); onDown(); }, { passive: false });
  if (onUp) {
    el.addEventListener("touchend", (e) => { e.preventDefault(); e.stopPropagation(); onUp(); }, { passive: false });
    el.addEventListener("touchcancel", () => onUp(), { passive: false });
  }
  el.addEventListener("mousedown", (e) => { e.preventDefault(); onDown(); });
  if (onUp) el.addEventListener("mouseup", () => onUp());
}
bindHoldBtn(ui.fireBtn, () => { touchFireHeld = true; }, () => { touchFireHeld = false; });
bindHoldBtn(ui.dashBtn, () => { dashQueued = true; });
bindHoldBtn(ui.skillBtn, () => { skillQueued = true; });

// Gamepad API (Xbox / PlayStation / Bluetooth controllers)
let gpIndex = null;
let gpPrevDash = false;
let gpPrevSkill = false;
let gpPrevStart = false;

function syncGamepadBadges(connected) {
  if (ui.gamepadBadge) ui.gamepadBadge.hidden = !connected;
  if (ui.hudGamepad) ui.hudGamepad.hidden = !connected;
}

addEventListener("gamepadconnected", (e) => {
  gpIndex = e.gamepad.index;
  syncGamepadBadges(true);
});
addEventListener("gamepaddisconnected", (e) => {
  if (gpIndex === e.gamepad.index) {
    gpIndex = null;
    syncGamepadBadges(false);
  }
});

function pollGamepad() {
  if (!navigator.getGamepads) return null;
  const pads = navigator.getGamepads();
  if (gpIndex != null && pads[gpIndex]) return pads[gpIndex];
  for (const p of pads) {
    if (p) { gpIndex = p.index; syncGamepadBadges(true); return p; }
  }
  return null;
}

const DEADZONE = 0.18;
function localMovement() {
  let mx = Number(keys.has("KeyD") || keys.has("ArrowRight")) - Number(keys.has("KeyA") || keys.has("ArrowLeft"));
  let my = Number(keys.has("KeyS") || keys.has("ArrowDown")) - Number(keys.has("KeyW") || keys.has("ArrowUp"));
  const gp = pollGamepad();
  if (gp) {
    const x = Math.abs(gp.axes[0] || 0) > DEADZONE ? gp.axes[0] : 0;
    const y = Math.abs(gp.axes[1] || 0) > DEADZONE ? gp.axes[1] : 0;
    if (x || y) { mx = x; my = y; }
  }
  if (sticks.move) {
    const dx = sticks.move.x-sticks.move.ox, dy = sticks.move.y-sticks.move.oy, len = Math.hypot(dx,dy);
    if (len > 3) { const k = Math.min(1,len/32)/len; mx=dx*k; my=dy*k; }
  }
  const len = Math.hypot(mx,my);
  return len > 1 ? [mx/len,my/len] : [mx,my];
}

function readInput(meScreen) {
  let mx = 0, my = 0;
  if (keys.has("KeyW") || keys.has("ArrowUp")) my -= 1;
  if (keys.has("KeyS") || keys.has("ArrowDown")) my += 1;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) mx -= 1;
  if (keys.has("KeyD") || keys.has("ArrowRight")) mx += 1;
  let fire = mouse.down || touchFireHeld;

  // Gamepad input
  const gp = pollGamepad();
  if (gp) {
    const lx = Math.abs(gp.axes[0] || 0) > DEADZONE ? gp.axes[0] : 0;
    const ly = Math.abs(gp.axes[1] || 0) > DEADZONE ? gp.axes[1] : 0;
    if (lx || ly) { mx = lx; my = ly; }

    const rx = Math.abs(gp.axes[2] || 0) > DEADZONE ? gp.axes[2] : 0;
    const ry = Math.abs(gp.axes[3] || 0) > DEADZONE ? gp.axes[3] : 0;
    if (rx || ry) aim = Math.atan2(ry, rx);

    const firePressed = !!(gp.buttons[7]?.pressed || gp.buttons[5]?.pressed || gp.buttons[0]?.pressed);
    if (firePressed) fire = true;

    const dashPressed = !!(gp.buttons[6]?.pressed || gp.buttons[4]?.pressed || gp.buttons[1]?.pressed);
    if (dashPressed && !gpPrevDash) dashQueued = true;
    gpPrevDash = dashPressed;

    const skillPressed = !!(gp.buttons[2]?.pressed || gp.buttons[3]?.pressed);
    if (skillPressed && !gpPrevSkill) skillQueued = true;
    gpPrevSkill = skillPressed;

    const startPressed = !!gp.buttons[9]?.pressed;
    if (startPressed && !gpPrevStart && myId == null && ui.joinBtn && !ui.joinBtn.disabled) {
      ui.form.requestSubmit();
    }
    gpPrevStart = startPressed;
  }

  // Touch dual joysticks
  if (sticks.move) {
    const dx = sticks.move.x - sticks.move.ox, dy = sticks.move.y - sticks.move.oy, l = Math.hypot(dx, dy);
    if (l > 3) { const k = Math.min(1, l / 32) / l; mx = dx * k; my = dy * k; }
  }
  if (sticks.aim) {
    const dx = sticks.aim.x - sticks.aim.ox, dy = sticks.aim.y - sticks.aim.oy, l = Math.hypot(dx, dy);
    if (l > 8) aim = Math.atan2(dy, dx);
    if (l > 12) fire = true;
  } else if (!gp && mouse.active && meScreen && !isTouch) {
    aim = Math.atan2(mouse.y - meScreen.y, mouse.x - meScreen.x);
  }

  const l = Math.hypot(mx, my);
  if (l > 1) { mx /= l; my /= l; }
  return { mx, my, f: fire };
}

let lastSend = 0, lastPing = 0;
function sendInput(t, meScreen) {
  if (myId == null) { pollGamepad(); return; }
  if (!ws || ws.readyState !== 1) return;
  if (t - lastPing > 2000) { lastPing = t; send({ t: "ping", c: t }); }
  if (t - lastSend < 33) return;
  lastSend = t;
  const inp = readInput(meScreen);
  const alive = deadUntil === 0;
  send({
    t: "in",
    mx: Math.round(inp.mx * 100) / 100, my: Math.round(inp.my * 100) / 100,
    a: Math.round(aim * 1000) / 1000, f: alive && inp.f,
    d: dashQueued, k: skillQueued,
  });
  dashQueued = false; skillQueued = false;
}

// ------------------------------------------------------------------ rendering
let cw = 0, ch = 0, dpr = 1;
function renderPixelRatio() { return Math.min(settings.quality === "low" ? 1 : 2, window.devicePixelRatio || 1); }
function resize() { dpr = renderPixelRatio(); cw = innerWidth; ch = innerHeight; canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr); }
addEventListener("resize", resize);
resize();

function makeFloor(theme) {
  return makeTerrainPattern(ctx, theme, activeMapId);
}

let cam = { x: WORLD_WIDTH / 2, y: WORLD_HEIGHT / 2, s: 0.5 };

function drawWorld(t, dt) {
  const mapObj = MAP_BY_ID[activeMapId] || MAPS[0];
  const theme = mapObj.theme;
  const W = world.w, H = world.h, PR = world.pr;
  const me = myId != null ? view.players.get(myId) : null;
  if (me && me.f & 1) lastMe = { x: me.x, y: me.y };

  let tx, ty, ts;
  if (myId != null) { tx = lastMe.x; ty = lastMe.y; ts = Math.min(1.2, Math.max(cw, ch) / 1500); }
  else { tx = W / 2 + Math.sin(t / 7000) * 160; ty = H / 2 + Math.cos(t / 9000) * 90; ts = Math.max(cw / (W * 0.85), ch / (H * 0.85)); }
  const k = 1 - Math.exp(-(myId != null ? 55 : 1.83) * dt);
  cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k; cam.s += (ts - cam.s) * (1 - Math.exp(-5 * dt));
  if (myId != null) {
    const halfW = cw / (2 * cam.s), halfH = ch / (2 * cam.s);
    cam.x = halfW * 2 >= W ? W / 2 : Math.max(halfW, Math.min(W - halfW, cam.x));
    cam.y = halfH * 2 >= H ? H / 2 : Math.max(halfH, Math.min(H - halfH, cam.y));
  }
  const cameraShake = settings.shake ? shake : 0;
  const ox = cw / 2 - cam.x * cam.s + (Math.random() - 0.5) * cameraShake;
  const oy = ch / 2 - cam.y * cam.s + (Math.random() - 0.5) * cameraShake;

  ctx.setTransform(dpr * cam.s, 0, 0, dpr * cam.s, dpr * ox, dpr * oy);

  if (!floorPattern || floorPatternMapId !== activeMapId) {
    floorPattern = makeFloor(theme);
    floorPatternMapId = activeMapId;
  }
  ctx.fillStyle = floorPattern; ctx.fillRect(0, 0, W, H);
  drawTerrainMarkings(ctx, W, H, activeMapId);
  ctx.strokeStyle = theme.border; ctx.lineWidth = 6; ctx.strokeRect(-3, -3, W + 6, H + 6);
  ctx.strokeStyle = theme.motif; ctx.lineWidth = 2; ctx.strokeRect(14, 14, W - 28, H - 28);

  world.pickups.forEach(([x, y], i) => {
    if (!view.pickups[i]) return;
    const pulse = 1 + Math.sin(t / 220 + i) * 0.08;
    ctx.save(); ctx.translate(x, y); ctx.scale(pulse, pulse);
    ctx.fillStyle = "rgba(95,211,141,0.16)"; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5fd38d"; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0e2a1a"; ctx.fillRect(-3.5, -9, 7, 18); ctx.fillRect(-9, -3.5, 18, 7);
    ctx.restore();
  });

  const visible = (x, y, w, h, margin = 20) =>
    x + w + margin >= cam.x - cw / (2 * cam.s) && x - margin <= cam.x + cw / (2 * cam.s) &&
    y + h + margin >= cam.y - ch / (2 * cam.s) && y - margin <= cam.y + ch / (2 * cam.s);
  const props = (mapObj.props || []).filter(p => visible(p.x - 56, p.y - 56, 112, 112));
  for (const p of props) drawPropBase(ctx, p);
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  const walls = world.walls.slice(0, mapObj.wallCount).filter(([x,y,w,h]) => visible(x,y,w,h));
  for (const [x, y, w, h] of walls) ctx.fillRect(x + 9, y + 13, w, h);
  for (const [x, y, w, h] of walls) drawTacticalWall(x, y, w, h, theme);
  for (const p of props) drawProp(ctx, p, activeMapId);

  for (const b of view.bullets) drawBullet(b, t);
  const ps = [...view.players.values()].filter((p) => p.f & 1);
  ps.sort((a, b) => a.y - b.y);
  for (const p of ps) drawFighter(p, p.id === myId, PR, t);
  for (const p of props) drawCanopy(ctx, p, activeMapId, me);
  drawEffects();

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (myId != null) { drawMinimap(W, H, theme); drawSticks(); }
  const vg = ctx.createRadialGradient(cw / 2, ch / 2, Math.min(cw, ch) * 0.35, cw / 2, ch / 2, Math.max(cw, ch) * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.52)");
  ctx.fillStyle = vg; ctx.fillRect(0, 0, cw, ch);
  if (hurtFlash > 0) { ctx.fillStyle = `rgba(224,57,62,${hurtFlash * 0.5})`; ctx.fillRect(0, 0, cw, ch); }
  return me ? { x: me.x * cam.s + ox, y: me.y * cam.s + oy } : null;
}

function drawBullet(b, t) {
  const wkey = ORDER[b.w] || DEFAULT_WEAPON, wm = WEAPONS[wkey];
  const color = wm?.color || "#ffd27a", accent = wm?.accent || "#fff", cat = wm?.cat || "smg";
  ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
  if (cat === "ultimate") {
    ctx.globalCompositeOperation = "lighter"; ctx.rotate(t / 60);
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
    g.addColorStop(0, "#fff"); g.addColorStop(0.4, "#00f5ff"); g.addColorStop(0.75, "#ffd700"); g.addColorStop(1, "rgba(255,79,216,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.stroke();
  } else if (cat === "bow") {
    ctx.strokeStyle = "#f3e3c3"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(6, 0); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(3, -5); ctx.lineTo(3, 5); ctx.fill();
  } else if (cat === "magic" || cat === "heavy" || wkey === "bfg_9000") {
    ctx.globalCompositeOperation = "lighter";
    const rad = wkey === "fat_man" || wkey === "bfg_9000" ? 26 : 19;
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, rad);
    g.addColorStop(0, "#fff8dc"); g.addColorStop(0.45, color); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
  } else if (cat === "energy" || cat === "sniper") {
    ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = color; ctx.lineWidth = cat === "sniper" ? 6 : 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(6, 0); ctx.stroke();
    ctx.strokeStyle = accent; ctx.lineWidth = 2.5; ctx.stroke();
  } else {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, 0, 4.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawWeapon(wkey, p, t) {
  const R = world.pr, wm = WEAPONS[wkey] || WEAPONS[DEFAULT_WEAPON];
  const color = wm.color, accent = wm.accent, cat = wm.cat;
  if (cat === "ultimate") {
    ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "#00f5ff"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(R + 12, 0, 14 + Math.sin(t / 100) * 4, 0, Math.PI * 2); ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#ffd700"; ctx.beginPath(); ctx.moveTo(R - 4, -7); ctx.lineTo(R + 54, 0); ctx.lineTo(R - 4, 7); ctx.fill();
    ctx.fillStyle = "#00f5ff"; ctx.fillRect(R + 2, -2.5, 42, 5);
    return;
  }
  if (cat === "melee") {
    const s = slashes.find((x) => x.id === p.id);
    ctx.rotate(s ? 1.0 - (1 - s.life / s.max) * 2.0 : 0.58);
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(R - 2, -4.5); ctx.lineTo(R + 46, 0); ctx.lineTo(R - 2, 4.5); ctx.fill();
    ctx.fillStyle = accent; ctx.fillRect(R - 6, -10, 5, 20);
    return;
  }
  if (cat === "bow") {
    ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(R - 10, 0, 22, -1.05, 1.05); ctx.stroke();
    return;
  }
  if (cat === "magic") {
    ctx.strokeStyle = "#7a4a26"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(R + 30, 2); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(R + 33, 2, 10, 0, Math.PI * 2); ctx.fill();
    return;
  }
  ctx.fillStyle = color; ctx.fillRect(R - 8, -5.5, cat === "sniper" ? 44 : 32, 11);
  ctx.fillStyle = accent; ctx.fillRect(R + 16, -3, 12, 6);
}


function drawTacticalWall(x, y, w, h, theme) {
  drawTerrainStructure(ctx, x, y, w, h, theme, activeMapId);
}

const operatorMotion = new Map();
function drawFighter(p, isMe, R, t) {
  const isInvis = !!(p.f & 256);
  if (isInvis && !isMe) return; // Fully invisible to opponents!

  const r = roster.get(p.id);
  const skin = SKINS[r?.skinIdx ?? 0] || SKINS[0];
  const color = r ? r.color : skin.primary;
  const a = isMe && myId != null && deadUntil === 0 ? aim : p.a;
  const isUltimate = p.w === ULTIMATE_WEAPON;
  const isJumping = !!(p.f & 2048);
  const scale = isJumping ? 1.28 : 1;

  ctx.save();
  ctx.translate(p.x, p.y);
  if (isInvis) ctx.globalAlpha = 0.35;

  // shadow
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath(); ctx.ellipse(3, isJumping ? 20 : 12, R * 0.95, R * 0.5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.scale(scale, scale);

  if (p.f & 512) { // rage aura
    ctx.strokeStyle = `rgba(239,68,68,${0.65 + Math.sin(t / 70) * 0.3})`; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, R + 11, 0, Math.PI * 2); ctx.stroke();
  }
  if (p.f & 1024 && Math.random() < 0.45) {
    particles.push({ x: p.x, y: p.y, vx: 0, vy: 0, life: 0.22, max: 0.22, size: R * 0.7, color: "#38bdf8", ghost: true });
  }
  if (isUltimate) {
    ctx.strokeStyle = `rgba(255,215,0,${0.6 + Math.sin(t / 120) * 0.3})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, R + 13, 0, Math.PI * 2); ctx.stroke();
  }
  if (isMe) {
    ctx.strokeStyle = "rgba(240,168,48,0.5)"; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t / 40;
    ctx.beginPath(); ctx.arc(0, 0, R + 9, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  }

  ctx.save(); ctx.rotate(a); drawWeapon(p.w, p, t); ctx.restore();

  // Custom character skin shape & accessories!
  ctx.save();
  ctx.rotate(a);
  const motion = advanceOperatorMotion(operatorMotion.get(p.id), p.x, p.y, t);
  operatorMotion.set(p.id, motion);
  drawOperator(ctx, skin, R, color, t, motion.moving, motion.phase);
  ctx.restore();

  if (p.f & 8) { ctx.fillStyle = "rgba(255,255,255,0.65)"; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); }
  if (p.f & 4) { ctx.strokeStyle = `rgba(155,231,255,${0.55 + Math.sin(t / 90) * 0.3})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R + 5, 0, Math.PI * 2); ctx.stroke(); }
  if (p.f & 32) { ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R + 3, 0, Math.PI * 2); ctx.stroke(); }
  if (p.f & 64) { ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(Math.cos(t / 90) * 14, -R - 2, 3.5, 0, Math.PI * 2); ctx.fill(); }

  ctx.scale(1 / scale, 1 / scale);
  ctx.globalAlpha = 1;
  ctx.font = "700 14px Tajawal, sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(18,13,10,0.85)";
  const label = r ? r.name : "";
  ctx.strokeText(label, 0, -R - 16);
  ctx.fillStyle = isMe ? "#f0a830" : isUltimate ? "#ffd700" : "#f3e3c3";
  ctx.fillText(label, 0, -R - 16);
  const max = world.maxHp || 100;
  ctx.fillStyle = "rgba(18,13,10,0.85)"; ctx.fillRect(-23, -R - 11, 46, 6);
  ctx.fillStyle = p.hp > 60 ? "#5fd38d" : p.hp > 30 ? "#f0a830" : "#e0393e";
  ctx.fillRect(-22, -R - 10, 44 * (p.hp / max), 4);
  ctx.restore();
}

function drawEffects() {
  for (const bm of beams) {
    const k = bm.life / bm.max;
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = bm.color; ctx.globalAlpha = k * 0.7; ctx.lineWidth = 14 * k; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(bm.x0, bm.y0); ctx.lineTo(bm.x1, bm.y1); ctx.stroke();
    ctx.strokeStyle = bm.accent; ctx.globalAlpha = k; ctx.lineWidth = 4 * k; ctx.stroke();
    ctx.restore();
  }
  for (const ch of chains) {
    const k = ch.life / ch.max;
    ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "#7dd3fc"; ctx.globalAlpha = k; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(ch.x0, ch.y0); ctx.lineTo((ch.x0 + ch.x1) / 2 + (Math.random() - 0.5) * 24, (ch.y0 + ch.y1) / 2 + (Math.random() - 0.5) * 24); ctx.lineTo(ch.x1, ch.y1); ctx.stroke();
    ctx.restore();
  }
  for (const p of particles) {
    const k = p.life / p.max;
    ctx.globalAlpha = p.ghost ? k * 0.3 : k; ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.ghost ? p.size : p.size * (0.4 + k * 0.6), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const r of rings) {
    const k = 1 - r.life / r.max;
    ctx.strokeStyle = r.color; ctx.globalAlpha = 1 - k; ctx.lineWidth = r.w * (1 - k) + 1;
    ctx.beginPath(); ctx.arc(r.x, r.y, r.r0 + (r.r1 - r.r0) * k, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1; ctx.textAlign = "center";
  for (const f of floaters) {
    ctx.font = f.big ? "400 28px Lalezar, sans-serif" : "400 22px Lalezar, sans-serif";
    const k = f.life / f.max; ctx.globalAlpha = Math.min(1, k * 1.6);
    ctx.lineWidth = 4; ctx.strokeStyle = "rgba(18,13,10,0.9)";
    const y = f.y - (1 - k) * 36; ctx.strokeText(f.txt, f.x, y); ctx.fillStyle = f.color; ctx.fillText(f.txt, f.x, y);
  }
  ctx.globalAlpha = 1;
}

function stepEffects(dt) {
  for (const arr of [particles, rings, slashes, beams, chains, floaters]) {
    for (let i = arr.length - 1; i >= 0; i--) {
      const p = arr[i]; p.life -= dt;
      if (p.vx !== undefined) { p.x += p.vx * dt; p.y += p.vy * dt; const friction = Math.pow(0.9, dt * 60); p.vx *= friction; p.vy *= friction; }
      if (p.life <= 0) arr.splice(i, 1);
    }
  }
  if (particles.length > 700) particles.splice(0, particles.length - 700);
  shake *= Math.pow(0.0015, dt); if (shake < 0.2) shake = 0;
  hurtFlash = Math.max(0, hurtFlash - dt);
}

function drawMinimap(W, H, theme) {
  const mw = isTouch ? 88 : 180, mh = (mw * H) / W, x0 = isTouch ? 8 : 14, y0 = isTouch ? 102 : ch - mh - 66;
  ctx.fillStyle = "rgba(18,13,10,0.72)"; ctx.fillRect(x0 - 4, y0 - 4, mw + 8, mh + 8);
  ctx.strokeStyle = theme.border; ctx.lineWidth = 1; ctx.strokeRect(x0 - 4, y0 - 4, mw + 8, mh + 8);
  const s = mw / W;
  ctx.fillStyle = theme.wallTop;
  for (const [x, y, w, h] of world.walls) ctx.fillRect(x0 + x * s, y0 + y * s, Math.max(1.5, w * s), Math.max(1.5, h * s));
  world.pickups.forEach(([x, y], i) => { if (!view.pickups[i]) return; ctx.fillStyle = "#5fd38d"; ctx.fillRect(x0 + x * s - 2, y0 + y * s - 2, 4, 4); });
  for (const p of view.players.values()) {
    if (!(p.f & 1) || (p.f & 256 && p.id !== myId)) continue;
    const me = p.id === myId;
    ctx.fillStyle = me ? "#f0a830" : roster.get(p.id)?.color || "#ccc";
    ctx.beginPath(); ctx.arc(x0 + p.x * s, y0 + p.y * s, me ? 4 : 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

function drawSticks() {
  if (isTouch && !sticks.move) {
    // Subtle left-thumb guide circle so mobile players immediately see where to steer
    ctx.strokeStyle = "rgba(243,227,195,0.18)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(72, ch - 72, 46, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const side of ["move", "aim"]) {
    const s = sticks[side];
    if (!s) continue;
    ctx.strokeStyle = side === "aim" ? "rgba(224,57,62,0.45)" : "rgba(240,168,48,0.45)";
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(s.ox, s.oy, 50, 0, Math.PI * 2); ctx.stroke();
    const dx = s.x - s.ox, dy = s.y - s.oy, l = Math.hypot(dx, dy) || 1, k = Math.min(50, l) / l;
    ctx.fillStyle = side === "aim" ? "rgba(224,57,62,0.6)" : "rgba(240,168,48,0.6)";
    ctx.beginPath(); ctx.arc(s.ox + dx * k, s.oy + dy * k, 22, 0, Math.PI * 2); ctx.fill();
  }
}

// ------------------------------------------------------------------ HUD
let hudCache = {};
function updateHud(t) {
  if (myId == null) return;
  const me = view.players.get(myId);
  const hp = me ? me.hp : 0, max = world?.maxHp || 100;
  if (hudCache.hp !== hp) {
    hudCache.hp = hp;
    ui.hpFill.style.transform = `scaleX(${hp / max})`;
    ui.hpFill.classList.toggle("low", hp > 0 && hp <= 30);
    ui.hpText.textContent = hp;
  }
  const w = me ? me.w : selected;
  if (hudCache.w !== w && WEAPONS[w]) {
    hudCache.w = w;
    ui.chip.innerHTML = `<svg viewBox="0 0 48 48" style="color:${WEAPONS[w].color}" aria-hidden="true">${weaponIconSvg(WEAPONS[w].shape, WEAPONS[w].accent)}</svg><span></span>`;
    ui.chip.lastChild.textContent = WEAPONS[w].name;
  }
  const dashCdMs = (world?.dashCd || 2.2) * 1000 * (WEAPONS[w]?.cat === "ultimate" ? 0.65 : 1);
  const dashK = dashReadyAt <= t ? 1 : 1 - (dashReadyAt - t) / dashCdMs;
  ui.dashFill.style.transform = `scaleX(${Math.max(0, Math.min(1, dashK))})`;
  ui.dashFill.style.opacity = dashK >= 1 ? "1" : "0.45";

  const sk = SKILL_BY_ID[selectedSkill];
  if (sk) {
    const skCdMs = sk.cd * 1000;
    const skK = skillReadyAt <= t ? 1 : 1 - (skillReadyAt - t) / skCdMs;
    ui.skillFill.style.transform = `scaleX(${Math.max(0, Math.min(1, skK))})`;
    ui.skillFill.style.background = sk.color;
    ui.skillFill.style.opacity = skK >= 1 ? "1" : "0.45";
    ui.skillLabel.textContent = skK >= 1 ? `Q ${sk.icon} ${sk.name}` : `${Math.ceil((skillReadyAt - t) / 1000)} ث`;
  }

  if (deadUntil) {
    ui.respawnIn.textContent = Math.max(0, Math.ceil((deadUntil - t) / 1000));
    if (t > deadUntil + 1500 && me && me.f & 1) { deadUntil = 0; ui.death.hidden = true; }
  }
  const pingText = pingMs != null ? `${pingMs} ms` : "";
  if (hudCache.ping !== pingText) { hudCache.ping = pingText; ui.ping.textContent = pingText; }
}

// ------------------------------------------------------------------ main loop
let lastT = performance.now();
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
  if (canvas.width !== Math.round(innerWidth * renderPixelRatio()) || ch !== innerHeight) resize();
  const v = world ? computeView() : null;
  if (v) {
    view = v;
    const me = myId != null ? view.players.get(myId) : null;
    if (movementSpace && me && (me.f & 1) && !deadUntil) {
      const lead = Math.min(.14, (pingMs ?? 60) / 2000 + .035);
      localProjection = projectMovement(movementSpace, me, localMovement(), v.moveSpeed ?? 520, lead, dt, localProjection, world.pr);
      me.x = localProjection.x; me.y = localProjection.y;
    } else localProjection = null;
    let i = 0;
    while (i < pendingEvents.length && pendingEvents[i].tm <= v.rt + 0.001) handleEvent(pendingEvents[i++].e);
    if (i) pendingEvents.splice(0, i);
    if (pendingEvents.length > 400) pendingEvents.splice(0, pendingEvents.length - 400);
  }
  stepEffects(dt);
  const theme = (MAP_BY_ID[activeMapId] || MAPS[0]).theme;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = theme.bg; ctx.fillRect(0, 0, cw, ch);
  let meScreen = null;
  if (world) meScreen = drawWorld(t, dt);
  sendInput(t, meScreen);
  updateHud(t);
}

connect();
requestAnimationFrame(frame);
