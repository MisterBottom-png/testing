# Veynholm hosted source

This snapshot accompanies Sites publication 5, commit `28d9bcce10d564048f47ad7c6a77e15f0d71af75`, on 6 December 2026.

The game source, dependency lock, local Node server, browser assets, tests and original artwork are in the parent folder. For local play, run `npm start` there with Node 24 and open http://localhost:3000. Use `npm ci` before rebuilding from source.

## Hosted site

The `site` directory contains the deployed source tree, the built Worker and an additional forwarding test. From that directory, `node scripts/build.mjs` regenerates the Sites Worker from the browser assets in `game` and the handler in `worker/entry.mjs`. Run `node tests/gateway.mjs` to test forwarding with a fixture identity.

## Live AI gateway

Editable gateway and ledger sources are in `../server/hosted`. The shared providers are in `../server/providers.mjs`. The uploaded Worker bundle and a Wrangler configuration describing its production bindings are in `cloudflare`. From the game root, after `npm ci`, rebuild the browser and the gateway with:

```sh
npm run build
node_modules/.bin/esbuild server/hosted/gateway.mjs --bundle --platform=node --format=esm --external:cloudflare:workers --outfile=hosting/cloudflare/index.mjs
```

OpenRouter credentials are managed in Cloudflare Workers as the secret `OPENROUTER_API_KEY`. The site and gateway each have a server-side `VEYNHOLM_SITE_TOKEN` for authenticating their connection. The `PAYER` Durable Object stores the production usage ledger. This source snapshot contains no production secrets, player saves or billing records.
