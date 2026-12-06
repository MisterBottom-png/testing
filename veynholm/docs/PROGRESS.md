# Veynholm development record

The design baseline is V1.2. A new game starts at the south gate, at 17:15 in autumn 1349.

- Built the deterministic town clock, action processing, inventories, private records, three-language content and versioned save slots.
- Built the walkable town and interiors, cast, market scene, sound, optional activities and journal. Connected the three investigations and their distinct following days. Added six methods for continuing investigations.
- Integrated optional private provider adapters, a payer ledger and a separate recording workflow. The playable edition uses authored text and local sound without credentials.
- Walked the first street, visited each of the 18 interiors, played campaigns in all three languages and ran three 30-day rule simulations. Checked the single-writer rule, offline play and rotation in Chromium.
- Fixed an offline reload failure found during a release change. The updated and previous editions now remain independently usable across the handover. Rebuilt from the lockfile and exercised the extracted package.

Start the package with `npm start` under Node 24. For a source build run `npm ci`, `npm run build` and `npm test`. The [verification matrix](VERIFICATION.md) links the evidence and describes outstanding native-language, hardware, recording and blind-player checks. Test fixtures and internal authoring files contain spoilers.
