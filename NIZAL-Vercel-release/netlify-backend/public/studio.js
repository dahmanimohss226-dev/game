import { drawOperator } from "./operator-art.js";
import { createAmbientMusic } from "./ambient.js";

const $ = (id) => document.getElementById(id);
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
};
const clamp = (value, min, max, fallback) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
const saved = read("nizal.studio.settings", {});
export const settings = {
  volume: clamp(saved.volume, 0, 100, 75),
  quality: saved.quality === "low" ? "low" : "high",
  shake: typeof saved.shake === "boolean" ? saved.shake : true,
  motion: typeof saved.motion === "boolean" ? saved.motion : true,
  musicEnabled: saved.musicEnabled === true,
  musicVolume: clamp(saved.musicVolume, 0, 100, 35),
};

function applySettings() {
  document.documentElement.classList.toggle("still-ui", !settings.motion);
  write("nizal.studio.settings", settings);
}
applySettings();

const emptyProfile = () => ({ sessions: 0, kills: 0, deaths: 0, seconds: 0, xp: 0 });
function profile() {
  const stored = read("nizal.studio.profile", {});
  const result = emptyProfile();
  for (const key of Object.keys(result)) result[key] = clamp(stored[key], 0, Number.MAX_SAFE_INTEGER, 0);
  return result;
}

// Records the last observed arena totals when a local session ends.
export function recordSession(kills, deaths, seconds) {
  const p = profile();
  const k = Math.floor(clamp(kills, 0, 1000000, 0));
  const d = Math.floor(clamp(deaths, 0, 1000000, 0));
  const s = Math.floor(clamp(seconds, 0, 31536000, 0));
  p.sessions += 1; p.kills += k; p.deaths += d; p.seconds += s;
  p.xp += Math.floor(s / 60) * 10 + k * 25;
  write("nizal.studio.profile", p);
  const previous = read("nizal.studio.history", []);
  const history = Array.isArray(previous) ? previous.slice(0, 19) : [];
  write("nizal.studio.history", [{ date: new Date().toISOString(), kills: k, deaths: d, seconds: s }, ...history]);
}

const validColor = (c, fallback) => /^#[0-9a-f]{6}$/i.test(c || "") ? c : fallback;
let ambientMusic;
export function setStudioMuted(value, gesture = false) { ambientMusic?.setMuted(value, gesture); }
let portraitState = null;
let portraitCanvas = null;
let portraitFrame = 0;
function animatePortrait(t) {
  if (!portraitCanvas || !portraitState) { portraitFrame = 0; return; }
  const g = portraitCanvas.getContext("2d");
  if (portraitCanvas.getClientRects().length) {
    g.clearRect(0, 0, 360, 240);
    g.save();
    g.strokeStyle = "rgba(163,173,136,.35)";
    g.setLineDash([3, 5]);
    g.beginPath(); g.ellipse(180, 184, 87, 19, 0, 0, Math.PI * 2); g.stroke();
    g.setLineDash([]);
    g.fillStyle = "rgba(0,0,0,.26)";
    g.beginPath(); g.ellipse(180, 177, 48, 10, 0, 0, Math.PI * 2); g.fill();
    g.translate(180, 113 + Math.sin(t / 650) * 2);
    g.rotate(-Math.PI / 2);
    drawOperator(g, portraitState.skin, 53, portraitState.color, t, false);
    g.restore();
  }
  portraitFrame = requestAnimationFrame(animatePortrait);
}
export function updateOperator(skin, override) {
  const host = $("operatorArt");
  if (!host || !skin) return;
  portraitState = { skin, color: validColor(override || skin.primary, "#78865b") };
  if (!portraitCanvas || portraitCanvas.parentElement !== host) {
    portraitCanvas = document.createElement("canvas");
    portraitCanvas.width = 360; portraitCanvas.height = 240;
    portraitCanvas.setAttribute("role", "presentation");
    host.replaceChildren(portraitCanvas);
  }
  if (!portraitFrame) portraitFrame = requestAnimationFrame(animatePortrait);
  $("operatorName").textContent = skin.name;
}

export function initStudio() {
  const dialog = $("studioDialog"), content = $("studioContent"), title = $("studioTitle");
  const music = ambientMusic = createAmbientMusic(settings);
  $("studioClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  for (const button of document.querySelectorAll("[data-studio]")) {
    button.addEventListener("click", () => {
      const page = button.dataset.studio;
      if (page === "settings") {
        title.textContent = "إعدادات العرض والصوت";
        content.innerHTML = `<div class="studio-settings">
          <label>مستوى الصوت <output id="volumeValue"></output><input id="studioVolume" type="range" min="0" max="100"></label>
          <label class="check-row"><input id="studioMusic" type="checkbox"> موسيقى الخلفية</label>
          <label>مستوى الموسيقى <output id="musicValue"></output><input id="studioMusicVolume" type="range" min="0" max="100"></label>
          <label>جودة الرسوم <select id="studioQuality"><option value="high">مرتفعة</option><option value="low">اقتصادية</option></select></label>
          <label class="check-row"><input id="studioShake" type="checkbox"> اهتزاز الشاشة</label>
          <label class="check-row"><input id="studioMotion" type="checkbox"> حركة الواجهة</label>
          <button type="button" id="studioFullscreen">ملء الشاشة</button><span id="fullscreenNote" class="studio-note" role="status"></span>
          <button type="button" id="studioReset">استعادة الإعدادات</button>
        </div>`;
        const sync = () => {
          $("studioVolume").value = settings.volume; $("volumeValue").textContent = `${settings.volume}%`;
          $("studioQuality").value = settings.quality; $("studioShake").checked = settings.shake;
          $("studioMotion").checked = settings.motion;
          $("studioMusic").checked = settings.musicEnabled;
          $("studioMusicVolume").value = settings.musicVolume; $("musicValue").textContent = `${settings.musicVolume}%`;
        };
        sync();
        $("studioVolume").oninput = (e) => { settings.volume = Number(e.target.value); $("volumeValue").textContent = `${settings.volume}%`; applySettings(); music.sync(); };
        $("studioMusic").onchange = (e) => { settings.musicEnabled = e.target.checked; applySettings(); music.sync(true); };
        $("studioMusicVolume").oninput = (e) => { settings.musicVolume = Number(e.target.value); $("musicValue").textContent = `${settings.musicVolume}%`; applySettings(); music.sync(); };
        $("studioQuality").onchange = (e) => { settings.quality = e.target.value; applySettings(); };
        $("studioShake").onchange = (e) => { settings.shake = e.target.checked; applySettings(); };
        $("studioMotion").onchange = (e) => { settings.motion = e.target.checked; applySettings(); };
        $("studioFullscreen").onclick = async () => {
          try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
          } catch { $("fullscreenNote").textContent = "ملء الشاشة غير متاح في هذا المتصفح."; }
        };
        $("studioReset").onclick = () => { Object.assign(settings, { volume: 75, quality: "high", shake: true, motion: true, musicEnabled: false, musicVolume: 35 }); applySettings(); music.sync(); sync(); };
      } else if (page === "profile") {
        const p = profile(), level = 1 + Math.floor(p.xp / 500), progress = p.xp % 500;
        title.textContent = "الملف والإحصاءات";
        content.innerHTML = `<div class="profile-level"><strong>المستوى ${level}</strong><span dir="ltr">${progress} / 500 XP</span></div>
          <progress class="profile-progress" max="500" value="${progress}"></progress>
          <div class="profile-grid"><div><b>${p.sessions}</b><span>جلسات محفوظة</span></div><div><b>${p.kills}</b><span>إقصاءات</span></div><div><b>${p.deaths}</b><span>مرات السقوط</span></div><div><b>${Math.floor(p.seconds / 60)}</b><span>دقائق اللعب</span></div></div>
          <p class="studio-note">تُحفظ الإحصاءات على هذا المتصفح عند انتهاء الجلسة. تُكتسب الخبرة من وقت اللعب والإقصاءات.</p>`;
        const achievements = document.createElement("div");
        achievements.className = "profile-extra";
        const heading = document.createElement("h3"); heading.textContent = "الإنجازات"; achievements.append(heading);
        const milestones = [
          [p.sessions >= 1, "الجلسة الأولى"],
          [p.kills >= 10, "عشرة إقصاءات"],
          [p.seconds >= 3600, "ساعة في الميدان"],
        ];
        for (const [done, label] of milestones) {
          const row = document.createElement("p");
          row.textContent = `${done ? "✓" : "○"}  ${label}`;
          row.className = done ? "milestone unlocked" : "milestone";
          achievements.append(row);
        }
        content.append(achievements);
        const history = read("nizal.studio.history", []);
        if (Array.isArray(history) && history.length) {
          const section = document.createElement("div"); section.className = "profile-extra";
          const h = document.createElement("h3"); h.textContent = "آخر الجلسات"; section.append(h);
          for (const entry of history.slice(0, 5)) {
            if (!entry || !Number.isFinite(Date.parse(entry.date))) continue;
            const row = document.createElement("p"); row.className = "milestone";
            const date = new Intl.DateTimeFormat("ar", { dateStyle: "medium" }).format(new Date(entry.date));
            row.textContent = `${date} · ${Math.floor(clamp(entry.kills, 0, 1000000, 0))} إقصاء · ${Math.floor(clamp(entry.seconds, 0, 31536000, 0) / 60)} د`;
            section.append(row);
          }
          content.append(section);
        }
      } else {
        title.textContent = "تحديثات نزال";
        content.innerHTML = '<article class="studio-news"><small>NIZAL / V5</small><h3>واجهة العمليات الجديدة</h3><p>عرض تفاعلي للوحدة، وإعدادات للعرض والصوت، وملف محلي لتتبع الجلسات.</p></article>';
      }
      dialog.showModal();
    });
  }
}

