// Dev probe: seed a save, open the production build with ?debug, print an expression evaluated in the page (window.veyWorld is the World).
// Usage: node scripts/probe.mjs "<expression>" [time] [weather] [x] [z]
import { chromium } from "playwright";
import { fresh } from "../src/sim.ts";
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || "/usr/bin/chromium", args: ["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"] });
const p = await (await b.newContext({ viewport: { width: 400, height: 800 } })).newPage();
p.on("console", m => console.log("console:", m.text()));
const s = fresh(7); s.time = Number(process.argv[3] ?? 1320); s.weather = process.argv[4] ?? "dry"; s.x = Number(process.argv[5] ?? 3.5); s.z = Number(process.argv[6] ?? -29); s.yaw = 1.2; s.seq = 3;
await p.goto((process.env.TEST_URL || "http://127.0.0.1:3000") + "/?debug");
await p.evaluate((s) => { localStorage.setItem("veynholm.v3.auto", JSON.stringify(s)); localStorage.setItem("vey.settings", '{"muted":true}'); }, s);
await p.reload(); await p.click('[data-a="continue"]'); await p.waitForTimeout(2500);
console.log(await p.evaluate(process.argv[2]));
await b.close();
