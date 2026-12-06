import { chromium } from "playwright";
import { writeFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--autoplay-policy=no-user-gesture-required",
    "--disable-dev-shm-usage",
  ],
});
try {
  const page = await browser.newPage();
  await page.addInitScript(() => {
    const original = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (destination, ...args) {
      if (destination instanceof AudioDestinationNode && !window.capture) {
        const stream = this.context.createMediaStreamDestination();
        original.call(this, stream);
        const chunks = [],
          rec = new MediaRecorder(stream.stream);
        window.capture = new Promise((resolve) => {
          rec.ondataavailable = (e) => chunks.push(e.data);
          rec.onstop = async () =>
            resolve(
              Array.from(new Uint8Array(await new Blob(chunks).arrayBuffer())),
            );
        });
        rec.start();
        setTimeout(() => rec.stop(), 3600);
      }
      return original.call(this, destination, ...args);
    };
  });
  await page.goto(process.env.TEST_URL || "http://127.0.0.1:3000");
  await page.locator('[data-a="sound"]').click();
  const bytes = await page.evaluate(() => window.capture);
  assert.ok(bytes.length > 1000);
  const dir = mkdtempSync(join(tmpdir(), "veynholm-audio-")),
    file = join(dir, "listening.webm");
  writeFileSync(file, Buffer.from(bytes));
  const r = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-i", file, "-af", "volumedetect", "-f", "null", "-"],
    { encoding: "utf8" },
  );
  assert.equal(r.status, 0);
  const peak = Number(r.stderr.match(/max_volume:\s*(-?[\d.]+) dB/)?.[1]);
  assert.ok(peak > -55 && peak < 0);
  console.log("Real Web Audio capture", file, "peak", peak, "dBFS");
  writeFileSync(
    "docs/sound-check.json",
    JSON.stringify(
      {
        browser: "Chromium Web Audio output",
        captureSeconds: 3.6,
        peakDBFS: peak,
        voiceClips: 0,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
