const foliage = {
  sand_arena: ["#65773f","#849250"], ice_citadel: ["#4d7770","#87a49a"],
  emerald_jungle: ["#3d6938","#65904b"], sky_fortress: ["#50724c","#839760"],
};
function seeded(seed) {
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
}
const treeSprites = new Map();
function canopy(prop, id) {
  const key = id + ":" + (prop.seed % 12);
  if (treeSprites.has(key)) return treeSprites.get(key);
  const c = document.createElement("canvas"); c.width = c.height = 112;
  const g = c.getContext("2d"), rand = seeded(prop.seed % 12 + 41);
  const [dark, light] = foliage[id] || foliage.emerald_jungle;
  for (const [count, spread, radius, color] of [[12,28,22,dark],[10,18,17,light],[6,8,13,dark]]) {
    g.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const a = i * Math.PI * 2 / count + rand() * .3, d = spread * (.8 + rand() * .2);
      g.beginPath(); g.arc(56 + Math.cos(a)*d, 56 + Math.sin(a)*d, radius, 0, Math.PI*2); g.fill();
    }
  }
  g.fillStyle = "rgba(213,226,164,.24)";
  for (let i = 0; i < 14; i++) g.fillRect(33 + rand()*43, 32 + rand()*40, 3, 2);
  treeSprites.set(key,c); return c;
}
export function drawPropBase(g, p) {
  if (p.type !== "tree") return;
  g.fillStyle = "rgba(0,0,0,.26)";
  g.beginPath(); g.ellipse(p.x+12,p.y+13,46,37,0,0,Math.PI*2); g.fill();
  g.fillStyle = "#695038"; g.fillRect(p.x-13,p.y-13,26,26);
  g.fillStyle = "#8a6844"; g.fillRect(p.x-10,p.y-10,19,5);
}
export function drawProp(g, p, id) {
  if (p.type === "tree") return;
  g.save(); g.translate(p.x,p.y);
  if (p.type === "car") {
    g.rotate(p.rot);
    g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(-60+7,-24+9,120,48);
    g.fillStyle = "#242824";
    for (const x of [-51,31]) for (const y of [-29,20]) g.fillRect(x,y,20,9);
    const colors = ["#737c67","#687984","#976e50","#6d706d"];
    const variant = p.seed % 3;
    g.fillStyle = variant === 2 ? "#454643" : colors[p.seed % colors.length];
    g.beginPath(); g.roundRect(-65,-24,130,48,12); g.fill();
    g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#293e46"; g.fillRect(17,-20,17,40); g.fillRect(-43,-19,10,38);
    if (variant === 1) {
      g.fillStyle = "rgba(23,30,27,.38)"; g.fillRect(-59,-19,24,38);
      g.strokeStyle = "rgba(225,218,178,.25)"; g.lineWidth = 2; g.strokeRect(-57,-17,20,34);
    } else if (variant === 2) {
      g.fillStyle = "rgba(12,13,12,.55)"; g.fillRect(-27,-17,42,34);
      g.fillStyle = "rgba(174,150,113,.22)"; g.fillRect(-21,-12,12,5);
    }
    g.fillStyle = "rgba(229,225,192,.20)"; g.fillRect(-29,-17,43,4);
    g.fillStyle = "#e2ce91"; g.fillRect(58,-16,5,8); g.fillRect(58,8,5,8);
  } else {
    g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(-22,-19,49,48);
    g.fillStyle = p.type === "rock" ? "#777973" : "#806747";
    g.fillRect(-24,-24,48,48);
    g.strokeStyle = "rgba(0,0,0,.42)"; g.lineWidth = 3;
    g.strokeRect(-21,-21,42,42);
    g.fillStyle = "rgba(224,213,178,.24)";
    if (p.type === "rock") {
      g.beginPath(); g.moveTo(-19,-17); g.lineTo(10,-20); g.lineTo(19,3); g.lineTo(-6,12); g.closePath(); g.fill();
    } else {
      g.fillRect(-15,-18,5,36); g.fillRect(10,-18,5,36);
      g.strokeStyle = "rgba(0,0,0,.25)"; g.strokeRect(-15,-16,30,32);
    }
  }
  g.restore();
}
export function drawCanopy(g, p, id, player) {
  if (p.type !== "tree") return;
  g.save();
  if (player && Math.hypot(player.x-p.x,player.y-p.y) < 58) g.globalAlpha = .38;
  g.drawImage(canopy(p,id),p.x-56,p.y-56);
  g.restore();
}
