import test from "node:test";
import assert from "node:assert/strict";
import { routines, routinePlace } from "../src/routines.ts";
import { town } from "../src/content.ts";
import { fresh, residentPlace } from "../src/sim.ts";

const places = new Set(town.map((t) => t.id));
// The moments sim.ts walks people between places (kept in step by hand).
const moments = new Set([
  360, 390, 430, 480, 490, 660, 680, 710, 1020, 1030, 1051, 1065, 1080, 1090,
  1095, 1120, 1140, 1141, 1155, 1170, 1215, 1260,
]);

test("every routine step names a real place and a walked moment", () => {
  for (const [id, steps] of Object.entries(routines)) {
    let last = -1;
    for (const [from, place] of steps) {
      assert.ok(moments.has(from), `resident ${id}: ${from} is not a walked moment`);
      assert.ok(from > last, `resident ${id}: steps out of order`);
      last = from;
      if (place) assert.ok(places.has(place), `resident ${id}: unknown place ${place}`);
    }
  }
});

test("rain keeps people off the market and the bridge, and fills the inn earlier", () => {
  assert.equal(routinePlace(6, 690, false), "market");
  assert.equal(routinePlace(6, 690, true), null);
  assert.equal(routinePlace(15, 400, false), "bridge");
  assert.equal(routinePlace(15, 400, true), null);
  // Lina goes to the inn at 19:15 when dry, from 19:00 in rain.
  assert.equal(routinePlace(6, 1145, false), null);
  assert.equal(routinePlace(6, 1145, true), "inn");
  assert.equal(routinePlace(6, 1220, true), null);
  // Covered visits happen in any weather.
  assert.equal(routinePlace(12, 500, true), "hall");
});

test("a day of routines never crowds one place with most of the town", () => {
  for (const weather of ["dry", "rain"]) {
    const s = fresh(7);
    s.weather = weather;
    for (let h = 360; h < 1320; h += 5) {
      s.time = 1440 + h;
      const count = {};
      for (let id = 6; id < 32; id++) {
        const p = residentPlace(s, id);
        count[p] = (count[p] ?? 0) + 1;
      }
      for (const [p, n] of Object.entries(count))
        assert.ok(n <= 12, `${weather} ${h}: ${n} people at ${p}`);
    }
  }
});
