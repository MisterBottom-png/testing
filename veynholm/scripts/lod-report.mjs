// Triangles per resident at each level of detail (body + head + hair,
// including clothes, shoes and carried props), from the production builder.
// Usage: node scripts/lod-report.mjs [ids, e.g. 2,3,5]  -> markdown table
import { buildBody, headGeometry } from "../src/figures.ts";
import { looks } from "../src/looks.ts";
import { cast } from "../src/content.ts";
import { LOD_BUDGET } from "../src/lod.ts";

const ids = process.argv[2] ? process.argv[2].split(",").map(Number) : cast.map((_, i) => i);
console.log("| id | resident | LOD0 | LOD1 | LOD2 | LOD3 |");
console.log("|---:|---|---:|---:|---:|---:|");
console.log(`| | budget | ${LOD_BUDGET.map((b) => b.toLocaleString("en")).join(" | ")} |`);
for (const id of ids) {
  const row = [0, 1, 2, 3].map((l) => {
    const b = buildBody(looks[id], id, l),
      h = headGeometry(looks[id], l);
    return (b.triangles + (b.hair?.triangles ?? 0) + h.index.count / 3).toLocaleString("en");
  });
  console.log(`| ${id} | ${cast[id].name} | ${row.join(" | ")} |`);
}
