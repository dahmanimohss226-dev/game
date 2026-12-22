const FLOOR_COLORS = {
  sand_arena: "#796548", ice_citadel: "#526a76", volcano_core: "#594341",
  neon_cyber: "#394c56", emerald_jungle: "#465c38", sky_fortress: "#455762",
  toxic_factory: "#48533d", void_rift: "#46465c", pharaoh_tomb: "#80694a",
};
export const terrainFloor = (id, fallback) => FLOOR_COLORS[id] || fallback;
const DECKS = new Set(["neon_cyber", "sky_fortress", "toxic_factory", "void_rift"]);

// A deterministic, cached texture keeps the world stable between frames.
export function makeTerrainPattern(ctx, theme, id) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 512;
  const g = tile.getContext("2d");
  let seed = 91;
  for (const ch of id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const deck = DECKS.has(id);
  const size = deck ? 64 : 32;
  g.fillStyle = terrainFloor(id, theme.floor);
  g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += size) for (let x = 0; x < 512; x += size) {
    const shade = random();
    g.fillStyle = shade < .5 ? "rgba(0,0,0," + (.012 + shade * .055) + ")" : "rgba(225,225,191," + (.012 + (shade - .5) * .04) + ")";
    g.fillRect(x, y, size, size);
    if (deck) {
      g.strokeStyle = "rgba(0,0,0,.32)"; g.lineWidth = 2;
      g.strokeRect(x + 1, y + 1, size - 2, size - 2);
      g.fillStyle = "rgba(210,215,185,.13)";
      g.fillRect(x + 3, y + 3, size - 6, 2);
      for (const dx of [5, size - 7]) for (const dy of [6, size - 8]) g.fillRect(x + dx, y + dy, 2, 2);
      if (random() < .19) {
        g.fillStyle = "rgba(0,0,0,.26)";
        for (let j = 0; j < 4; j++) g.fillRect(x + 19, y + 19 + j * 5, 26, 2);
      }
    } else {
      // Small stepped patches suggest voxel soil and stone without outlining every tile.
      for (let j = 0; j < 5; j++) {
        const px = x + Math.floor(random() * 7) * 4;
        const py = y + Math.floor(random() * 7) * 4;
        g.fillStyle = j % 2 ? "rgba(0,0,0,.10)" : "rgba(230,220,182,.08)";
        g.fillRect(px, py, 4 + Math.floor(random() * 3) * 4, 4);
      }
      if (random() < .12) {
        g.fillStyle = "rgba(0,0,0,.14)";
        g.fillRect(x, y + 29, 20, 2); g.fillRect(x + 19, y + 25, 2, 5);
      }
    }
  }
  // Flat surface details remain walkable and do not represent solid cover.
  for (let i = 0; i < (deck ? 16 : 32); i++) {
    const x = 20 + random() * 472, y = 20 + random() * 472;
    g.save(); g.translate(x, y);
    if (deck) {
      g.fillStyle = "rgba(0,0,0,.19)";
      g.fillRect(-9, -5, 18, 10);
      g.fillStyle = "rgba(219,222,192,.17)";
      for (let j = -6; j <= 6; j += 4) g.fillRect(j, -3, 2, 6);
    } else if (id === "emerald_jungle") {
      g.fillStyle = "rgba(38,65,31,.28)";
      g.beginPath(); g.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "rgba(144,171,92,.52)"; g.lineWidth = 1.7;
      for (let j = -8; j <= 8; j += 4) {
        g.beginPath(); g.moveTo(j, 2); g.lineTo(j - 3, -5); g.stroke();
      }
    } else {
      g.fillStyle = "rgba(0,0,0,.12)";
      g.beginPath(); g.ellipse(0, 0, 11, 5, -.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(232,219,181,.20)";
      for (let j = 0; j < 4; j++) g.fillRect(random() * 14 - 7, random() * 6 - 3, 3, 2);
    }
    g.restore();
  }
  return ctx.createPattern(tile, "repeat");
}

function paintStructure(ctx, x, y, w, h, theme, id) {
  const deck = DECKS.has(id);
  const edge = Math.min(9, w / 5, h / 5);
  const bottom = Math.min(14, h / 4);
  ctx.fillStyle = theme.wall;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = theme.wallTop;
  ctx.fillRect(x + edge, y + edge, Math.max(0, w - edge * 2), Math.max(0, h - edge - bottom));
  ctx.fillStyle = "rgba(255,245,200,.18)";
  ctx.fillRect(x + 1, y + 1, w - 2, Math.max(2, edge * .55));
  ctx.fillRect(x + 1, y + edge, Math.max(2, edge * .45), Math.max(0, h - edge - bottom));
  ctx.fillStyle = "rgba(0,0,0,.27)";
  ctx.fillRect(x, y + h - bottom, w, bottom);
  ctx.fillRect(x + w - edge, y + edge, edge, Math.max(0, h - edge));
  const iw = w - edge * 2, ih = h - edge - bottom;
  if (iw > 10 && ih > 8) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x + edge, y + edge, iw, ih); ctx.clip();
    const step = deck ? 42 : 32;
    ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.lineWidth = 2;
    for (let row = 0; row < ih; row += step) {
      ctx.beginPath(); ctx.moveTo(x + edge, y + edge + row + step);
      ctx.lineTo(x + w - edge, y + edge + row + step); ctx.stroke();
      for (let col = (row / step % 2) * step / 2; col < iw; col += step) {
        ctx.beginPath(); ctx.moveTo(x + edge + col, y + edge + row);
        ctx.lineTo(x + edge + col, y + edge + row + step); ctx.stroke();
        ctx.fillStyle = "rgba(255,245,207,.15)";
        ctx.fillRect(x + edge + col + 3, y + edge + row + 3, Math.min(step - 6, 20), 2);
      }
    }
    ctx.restore();
  }
  // Details remain inside the collision footprint.
  if (iw > 18 && ih > 15) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x + edge, y + edge, iw, ih); ctx.clip();
    const left = x + edge, top = y + edge;
    if (id === "emerald_jungle") {
      for (let cy = 9; cy < ih + 8; cy += 23) for (let cx = 9; cx < iw + 8; cx += 25) {
        const shift = ((Math.floor(cy / 23) % 2) * 7);
        ctx.fillStyle = "#344e32";
        ctx.beginPath(); ctx.arc(left + cx + shift + 2, top + cy + 3, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#65844c";
        ctx.beginPath(); ctx.arc(left + cx + shift, top + cy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(188,205,128,.36)";
        ctx.fillRect(left + cx + shift - 5, top + cy - 6, 7, 3);
      }
    } else if (id === "ice_citadel" || id === "volcano_core") {
      const ice = id === "ice_citadel";
      for (let cy = 0; cy < ih; cy += 28) for (let cx = 0; cx < iw; cx += 35) {
        ctx.fillStyle = ice ? "rgba(208,240,245,.25)" : "rgba(255,163,89,.20)";
        ctx.beginPath(); ctx.moveTo(left + cx, top + cy + 15);
        ctx.lineTo(left + cx + 11, top + cy + 2);
        ctx.lineTo(left + cx + 29, top + cy + 5);
        ctx.lineTo(left + cx + 15, top + cy + 13); ctx.closePath(); ctx.fill();
      }
    } else if (DECKS.has(id)) {
      for (let cx = 8; cx + 20 < iw; cx += 40) {
        const vy = top + Math.max(3, ih * .28);
        ctx.fillStyle = "rgba(0,0,0,.36)";
        ctx.fillRect(left + cx, vy, 21, Math.min(16, ih * .48));
        ctx.fillStyle = "rgba(207,216,185,.22)";
        for (let j = 0; j < 4; j++) ctx.fillRect(left + cx + 3 + j * 4, vy + 2, 2, Math.min(12, ih * .36));
      }
    } else {
      ctx.fillStyle = "rgba(60,40,21,.25)";
      ctx.fillRect(left + 4, top + 4, Math.max(0, iw - 8), 3);
      ctx.fillRect(left + 4, top + ih - 7, Math.max(0, iw - 8), 3);
    }
    ctx.restore();
  }
  // Rooftops, ventilation and long barriers have distinct silhouettes at game scale.
  if (iw > 58 && ih > 42 && id !== "emerald_jungle") {
    const l = x + edge + 3, t = y + edge + 3, rw = iw - 6, rh = ih - 6;
    ctx.fillStyle = "rgba(0,0,0,.12)";
    ctx.fillRect(l, t, rw, rh);
    ctx.fillStyle = "rgba(255,245,211,.14)";
    ctx.beginPath(); ctx.moveTo(l, t); ctx.lineTo(l + rw, t);
    ctx.lineTo(l + rw, t + rh * .48); ctx.lineTo(l, t + rh * .48); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.fillRect(l, t + rh * .48, rw, 3);
    ctx.strokeStyle = "rgba(0,0,0,.30)"; ctx.lineWidth = 2;
    ctx.strokeRect(l + 4, t + 4, rw - 8, rh - 8);
    const count = Math.min(6, Math.max(1, Math.floor(rw / 45)));
    for (let n = 0; n < count; n++) {
      const vx = l + 8 + n * (rw - 16) / count, vy = t + rh * .61;
      const vw = Math.min(24, (rw - 20) / count);
      ctx.fillStyle = "rgba(0,0,0,.36)"; ctx.fillRect(vx, vy, vw, Math.min(12, rh * .23));
      ctx.fillStyle = "rgba(230,220,185,.32)";
      for (let j = 2; j < vw - 2; j += 4) ctx.fillRect(vx + j, vy + 2, 1.5, Math.min(8, rh * .15));
    }
  } else if ((w > h * 2 || h > w * 2) && id === "sand_arena") {
    const horizontal = w > h;
    const length = horizontal ? w : h;
    const breadth = horizontal ? h : w;
    for (let n = 0; n < length; n += 24) {
      ctx.save(); ctx.translate(x + (horizontal ? n : w / 2), y + (horizontal ? h / 2 : n));
      if (!horizontal) ctx.rotate(Math.PI / 2);
      const sw = Math.min(22, length - n);
      ctx.fillStyle = "rgba(225,198,143,.43)";
      ctx.beginPath(); ctx.roundRect(1, -breadth * .32, sw, breadth * .64, Math.min(6, sw / 3)); ctx.fill();
      ctx.strokeStyle = "rgba(53,39,24,.42)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }
  }
  ctx.strokeStyle = theme.wallStroke; ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, Math.max(0, w - 2), Math.max(0, h - 2));
}

// Cache small structure sprites rather than repainting their details each frame.
const structures = new Map();
export function drawTerrainStructure(ctx, x, y, w, h, theme, id) {
  const key = id + ":" + w + ":" + h;
  let sprite = structures.get(key);
  if (!sprite) {
    sprite = document.createElement("canvas");
    sprite.width = Math.ceil(w); sprite.height = Math.ceil(h);
    paintStructure(sprite.getContext("2d"), 0, 0, w, h, theme, id);
    structures.set(key, sprite);
  }
  ctx.drawImage(sprite, x, y, w, h);
}

// Painted routes and markings are ground decoration and never affect collisions.
export function drawTerrainMarkings(ctx, w, h, id) {
  const deck = DECKS.has(id);
  const routes = {
    sand_arena: [.50, .50], ice_citadel: [.38, .58], volcano_core: [.60, .40],
    neon_cyber: [.48, .42], emerald_jungle: [.35, .62], sky_fortress: [.62, .48],
    toxic_factory: [.44, .58], void_rift: [.55, .36], pharaoh_tomb: [.50, .55],
  };
  const [rx, ry] = routes[id] || [.5, .5];
  const cx = w * rx, cy = h * ry, width = deck ? 112 : 145;
  ctx.save();
  ctx.fillStyle = deck ? "rgba(164,177,165,.10)" : "rgba(194,172,128,.14)";
  ctx.fillRect(0, cy - width / 2, w, width);
  ctx.fillRect(cx - width / 2, 0, width, h);
  ctx.strokeStyle = deck ? "rgba(210,188,110,.42)" : "rgba(219,198,150,.25)";
  ctx.lineWidth = 2;
  for (const sign of [-1, 1]) {
    const y = cy + sign * (width / 2 - 5), x = cx + sign * (width / 2 - 5);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y);
    ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  ctx.strokeStyle = deck ? "rgba(210,188,110,.28)" : "rgba(219,198,150,.19)";
  ctx.setLineDash([18, 24]);
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy);
  ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
  ctx.restore();
}
