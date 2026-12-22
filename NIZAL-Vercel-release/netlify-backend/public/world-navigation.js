// Four-way navigation over the same geometry used by movement.
export function createNavigation(space, radius, cell = 50) {
  const cols = Math.ceil(space.width / cell), rows = Math.ceil(space.height / cell);
  const open = new Uint8Array(cols * rows);
  const center = n => [((n % cols) + .5) * cell, (Math.floor(n / cols) + .5) * cell];
  for (let n = 0; n < open.length; n++) {
    const [x,y] = center(n); open[n] = space.solid(x,y,radius) ? 0 : 1;
  }
  function nearest(x,y) {
    const i = Math.max(0,Math.min(cols-1,Math.floor(x/cell)));
    const j = Math.max(0,Math.min(rows-1,Math.floor(y/cell)));
    let best = -1, dist = Infinity;
    for (let dy=-3; dy<=3; dy++) for (let dx=-3; dx<=3; dx++) {
      const a=i+dx, b=j+dy, n=b*cols+a;
      if (a<0 || b<0 || a>=cols || b>=rows || !open[n]) continue;
      const [cx,cy] = center(n), d = Math.hypot(cx-x,cy-y);
      if (d<dist) { best=n; dist=d; }
    }
    return best;
  }
  function find(x,y,tx,ty) {
    const start=nearest(x,y), goal=nearest(tx,ty);
    if (start<0 || goal<0) return [];
    const heuristic = n => Math.abs(n%cols-goal%cols) + Math.abs(Math.floor(n/cols)-Math.floor(goal/cols));
    const queue = [[heuristic(start),start]], cost = new Map([[start,0]]), parent = new Map(), done = new Set();
    while (queue.length) {
      queue.sort((a,b)=>b[0]-a[0]);
      const [,n] = queue.pop();
      if (done.has(n)) continue;
      if (n===goal) {
        const path=[];
        for (let c=n; c!==start; c=parent.get(c)) path.push(center(c));
        return path.reverse();
      }
      done.add(n);
      const i=n%cols,j=Math.floor(n/cols);
      for (const [a,b] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1]]) {
        if (a<0 || b<0 || a>=cols || b>=rows) continue;
        const m=b*cols+a, c=cost.get(n)+1;
        if (!open[m] || c >= (cost.get(m) ?? Infinity)) continue;
        cost.set(m,c); parent.set(m,n); queue.push([c+heuristic(m),m]);
      }
    }
    return [];
  }
  return { find };
}

// Route around nearby obstacles while preserving the requested direction.
export function avoidObstacle(space, nav, p, mx, my, radius, time) {
  const len = Math.hypot(mx,my);
  if (len < .05) { p.navPath = []; return [mx,my]; }
  const dx=mx/len, dy=my/len, probe={x:p.x,y:p.y};
  space.move(probe,dx*60,dy*60,radius);
  const blocked = Math.hypot(probe.x-p.x,probe.y-p.y) < 52;
  if (blocked && time >= (p.navUntil || 0)) {
    p.navPath = nav.find(p.x,p.y,p.x+dx*280,p.y+dy*280);
    p.navUntil = time + .7;
  }
  while (p.navPath?.length && Math.hypot(p.navPath[0][0]-p.x,p.navPath[0][1]-p.y)<30) p.navPath.shift();
  if (p.navPath?.length && (blocked || time < (p.navUntil || 0))) {
    const [x,y]=p.navPath[0], d=Math.hypot(x-p.x,y-p.y) || 1;
    return [(x-p.x)/d*len,(y-p.y)/d*len];
  }
  return [mx,my];
}
