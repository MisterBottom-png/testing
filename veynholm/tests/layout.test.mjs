import test from "node:test";
import assert from "node:assert/strict";
import {
  sites,
  doorPoint,
  solids,
  screened,
  roomOf,
  blocked as blockedOutside,
  walkHalf,
} from "../src/content.ts";

test("every door point stands on open street", () => {
  for (const s of sites) {
    const p = doorPoint(s);
    assert.equal(blockedOutside(p.x, p.z), false, s.id);
    const q = doorPoint(s, 2.1);
    assert.equal(blockedOutside(q.x, q.z + 2.7), false, s.id + " doorstep");
  }
});

test("footprints keep clear of each other and of the river", () => {
  const boxes = sites.flatMap((s) => solids(s).map((r) => [s.id, r]));
  for (let i = 0; i < boxes.length; i++) {
    const [id, [x0, z0, x1, z1]] = boxes[i];
    assert.ok(x1 < -39.5 || x0 > -30.5, id + " stands in the river");
    for (let j = i + 1; j < boxes.length; j++) {
      const [other, [a0, b0, a1, b1]] = boxes[j];
      if (other === id) continue;
      assert.ok(
        x1 <= a0 || a1 <= x0 || z1 <= b0 || b1 <= z0,
        id + " overlaps " + other,
      );
    }
  }
});

test("each interior has its own size and a walkable centre", () => {
  const sizes = new Set(sites.map((s) => JSON.stringify(roomOf(s.id))));
  assert.equal(sizes.size, sites.length);
  for (const s of sites) {
    const r = walkHalf(s.id);
    assert.ok(r.x > 2 && r.z > 2, s.id);
  }
});

test("screened spots hide a speaker from the rest of the room", () => {
  const m = sites.find((s) => s.id === "mortuary");
  assert.equal(
    screened({ place: "mortuary", inside: true, x: m.x, z: m.z - 3 }),
    true,
  );
  assert.equal(
    screened({ place: "mortuary", inside: true, x: m.x, z: m.z + 3 }),
    false,
  );
  assert.equal(
    screened({ place: "mortuary", inside: false, x: m.x, z: m.z - 3 }),
    false,
  );
});
