import { DurableObject } from "cloudflare:workers";
import { timingSafeEqual, createHash } from "node:crypto";
import { HostedLedger } from "./ledger.mjs";
import { dailyCap } from "./access.mjs";
import { serve } from "./payer.mjs";
import approved from "../../dist/approved-lines.json";
const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};
const answer = (value, status = 200) =>
  Response.json(value, { status, headers });
const digest = (value) => createHash("sha256").update(value).digest();
export default {
  async fetch(req, env) {
    const secret = env.VEYNHOLM_SITE_TOKEN;
    if (
      !secret ||
      !timingSafeEqual(
        digest(req.headers.get("Authorization") || ""),
        digest("Bearer " + secret),
      )
    )
      return answer({ status: "private gateway" }, 403);
    return env.PAYER.get(env.PAYER.idFromName("veynholm")).fetch(req);
  },
};
export class Payer extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ledger = new HostedLedger(
      ctx.storage.sql,
      (fn) => ctx.storage.transactionSync(fn),
      Date.now,
      () => dailyCap(this.env),
    );
  }
  async fetch(req) {
    return serve(req, { env: this.env, ledger: this.ledger, approved });
  }
}
