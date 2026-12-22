// Distance-based steps stay consistent across rendering frame rates.
export function advanceOperatorMotion(previous, x, y, time) {
  if (!previous || time - previous.time > 150) {
    return { x, y, time, phase: previous?.phase || 0, movedAt: -Infinity, moving: false };
  }
  const distance = Math.hypot(x - previous.x, y - previous.y);
  if (distance > 120) {
    return { x, y, time, phase: previous.phase, movedAt: -Infinity, moving: false };
  }
  const movedAt = distance > .3 ? time : previous.movedAt;
  return {
    x, y, time, phase: previous.phase + distance * .09,
    movedAt, moving: time - movedAt < 120,
  };
}
