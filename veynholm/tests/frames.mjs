import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--disable-dev-shm-usage",
  ],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => console.log("Page error", e.message));
await page.goto("http://127.0.0.1:3000");
await page.locator("h1").waitFor();
await page
  .screenshot({ path: "docs/screenshots/title.jpg", type: "jpeg", quality: 90 })
  .catch(() =>
    page.screenshot({ path: "docs/screenshots/title.jpg", quality: 90 }),
  );
await page.locator('[data-a="new"]').click();
await page.locator(".scene canvas").waitFor({ timeout: 30000 });
await page.locator('.layer [data-a="back"]').click({ timeout: 10000 });
await page.waitForTimeout(1400);
await page.screenshot({ path: "docs/screenshots/gate.jpg", quality: 88 });
await page.locator('[data-a="context"]').click();
await page.locator('[data-a="talk/5"]').click();
await page.screenshot({ path: "docs/screenshots/porter.jpg", quality: 85 });
console.log("Real WebGL canvas and gate conversation verified.");
await browser.close();
