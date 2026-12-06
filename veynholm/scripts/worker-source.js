self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(NAME);
      let done = 0;
      for (const path of Object.keys(EDITION)) {
        const file = await fetch(
          new Request(path, { cache: "reload", credentials: "same-origin" }),
        );
        if (!file.ok) throw new Error("Offline asset unavailable");
        const bytes = await file.clone().arrayBuffer();
        const digest = new Uint8Array(
          await crypto.subtle.digest("SHA-256", bytes),
        );
        const hex = Array.from(digest, (n) =>
          n.toString(16).padStart(2, "0"),
        ).join("");
        if (hex !== EDITION[path])
          throw new Error("Edition changed during installation");
        await cache.put(path, file);
        done++;
        for (const client of await self.clients.matchAll({
          includeUncontrolled: true,
        })) {
          client.postMessage({
            type: "cache",
            done,
            total: Object.keys(EDITION).length,
          });
        }
      }
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith("veynholm-") && key !== NAME)
          await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request,
    url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    (url.pathname.startsWith("/api/") || ["/signin-with-chatgpt", "/signout-with-chatgpt", "/callback"].includes(url.pathname.replace(/\/$/, "")))
  )
    return;
  if (request.headers.has("X-Veynholm-Session")) return;
  const path = request.mode === "navigate" ? "/index.html" : url.pathname;
  if (!Object.hasOwn(EDITION, path)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(NAME),
        file = await cache.match(path);
      if (file) return file;
      return new Response(
        "Offline edition unavailable. Reconnect to restore it.",
        { status: 503 },
      );
    })(),
  );
});
