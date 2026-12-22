// Deterministic world geometry shared by the browser and the game simulation.
export const WORLD_WIDTH = 4800;
export const WORLD_HEIGHT = 3200;
export const MAZE = { x: 1200, y: 800, cols: 12, rows: 8, cell: 200, thickness: 32 };

const THEMES = {
  sand_arena:     { trees: 24, cars: 10, crates: 12 },
  ice_citadel:    { trees: 24, cars: 6, crates: 12 },
  volcano_core:   { trees: 0, cars: 4, crates: 12 },
  neon_cyber:     { trees: 0, cars: 16, crates: 18 },
  emerald_jungle: { trees: 52, cars: 4, crates: 8 },
  sky_fortress:   { trees: 16, cars: 6, crates: 14 },
  toxic_factory:  { trees: 0, cars: 12, crates: 18 },
  void_rift:      { trees: 0, cars: 6, crates: 16 },
  pharaoh_tomb:   { trees: 0, cars: 4, crates: 12 },
};

function randomFor(id) {
  let seed = 2166136261;
  for (const ch of id) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function makeMaze(random) {
  const { x, y, cols, rows, cell, thickness: t } = MAZE;
  const vertical = Array.from({ length: cols + 1 }, () => Array(rows).fill(true));
  const horizontal = Array.from({ length: cols }, () => Array(rows + 1).fill(true));
  const seen = new Uint8Array(cols * rows), stack = [[0, 0]];
  seen[0] = 1;
  while (stack.length) {
    const [i, j] = stack[stack.length - 1];
    const next = [[i-1,j],[i+1,j],[i,j-1],[i,j+1]].filter(([a,b]) =>
      a >= 0 && b >= 0 && a < cols && b < rows && !seen[b * cols + a]);
    if (!next.length) { stack.pop(); continue; }
    const [a,b] = next[Math.floor(random() * next.length)];
    if (a !== i) vertical[Math.max(a,i)][j] = false;
    else horizontal[i][Math.max(b,j)] = false;
    seen[b * cols + a] = 1; stack.push([a,b]);
  }
  for (let i = 1; i < cols; i++) for (let j = 0; j < rows; j++)
    if (random() < .18) vertical[i][j] = false;
  for (let i = 0; i < cols; i++) for (let j = 1; j < rows; j++)
    if (random() < .18) horizontal[i][j] = false;
  for (const j of [1, rows - 2]) { vertical[0][j] = false; vertical[cols][j] = false; }
  for (const i of [2, cols - 3]) { horizontal[i][0] = false; horizontal[i][rows] = false; }
  for (let i = 4; i < 8; i++) for (let j = 3; j < 5; j++) {
    if (i > 4) vertical[i][j] = false;
    if (j > 3) horizontal[i][j] = false;
  }
  const walls = [];
  for (let i = 0; i <= cols; i++) for (let j = 0; j < rows; j++)
    if (vertical[i][j]) walls.push([x + i * cell - t / 2, y + j * cell - t / 2, t, cell + t]);
  for (let i = 0; i < cols; i++) for (let j = 0; j <= rows; j++)
    if (horizontal[i][j]) walls.push([x + i * cell - t / 2, y + j * cell - t / 2, cell + t, t]);
  return walls;
}

export function generateMap(id) {
  const theme = Object.hasOwn(THEMES, id) ? THEMES[id] : THEMES.sand_arena;
  const random = randomFor(id), walls = makeMaze(random), props = [];
  const wallCount = walls.length;
  const pickups = [[2400,1600],[900,800],[3900,800],[900,2400],[3900,2400]];
  const taken = [];
  function free(x, y, r) {
    if (x < r + 70 || y < r + 70 || x > WORLD_WIDTH - r - 70 || y > WORLD_HEIGHT - r - 70) return false;
    if (x > MAZE.x - r - 90 && x < MAZE.x + MAZE.cols * MAZE.cell + r + 90 &&
        y > MAZE.y - r - 90 && y < MAZE.y + MAZE.rows * MAZE.cell + r + 90) return false;
    if (pickups.some(([a,b]) => Math.hypot(x-a,y-b) < r + 70)) return false;
    return taken.every(p => Math.hypot(x-p.x,y-p.y) > r + p.radius + 42);
  }
  function place(type, count, radius) {
    for (let n = 0, tries = 0; n < count && tries < 1800; tries++) {
      const x = 90 + random() * (WORLD_WIDTH - 180), y = 90 + random() * (WORLD_HEIGHT - 180);
      const mx = WORLD_WIDTH - x, my = WORLD_HEIGHT - y;
      if (!free(x,y,radius) || !free(mx,my,radius) || Math.hypot(x-mx,y-my) < radius * 2 + 42) continue;
      const angle = random() < .5 ? 0 : Math.PI / 2;
      const seed = Math.floor(random() * 1000000);
      for (const [px,py,rot] of [[x,y,angle],[mx,my,angle + Math.PI]]) {
        let w, h;
        if (type === "tree") { w = h = 26; }
        else if (type === "car") { w = angle ? 58 : 132; h = angle ? 132 : 58; }
        else if (type === "rock") { w = h = 62; }
        else { w = h = 48; }
        const box = [px-w/2, py-h/2, w, h];
        props.push({ type, x: px, y: py, rot, seed, box });
        walls.push(box); taken.push({x:px,y:py,radius});
      }
      n += 2;
    }
  }
  place("tree", theme.trees, 57);
  place("car", theme.cars, 76);
  place(id === "volcano_core" || id === "ice_citadel" || id === "pharaoh_tomb" ? "rock" : "crate", theme.crates, 38);
  return { walls, pickups, props, wallCount };
}

// Retain the existing shared layout entry point used by the client and server.
export function scaleMapLayout(map) {
  return { ...map, ...generateMap(map.id) };
}
