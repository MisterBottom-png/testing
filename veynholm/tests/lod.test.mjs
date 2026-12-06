import test from "node:test";
import assert from "node:assert/strict";
import { buildBody, headGeometry } from "../src/figures.ts";
import { looks } from "../src/looks.ts";
import { cast } from "../src/content.ts";
import { LOD_BUDGET, LOD_CAP, pickLods, wantLod } from "../src/lod.ts";

const levels = [0, 1, 2, 3];
function count(id, l) {
  const b = buildBody(looks[id], id, l),
    h = headGeometry(looks[id], l);
  return { b, h, tris: b.triangles + (b.hair?.triangles ?? 0) + h.index.count / 3 };
}

test("budgets are the four levels the owner set, not the old flat limits", () => {
  assert.deepEqual([...LOD_BUDGET], [25000, 12000, 4000, 800]);
});

test("every resident fits each level's budget, and each level is coarser than the one before", () => {
  assert.equal(looks.length, cast.length);
  for (let id = 0; id < cast.length; id++) {
    let prev = Infinity;
    for (const l of levels) {
      const { tris } = count(id, l);
      assert.ok(tris <= LOD_BUDGET[l], `resident ${id} level ${l}: ${tris} > ${LOD_BUDGET[l]}`);
      assert.ok(tris < prev, `resident ${id} level ${l} is not coarser`);
      prev = tris;
    }
  }
});

test("geometry is valid: finite positions, indices in range, skin weights sum to one", () => {
  for (let id = 0; id < cast.length; id++)
    for (const l of levels) {
      const { b, h } = count(id, l);
      for (const part of [b, b.hair].filter(Boolean)) {
        const n = part.pos.length / 3;
        assert.ok(part.pos.every(Number.isFinite), `resident ${id} level ${l}: bad position`);
        assert.ok(part.idx.every((i) => i >= 0 && i < n), `resident ${id} level ${l}: index out of range`);
        for (let v = 0; v < n; v++) {
          const w = part.sw[v * 4] + part.sw[v * 4 + 1] + part.sw[v * 4 + 2] + part.sw[v * 4 + 3];
          assert.ok(Math.abs(w - 1) < 1e-3, `resident ${id} level ${l}: weights sum ${w}`);
          for (let k = 0; k < 4; k++) assert.ok(part.si[v * 4 + k] < 11, "bone index out of range");
        }
      }
      const hp = h.getAttribute("position").array;
      assert.ok(hp.every(Number.isFinite), `resident ${id} level ${l}: bad head`);
    }
});

const base = { dist: 10, cur: 2, held: 5 };
test("level follows projected size, with hysteresis at the edges", () => {
  assert.equal(wantLod({ ...base, px: 600, cur: 2 }), 0);
  assert.equal(wantLod({ ...base, px: 200, cur: 2 }), 1);
  assert.equal(wantLod({ ...base, px: 60, cur: 2 }), 2);
  assert.equal(wantLod({ ...base, px: 20, cur: 2 }), 3);
  // Just above the 150 px edge: a far figure stays far, a near one stays near.
  assert.equal(wantLod({ ...base, px: 160, cur: 2 }), 2);
  assert.equal(wantLod({ ...base, px: 140, cur: 1 }), 1);
  // Nearness and importance raise the score.
  assert.equal(wantLod({ ...base, px: 300, dist: 3, cur: 1 }), 0);
});

test("the conversation partner always gets the close-up, even in a crowd", () => {
  const crowd = Array.from({ length: 32 }, (_, i) => ({ px: 900 - i, dist: 2, cur: 0, held: 5 }));
  crowd[31] = { px: 10, dist: 20, cur: 3, held: 0, partner: true };
  const out = pickLods(crowd);
  assert.equal(out[31], 0);
  assert.ok(out.filter((l) => l === 0).length <= LOD_CAP[0] + 1);
  assert.ok(out.filter((l) => l === 1).length <= LOD_CAP[1]);
});

test("no flicker: a resident sitting on an edge keeps one level frame after frame", () => {
  let cur = 2,
    held = 0,
    changes = 0;
  for (let f = 0; f < 300; f++) {
    const px = 150 + 12 * Math.sin(f * 0.7); // wobbles ±8 % round the edge
    const [l] = pickLods([{ px, dist: 12, cur, held }]);
    if (l !== cur) {
      changes++;
      held = 0;
    } else held += 1 / 60;
    cur = l;
  }
  assert.ok(changes <= 1, `${changes} switches`);
});

test("a finer level is held briefly before dropping", () => {
  assert.equal(pickLods([{ px: 10, dist: 30, cur: 1, held: 0.1 }])[0], 1);
  assert.equal(pickLods([{ px: 10, dist: 30, cur: 1, held: 1 }])[0], 3);
});
