# The Plague Doctor

## The Confessions of Veynholm

A first-person historical mystery in an autumn trading town. Begin at the south gate with a council letter and eight pennies. Explore on foot, speak with residents, and keep your own reading of the evidence. The central campaign and the town after its conclusion run locally in English, Russian, and Estonian.

### Play the packaged edition

Extract the ZIP, open a terminal in the folder containing this README, and use Node.js 24.

```sh
npm start
```

Open **http://localhost:3000**. The production files are already in `dist`. Starting the packaged edition requires no dependency installation and no API key. To bind only to your computer, use `HOST=127.0.0.1 npm start` in a POSIX shell. On Windows, copy `.env.example` to `.env` and use the included host setting.

**New game** places you at the gate. **E** opens a nearby door or inspects your surroundings. **WASD** moves, dragging looks around, and double-click enables mouse capture. **J** opens the journal, **M** the map, and **Escape** backs out. On a phone, use the thumb pad and drag the street with a second finger. The map provides a time-costed accessible route to each entrance. Reading, typing and making decisions pause the clock.

### Install on a phone or tablet

Use the private Cloud preview from the delivery message, or place the included server behind your own authenticated HTTPS reverse proxy. Open that HTTPS address on the phone. On iOS use **Share → Add to Home Screen**. In Android Chrome use **Install app** or **Add to Home screen**. Check **Settings** for offline download status after the first visit. Once the offline edition is ready, the cached town, full campaign, records and local dialogue work after disconnection. A plain HTTP LAN address does not provide a secure service-worker origin. Browser storage belongs to its origin, browser and profile.

### Manuscripts

The game autosaves committed choices and exploration. Use **Saved games** for three manual manuscripts, the pre-disclosure checkpoint, the previous autosave, and JSON export/import. Import validates the file before offering to replace the current autosave. One writer holds the active manuscript per browser origin. Local notes, private sketches, and conversations are included in your own export. Keep the export private if you want to keep those contents private.

### Build and verify

```sh
npm ci
npm run build
npm test
npm start
```

With the production server running, use another terminal in the same folder.

```sh
npm run browser
node tests/streets.mjs
node tests/alternate-routes.mjs
node tests/journal-cases.mjs
node tests/market-watch.mjs
node tests/edition.mjs
node tests/spending-hour.mjs
```

The browser checks use the installed Chromium executable at `/usr/bin/chromium`. Set `CHROMIUM` to a different Chromium executable when needed. Use `TEST_URL` to test a different local port. The tests operate isolated browser profiles and contain internal story assertions. The release includes the generated service-worker manifest, original asset sources, test evidence, and blank playtest sheets.

### Live AI on plague.vitautas.eu

Open **Settings → Live services → Sign in for live AI**. Signed-in players can use live dialogue, decisions and speech. Enable sound to hear speech. Anonymous and offline players can complete the game with authored content. Game saves stay in the browser.

The production OpenRouter key is an encrypted Cloudflare Worker secret. To add or rotate it, open the **veynholm-live** Worker, choose **Settings → Variables and Secrets**, select **Secret**, name it `OPENROUTER_API_KEY`, and deploy. The server-to-server credential `VEYNHOLM_SITE_TOKEN` is separate. [Cloudflare Worker settings](https://dash.cloudflare.com/2d09728b96291ab129685962c61fbe04/workers/services/view/veynholm-live/production/settings)

#### Who may spend your key: `PAID_PLAYERS`

By default every signed-in player can make paid calls. To limit paid calls to yourself (or a few testers):

1. Open the game, choose **Settings → Live services → Sign in for live AI** and sign in.
2. In **Settings → Live services**, select and copy the 64-character value after **Your player id**. It is a one-way hash of your sign-in, not your account name.
3. In Cloudflare, open the **veynholm-live** Worker (the one that holds `OPENROUTER_API_KEY`), choose **Settings → Variables and Secrets → Add**, keep the type **Text**, name it `PAID_PLAYERS` and paste the id as the value. For several players separate the ids with commas, for example `id1,id2`.
4. Choose **Deploy**. Reopen **Settings → Live services**: listed players see "Live AI enabled for this player". Everyone else sees that live AI is reserved for invited players and plays the full authored game with no paid requests.

To let every signed-in player use live AI again, delete the `PAID_PLAYERS` variable and deploy. A value that contains no valid id lets nobody make paid calls.

#### Daily spending limit: `DAILY_CAP_USD`

Beside the active-hour limits, the gateway stops all paid calls once a UTC calendar day reaches **$1.00** in actual or reserved charges. The day restarts at midnight UTC. To change it, add a **Text** variable `DAILY_CAP_USD` to the **veynholm-live** Worker in the same place (for example `0.50` or `2`) and deploy. `0` stops every paid call. A blank, negative or unreadable value means $1.00. **Settings → Live services** shows today's spend next to the limit. The private Node server reads the same `DAILY_CAP_USD` from `.env`; `PAID_PLAYERS` does not apply there.

Both settings need the gateway bundle in `hosting/cloudflare/index.mjs` from this version. `hosting/README.md` explains how it is rebuilt.

The site's same-origin API verifies the signed-in player before forwarding a bounded request to the gateway. A single SQLite-backed Durable Object enforces the active-hour limits across players, tabs and saves. The downloadable Node server below has its own private configuration.

### Optional private gateway

Copy `.env.example` to `.env`. Keep that file on the server. Set **OPENROUTER_API_KEY**, **VEY_LIVE=1**, and **HOST=127.0.0.1** for a private installation. Restart the server. In **Settings → Live services**, turn off the offline switch. Enable sound to request spoken lines. The public-facing Cloud game uses authored local content. It starts without credentials.

The paid gateway accepts local-host requests, a same-origin session cookie and a play request header. For personal remote use, forward the loopback port through an authenticated SSH connection. For private HTTPS hosting of the offline game, bind the backend to loopback behind an authenticating reverse proxy. Keep the offline setting on and restrict network access to the private audience. Paid access through an externally named host requires a separate deployment authentication design.

Model identifiers are configurable on the server. Defaults are Gemini 2.5 Flash Lite for small talk and invitation emphasis, Jev 1.14 for the yes-or-no decisions of residents, and Eleven v4 Turbo for speech. Small talk sends only the resident's speaking note, the facts they may share, the reply kind and the player's typed line (at most 400 characters, marked as untrusted). Evidence replies are always authored. A model line is shown only if it passes length, language, name, number and fact checks on the server and in the browser; otherwise, or after 2.5 seconds, the authored answer appears. Jev receives banded state (trust, suspicion, favour owed, witness present) and the legal reactions only; each reaction also has an authored offline rule and line. The gateway queries the relevant catalogue, bounds requests using current rates and rejects unreviewed rates. The server stores its single-payer ledger under `.runtime`. Keep this directory on persistent local storage. All saves and tabs share its reservations. At $0.14 fresh speech gives way to subtitles. Combined commitments stop before $0.18 per active hour. The usage panel shows current commitments. Failed requests can retain their reservations when billing is uncertain.

An operator with a separately approved budget may run each live smoke test using `VEY_LIVE_SMOKE=1 node --env-file=.env scripts/live-smoke.mjs dialogue`, substituting `decision` or `speech` for the other adapters. Fixtures used during this build are identified in the verification report.

### Voice production

```sh
node scripts/voices.mjs plan
node scripts/voices.mjs list
node scripts/voices.mjs validate
```

The plan lists approved lines, languages, stable voice IDs and conservative maximum costs. Listing queries the public model catalogue. For an authorized production session, configure `PRODUCTION_BUDGET_USD`, the server key, and `VOICE_CACHE_TERMS_APPROVED=yes` after reviewing recording rights. Use `node --env-file=.env scripts/voices.mjs audition p0 en` for one line, or `produce` for the batch. The production ledger is separate from gameplay charges. A reserved line is never automatically purchased twice. Review any uncertain reservation with the provider before resuming. Validation uses FFmpeg to detect undecodable or silent audio. After listening approval, run the same script with the install command and reviewed rights enabled, then rebuild. This packages approved clips and an exact-text manifest for offline playback. Final multilingual voice recordings require listening review.

### Project files

- [Verification and remaining checks](docs/VERIFICATION.md)
- [Blank blind-playtest protocol](docs/PLAYTEST.md)
- [Artwork and library provenance](docs/PROVENANCE.md)
- [Public provider verification](docs/PROVIDERS.md)

The local client contains the authored story data necessary for offline play. Players who want an unspoiled investigation should avoid the internal authoring files and tests.
