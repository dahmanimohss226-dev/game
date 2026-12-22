import { drawSkinBody } from "./customize.js";

// Shared by the lobby portrait and the world so cosmetic selection stays consistent.
export function drawOperator(ctx, skin, r, color, t = 0, moving = false, phase = t / 85) {
  ctx.save();
  const stride = moving ? Math.sin(phase) * r * .46 : 0;
  // Arms sit behind the selected silhouette.
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(-r * .12, side * r * .82);
    ctx.fillStyle = color || skin.primary;
    ctx.strokeStyle = "rgba(0,0,0,.58)";
    ctx.lineWidth = Math.max(1, r * .07);
    ctx.beginPath(); ctx.ellipse(0, 0, r * .36, r * .22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#30382d";
    ctx.beginPath(); ctx.ellipse(r * .25, 0, r * .16, r * .18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(-r * .94 + side * stride, side * r * .49);
    ctx.fillStyle = "#252b29";
    ctx.strokeStyle = "rgba(0,0,0,.65)";
    ctx.lineWidth = Math.max(1, r * .08);
    ctx.beginPath(); ctx.ellipse(0, 0, r * .43, r * .25, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(217,222,195,.25)";
    ctx.fillRect(r * .05, -r * .12, r * .17, r * .08);
    ctx.restore();
  }
  ctx.fillStyle = skin.secondary || "#a6a28a";
  ctx.strokeStyle = "rgba(0,0,0,.55)";
  ctx.lineWidth = Math.max(1, r * .08);
  ctx.beginPath(); ctx.roundRect(-r * 1.13, -r * .29, r * .45, r * .58, r * .12); ctx.fill(); ctx.stroke();
  drawSkinBody(ctx, skin, r, color, t);
  // Small rear vest panels retain the selected shape and color.
  ctx.fillStyle = "rgba(29,38,29,.65)";
  ctx.strokeStyle = "rgba(0,0,0,.46)";
  ctx.lineWidth = Math.max(1, r * .045);
  ctx.beginPath(); ctx.roundRect(-r * .78, -r * .48, r * .42, r * .96, r * .12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(225,220,183,.25)";
  for (const y of [-.34, -.07, .20]) ctx.fillRect(-r * .69, r * y, r * .23, r * .12);
  if (skin.deco !== "visor") {
    ctx.fillStyle = "#171915";
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.arc(r * .57, side * r * .27, r * .12, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}
