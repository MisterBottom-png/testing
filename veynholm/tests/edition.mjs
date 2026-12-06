import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { extname, resolve } from "node:path";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const original = readFileSync("dist/index.html", "utf8"),
  worker = readFileSync("dist/sw.js", "utf8"),
  manifest = JSON.parse(worker.match(/const EDITION=(.*?), NAME=/)[1]),
  source = readFileSync("scripts/worker-source.js", "utf8"),
  editions = {};
for (const id of ["first", "next"]) {
  const html = original.replace(
    '<html lang="en">',
    '<html lang="en" data-edition="' + id + '">',
  );
  editions[id] = {
    html,
    sw:
      "const EDITION=" +
      JSON.stringify({
        ...manifest,
        "/index.html": createHash("sha256").update(html).digest("hex"),
      }) +
      ', NAME="veynholm-regression-' +
      id +
      '";\n' +
      source,
  };
}
let active = "first";
const types = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};
const server = createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname,
    key = path === "/" ? "/index.html" : path;
  res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Content-Type",
    types[extname(key)] || "application/octet-stream",
  );
  if (key === "/index.html") return res.end(editions[active].html);
  if (key === "/sw.js") return res.end(editions[active].sw);
  const loc = resolve("dist", "." + key);
  if (loc.startsWith(resolve("dist") + "/") && existsSync(loc))
    return res.end(readFileSync(loc));
  res.statusCode = 404;
  res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const ctx = await browser.newContext(),
    tab = await ctx.newPage();
  await tab.goto(url);
  await tab.evaluate(() => navigator.serviceWorker.ready);
  await tab.waitForFunction(() => !!navigator.serviceWorker.controller);
  assert.equal(await tab.locator("html").getAttribute("data-edition"), "first");
  active = "next";
  await tab.evaluate(async () => {
    const r = await navigator.serviceWorker.getRegistration();
    await r.update();
  });
  await tab.waitForFunction(
    async () => !!(await navigator.serviceWorker.getRegistration()).waiting,
  );
  await ctx.setOffline(true);
  await tab.reload();
  await tab.locator('[data-a="new"]').waitFor();
  assert.equal(await tab.locator("html").getAttribute("data-edition"), "first");
  await tab.close();
  await ctx.setOffline(false);
  const next = await ctx.newPage();
  await next.goto(url);
  await next.locator('[data-a="new"]').waitFor();
  if ((await next.locator("html").getAttribute("data-edition")) !== "next") {
    await next.close();
    await new Promise((r) => setTimeout(r, 500));
    const again = await ctx.newPage();
    await again.goto(url);
    assert.equal(
      await again.locator("html").getAttribute("data-edition"),
      "next",
    );
  }
  console.log(
    "Version transition verified: active build survived an offline reload while a newer edition waited. Next session adopted the update.",
  );
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
}
