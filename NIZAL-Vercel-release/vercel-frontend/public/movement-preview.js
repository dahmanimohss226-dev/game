import { stepMovement } from "./world-physics.js";

// Predict only the local display. The simulation remains authoritative.
export function projectMovement(space, base, input, speed, lead, dt, previous, radius) {
  if (!base || !(base.f & 1) || (base.f & 2)) return { x: base?.x, y: base?.y, offsetX: 0, offsetY: 0, baseX: base?.x, baseY: base?.y };
  const [mx,my] = input;
  const predicted = { x: base.x, y: base.y, vx: mx*speed, vy: my*speed };
  let remaining = Math.max(0, Math.min(.14, lead));
  while (remaining > 1e-5) {
    const step = Math.min(1/60, remaining);
    stepMovement(space, predicted, mx, my, speed, step, radius);
    remaining -= step;
  }
  const reset = !previous || Math.hypot(base.x-previous.baseX,base.y-previous.baseY)>120;
  const k = 1-Math.exp(-55*Math.max(0,dt));
  const ox = reset ? 0 : previous.offsetX, oy = reset ? 0 : previous.offsetY;
  const result = { x: base.x, y: base.y };
  space.move(result,ox + ((predicted.x-base.x)-ox)*k,oy + ((predicted.y-base.y)-oy)*k,radius);
  return { ...result, offsetX: result.x-base.x, offsetY: result.y-base.y, baseX: base.x, baseY: base.y };
}
