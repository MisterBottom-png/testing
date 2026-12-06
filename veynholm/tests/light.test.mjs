import test from "node:test";
import assert from "node:assert/strict";
import { lightAt, lightTable } from "../src/light.ts";
const lum = (c) => ((c >> 16) & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + (c & 255) * 0.11;
test("light blends with no jump between town minutes", () => {
  for (const w of ["dry", "rain", "wind"])
    for (let m = 0; m < 1440; m++) {
      const a = lightAt(m, w), b = lightAt(m + 1, w);
      assert.ok(Math.abs(a.sunPower - b.sunPower) < 0.06, w + " sun at " + m);
      assert.ok(Math.abs(a.hemiPower - b.hemiPower) < 0.04, w + " fill at " + m);
      assert.ok(Math.abs(a.exposure - b.exposure) < 0.01, w + " exposure at " + m);
      assert.ok(Math.abs(lum(a.fog) - lum(b.fog)) < 6, w + " fog at " + m);
    }
});
test("noon, golden hour, dusk and night are distinct, and rain differs from clear", () => {
  const at = [720, 1050, 1125, 1320].map((m) => lightAt(m, "dry"));
  for (let i = 0; i < at.length; i++)
    for (let j = i + 1; j < at.length; j++)
      assert.ok(
        Math.abs(lum(at[i].haze) - lum(at[j].haze)) > 12 || Math.abs(at[i].sunPower - at[j].sunPower) > 0.4,
        "rows " + i + " and " + j,
      );
  const r = lightAt(720, "rain"), c = lightAt(720, "dry");
  assert.ok(r.sunPower < c.sunPower * 0.5 && r.fogDensity > c.fogDensity * 1.3);
  assert.ok(lightAt(1320, "dry").lamps > 0.9 && lightAt(720, "dry").lamps === 0);
  assert.equal(lightTable[0].t, 0);
  assert.equal(lightTable.at(-1).t, 1440);
});
