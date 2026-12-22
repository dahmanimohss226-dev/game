const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const CELL = 160;

export function createSpace(walls, width, height) {
  const grid = new Map();
  for (const box of walls) {
    const [x,y,w,h] = box;
    for (let i = Math.floor(x/CELL); i <= Math.floor((x+w)/CELL); i++)
      for (let j = Math.floor(y/CELL); j <= Math.floor((y+h)/CELL); j++) {
        const key = i + "," + j;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(box);
      }
  }
  function nearby(x, y, r) {
    const out = new Set();
    for (let i = Math.floor((x-r)/CELL); i <= Math.floor((x+r)/CELL); i++)
      for (let j = Math.floor((y-r)/CELL); j <= Math.floor((y+r)/CELL); j++)
        for (const b of grid.get(i + "," + j) || []) out.add(b);
    return out;
  }
  function push(x, y, r, [bx,by,w,h]) {
    const cx = clamp(x,bx,bx+w), cy = clamp(y,by,by+h);
    const dx = x-cx, dy = y-cy, d = Math.hypot(dx,dy);
    if (d >= r) return null;
    if (d > 1e-7) return [dx/d*(r-d), dy/d*(r-d)];
    const sides = [[bx-r-x,0],[bx+w+r-x,0],[0,by-r-y],[0,by+h+r-y]];
    return sides.reduce((a,b) => Math.hypot(...a) < Math.hypot(...b) ? a : b);
  }
  function solid(x, y, r = .5) {
    if (x < r || y < r || x > width-r || y > height-r) return true;
    for (const b of nearby(x,y,r)) if (push(x,y,r,b)) return true;
    return false;
  }
  function move(p, dx, dy, r) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx,dy) / Math.max(1,r*.5)));
    for (let step = 0; step < n; step++) {
      p.x += dx/n; p.y += dy/n;
      for (let pass = 0; pass < 4; pass++) {
        let hit = false;
        for (const b of nearby(p.x,p.y,r)) {
          const v = push(p.x,p.y,r,b);
          if (v) { p.x += v[0]; p.y += v[1]; hit = true; }
        }
        if (!hit) break;
      }
      p.x = clamp(p.x,r,width-r); p.y = clamp(p.y,r,height-r);
    }
  }
  return { width, height, solid, move };
}

export function stepMovement(space, p, mx, my, speed, dt, radius) {
  const length = Math.hypot(mx,my);
  if (length > 1) { mx /= length; my /= length; }
  const response = 1 - Math.exp(-(length > .05 ? 28 : 38) * dt);
  p.vx = (p.vx || 0) + (mx * speed - (p.vx || 0)) * response;
  p.vy = (p.vy || 0) + (my * speed - (p.vy || 0)) * response;
  space.move(p, p.vx * dt, p.vy * dt, radius);
}
