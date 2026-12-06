import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { Ledger, callProvider } from "./providers.mjs";
import { dailyCap } from "./hosted/access.mjs";
const root = resolve("dist"),
  port = Number(process.env.PORT || 3000),
  bind = process.env.HOST || "0.0.0.0",
  sessions = new Map(),
  localBind = ["localhost", "127.0.0.1", "::1"].includes(bind),
  live =
    localBind &&
    process.env.VEY_LIVE === "1" &&
    !!process.env.OPENROUTER_API_KEY;
const approved = JSON.parse(
    readFileSync(resolve(root, "approved-lines.json"), "utf8"),
  ),
  ledger = new Ledger(resolve(".runtime/usage.json"), Date.now, () =>
    dailyCap(process.env),
  );
const types = {
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".mp3": "audio/mpeg",
};
const server = createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  const fail = (code, msg) => {
    res.writeHead(code, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify({ status: msg }));
  };
  try {
    const url = new URL(req.url, "http://localhost"),
      path = decodeURIComponent(url.pathname);
    if (path.startsWith("/api/")) {
      res.setHeader("Cache-Control", "no-store");
      const cookie = (req.headers.cookie || "").match(
          /(?:^|; )vey_session=([a-f0-9]{48})(?:;|$)/,
        )?.[1],
        session = sessions.get(cookie);
      if (!session) {
        fail(401, "private session required");
        return;
      }
      if (path === "/api/status" && req.method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            live,
            ...ledger.usage(),
            source: live ? "gateway" : "local",
          }),
        );
        return;
      }
      if (
        req.method !== "POST" ||
        req.headers["x-veynholm"] !== "play" ||
        req.headers["content-type"] !== "application/json" ||
        !req.headers.origin ||
        new URL(req.headers.origin).host !== req.headers.host
      ) {
        fail(403, "origin or operation");
        return;
      }
      if (
        !live ||
        !["127.0.0.1", "localhost", "[::1]"].includes(
          new URL("http://" + req.headers.host).hostname,
        )
      ) {
        fail(503, "local authored fallback");
        return;
      }
      if (Date.now() - session.at > 60000) {
        session.at = Date.now();
        session.calls = 0;
      }
      if (++session.calls > 24) {
        fail(429, "rate limited");
        return;
      }
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 8192) {
          fail(413, "request length");
          return;
        }
        chunks.push(chunk);
      }
      const input = JSON.parse(Buffer.concat(chunks).toString("utf8")),
        op = path.slice(5);
      if (op === "active") {
        ledger.touch();
        res.end("{}");
        return;
      }
      if (!["dialogue", "speech", "decision"].includes(op)) {
        fail(404, "operation");
        return;
      }
      const result = await callProvider(op, input, {
        ledger,
        key: process.env.OPENROUTER_API_KEY,
        approved,
      });
      if (result.audio) {
        res.setHeader("Content-Type", "audio/mpeg");
        res.end(result.audio);
      } else {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ ...result, source: "provider" }));
      }
      return;
    }
    if (!["GET", "HEAD"].includes(req.method)) {
      fail(405, "method");
      return;
    }
    const file = resolve(root, "." + (path === "/" ? "/index.html" : path));
    if (
      !file.startsWith(root + sep) ||
      !existsSync(file) ||
      !statSync(file).isFile()
    ) {
      fail(404, "missing");
      return;
    }
    if (file.endsWith("index.html")) {
      const now = Date.now();
      for (const [k, v] of sessions)
        if (now - v.created > 86400000) sessions.delete(k);
      const id = randomBytes(24).toString("hex");
      sessions.set(id, { created: now, at: now, calls: 0 });
      res.setHeader(
        "Set-Cookie",
        "vey_session=" +
          id +
          "; HttpOnly; SameSite=Strict; Path=/" +
          (req.headers["x-forwarded-proto"] === "https" ? "; Secure" : ""),
      );
    }
    res.setHeader(
      "Cache-Control",
      path.startsWith("/assets/")
        ? "public,max-age=31536000,immutable"
        : "no-cache",
    );
    res.setHeader(
      "Content-Type",
      types[extname(file)] || "application/octet-stream",
    );
    res.end(req.method === "HEAD" ? undefined : readFileSync(file));
  } catch {
    if (!res.headersSent) fail(503, "service unavailable; use local response");
    else res.end();
  }
});
server.listen(port, bind, () =>
  console.log(
    "Veynholm listening on " +
      bind +
      " port " +
      port +
      " · " +
      (live ? "private live gateway" : "offline dialogue"),
  ),
);
