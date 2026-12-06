import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { HostedLedger } from "../server/hosted/ledger.mjs";
import { serve } from "../server/hosted/payer.mjs";
import { paidPlayers, mayPay, dailyCap } from "../server/hosted/access.mjs";
import { Ledger } from "../server/providers.mjs";

const hash = (who) => createHash("sha256").update(who).digest("hex");
const owner = hash("fixture-owner"),
  guest = hash("fixture-guest");
function hosted(now = () => 500000, cap = () => 1) {
  const db = new DatabaseSync(":memory:");
  const sql = { exec: (q, ...args) => db.prepare(q).all(...args) };
  const trans = (fn) => {
    db.exec("BEGIN");
    try {
      const v = fn();
      db.exec("COMMIT");
      return v;
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  };
  return { db, ledger: new HostedLedger(sql, trans, now, cap) };
}
const request = (
  op,
  player,
  body = { event: "fixture-event-1", intent: "x" },
) =>
  new Request("https://gateway.test/" + op, {
    method: op === "status" ? "GET" : "POST",
    headers: { "X-Player": player, "Content-Type": "application/json" },
    body: op === "status" ? undefined : JSON.stringify(body),
  });

test("PAID_PLAYERS parsing: unset keeps today's behaviour, set restricts, junk fails closed", () => {
  assert.equal(paidPlayers({}), null);
  assert.equal(paidPlayers({ PAID_PLAYERS: "  " }), null);
  assert.ok(mayPay({}, guest));
  const env = { PAID_PLAYERS: " " + owner.toUpperCase() + " ,\n" + hash("x") };
  assert.ok(mayPay(env, owner));
  assert.equal(mayPay(env, guest), false);
  assert.equal(paidPlayers({ PAID_PLAYERS: "not-an-id" }).size, 0);
  assert.equal(mayPay({ PAID_PLAYERS: "not-an-id" }, owner), false);
  assert.equal(mayPay({}, ""), false);
  assert.equal(dailyCap({}), 1);
  assert.equal(dailyCap({ DAILY_CAP_USD: "0.25" }), 0.25);
  assert.equal(dailyCap({ DAILY_CAP_USD: "0" }), 0);
  assert.equal(dailyCap({ DAILY_CAP_USD: "-3" }), 1);
  assert.equal(dailyCap({ DAILY_CAP_USD: "lots" }), 1);
});

test("an unlisted player makes zero paid calls and sees the authored game", async () => {
  const { db, ledger } = hosted();
  const env = { OPENROUTER_API_KEY: "fixture", PAID_PLAYERS: owner };
  let calls = 0,
    network = 0;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    network++;
    throw Error("no network in fixtures");
  };
  try {
    const call = async () => {
      calls++;
      return { line: "fixture" };
    };
    for (const op of ["dialogue", "decision", "speech", "active"]) {
      const r = await serve(request(op, guest), {
        env,
        ledger,
        approved: {},
        call,
      });
      assert.equal(r.status, 403);
      assert.equal((await r.json()).source, "local");
    }
    assert.equal(calls, 0);
    assert.equal(network, 0);
    assert.equal(ledger.total(), 0);
    assert.equal([...db.prepare("SELECT * FROM calls").all()].length, 0);
    assert.equal([...db.prepare("SELECT * FROM rate").all()].length, 0);
    const status = await (
      await serve(request("status", guest), { env, ledger, approved: {} })
    ).json();
    assert.equal(status.live, false);
    assert.equal(status.paidPlayer, false);
    assert.equal(status.allowList, true);
    assert.equal(status.playerId, guest);
    assert.equal(status.dailyCap, 1);
    // The listed owner still reaches the provider.
    const ok = await serve(request("dialogue", owner), {
      env,
      ledger,
      approved: {},
      call,
    });
    assert.equal(ok.status, 200);
    assert.equal(calls, 1);
    const mine = await (
      await serve(request("status", owner), { env, ledger, approved: {} })
    ).json();
    assert.equal(mine.live, true);
    assert.equal(mine.playerId, owner);
    // Without the setting every signed-in player is live, as before.
    const open = await (
      await serve(request("status", guest), {
        env: { OPENROUTER_API_KEY: "k" },
        ledger,
        approved: {},
      })
    ).json();
    assert.equal(open.live, true);
    assert.equal(open.allowList, false);
    // Anonymous visitors have no id and no paid route.
    const anon = await (
      await serve(request("status", ""), { env, ledger, approved: {} })
    ).json();
    assert.equal(anon.playerId, "");
    assert.equal(
      (
        await serve(request("dialogue", ""), {
          env,
          ledger,
          approved: {},
          call,
        })
      ).status,
      401,
    );
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = realFetch;
    db.close();
  }
});

test("hosted daily cap: reaching it exactly is allowed, one cent more is refused, midnight UTC resets", () => {
  let now = Date.UTC(2026, 11, 6, 10, 0, 0);
  let cap = 0.05;
  const { db, ledger } = hosted(
    () => now,
    () => cap,
  );
  assert.ok(ledger.reserve("a", "dialogue", 0.03, "gemini"));
  now += 15000;
  ledger.touch();
  assert.ok(ledger.reserve("b", "dialogue", 0.02, "gemini"));
  assert.equal(ledger.reserve("c", "decision", 0.00001, "jev"), null);
  assert.equal(Number(ledger.today().toFixed(6)), 0.05);
  assert.equal(ledger.usage().dailyCap, 0.05);
  // A reconciled actual below the reservation frees room under the cap.
  ledger.finish({ id: "b" }, 0.01, 10, "completed");
  assert.equal(ledger.reserve("d", "dialogue", 0.02, "gemini"), null);
  assert.ok(ledger.reserve("e", "dialogue", 0.01, "gemini"));
  // Next UTC day starts empty.
  now = Date.UTC(2026, 11, 7, 0, 0, 1);
  assert.equal(ledger.today(), 0);
  assert.ok(ledger.reserve("f", "dialogue", 0.01, "gemini"));
  // A zero cap stops every paid call.
  cap = 0;
  assert.equal(ledger.reserve("g", "decision", 0.000001, "jev"), null);
  db.close();
});

test("default $1.00 daily cap holds across many active hours", () => {
  let now = Date.UTC(2026, 11, 6, 0, 0, 0);
  const { db, ledger } = hosted(() => now);
  let accepted = 0;
  for (let i = 0; i < 3000; i++) {
    now += 20000;
    ledger.touch();
    if (ledger.reserve("r" + i, "dialogue", 0.01, "gemini")) accepted++;
  }
  assert.equal(accepted, 100);
  assert.ok(Math.abs(ledger.today() - 1) < 1e-9);
  db.close();
});

test("an old hosted ledger without the day column upgrades in place", () => {
  const db = new DatabaseSync(":memory:");
  db.exec(
    "CREATE TABLE calls (id TEXT PRIMARY KEY, active INTEGER, kind TEXT, model TEXT, upper REAL, actual REAL, units INTEGER, status TEXT, diagnostic TEXT)",
  );
  const sql = { exec: (q, ...args) => db.prepare(q).all(...args) };
  const l = new HostedLedger(
    sql,
    (fn) => fn(),
    () => 1000,
  );
  assert.ok(l.reserve("x", "dialogue", 0.01, "gemini"));
  assert.ok(l.today() > 0);
  db.close();
});

test("local ledger daily cap edge and UTC reset", () => {
  let now = Date.UTC(2026, 11, 6, 20, 0, 0);
  const l = new Ledger(
    join(mkdtempSync(join(tmpdir(), "vey-day-")), "log"),
    () => now,
    () => 0.04,
  );
  assert.ok(l.reserve("a", "dialogue", 0.02, "t"));
  assert.ok(l.reserve("b", "dialogue", 0.02, "t"));
  assert.equal(l.reserve("c", "dialogue", 0.001, "t"), null);
  assert.equal(l.usage().dailyCap, 0.04);
  // Long active play moves the hour on but today's spend stays counted.
  for (let i = 0; i < 260; i++) {
    now += 15000;
    l.touch();
  }
  assert.equal(l.total(), 0);
  assert.equal(Number(l.today().toFixed(6)), 0.04);
  assert.equal(l.reserve("late", "dialogue", 0.001, "t"), null);
  now = Date.UTC(2026, 11, 7, 0, 1, 0);
  l.touch();
  assert.equal(l.today(), 0);
  assert.ok(l.reserve("d", "dialogue", 0.02, "t"));
});
