import test from "node:test";
import assert from "node:assert/strict";
import { generateMap, WORLD_WIDTH, WORLD_HEIGHT } from "../public/world-layout.js";
import { createSpace, stepMovement } from "../public/world-physics.js";
import { createNavigation, avoidObstacle } from "../public/world-navigation.js";
import { projectMovement } from "../public/movement-preview.js";

test("swept movement cannot cross a thin obstacle", () => {
  const space = createSpace([[100,0,10,400]],400,400), p = {x:50,y:200};
  space.move(p,300,0,22);
  assert.ok(p.x <= 78.001);
  for (let i=0;i<60;i++) stepMovement(space,p,1,0,520,1/30,22);
  assert.ok(p.x <= 78.001);
});

test("movement response is consistent across frame rates", () => {
  const space = createSpace([],4000,4000);
  const run = hz => {
    const p={x:100,y:100};
    for(let i=0;i<hz;i++) stepMovement(space,p,1,0,520,1/hz,22);
    return p.x;
  };
  assert.ok(Math.abs(run(30)-run(60)) < 10);
});

test("local projection respects obstacles and resets on respawn", () => {
  const space=createSpace([[100,0,10,400]],400,400);
  const base={x:70,y:200,f:1};
  const projected=projectMovement(space,base,[1,0],520,.1,1/60,null,22);
  assert.ok(projected.x <= 78.001);
  const reset=projectMovement(space,{x:300,y:200,f:0},[1,0],520,.1,1/60,projected,22);
  assert.equal(reset.x,300);
});

for (const id of ["sand_arena","ice_citadel","volcano_core","neon_cyber","emerald_jungle","sky_fortress","toxic_factory","void_rift","pharaoh_tomb"]) {
  test(id + " has deterministic geometry and reachable pickups", () => {
    const map=generateMap(id);
    assert.deepEqual(generateMap(id),map);
    const space=createSpace(map.walls,WORLD_WIDTH,WORLD_HEIGHT);
    const nav=createNavigation(space,22);
    for (const [x,y] of map.pickups) {
      assert.equal(space.solid(x,y,22),false);
      assert.ok(nav.find(100,100,x,y).length > 0, "unreachable " + x + "," + y);
    }
  });
}

test("local steering produces a route around an obstacle", () => {
  const space=createSpace([[200,100,40,200]],600,400), nav=createNavigation(space,22);
  const p={x:160,y:200};
  const [x,y]=avoidObstacle(space,nav,p,1,0,22,1);
  assert.ok(p.navPath.length);
  assert.ok(Number.isFinite(x) && Number.isFinite(y));
});

