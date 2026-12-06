import { DurableObject } from "cloudflare:workers";
import { timingSafeEqual, createHash } from "node:crypto";
import { callProvider } from "../providers.mjs";
import { HostedLedger } from "./ledger.mjs";
import approved from "../../dist/approved-lines.json";
const headers = {"Cache-Control":"no-store", "X-Content-Type-Options":"nosniff"};
const answer = (value,status=200) => Response.json(value,{status,headers});
const digest = value=>createHash("sha256").update(value).digest();
export default {
  async fetch(req,env) {
    const secret=env.VEYNHOLM_SITE_TOKEN;
    if (!secret || !timingSafeEqual(digest(req.headers.get("Authorization")||""),digest("Bearer "+secret))) return answer({status:"private gateway"},403);
    return env.PAYER.get(env.PAYER.idFromName("veynholm")).fetch(req);
  }
};
export class Payer extends DurableObject {
  constructor(ctx,env) {
    super(ctx,env);
    this.ledger=new HostedLedger(ctx.storage.sql, fn=>ctx.storage.transactionSync(fn));
  }
  async fetch(req) {
    const op=new URL(req.url).pathname.slice(1);
    const player=req.headers.get("X-Player")||"";
    const configured=!!this.env.OPENROUTER_API_KEY;
    if (op==="status" && req.method==="GET") return answer({configured,live:configured&&!!player,signedIn:!!player,reserved:player?this.ledger.total():0,source:"hosted"});
    if (!player) return answer({status:"sign in"},401);
    if (!configured) return answer({status:"awaiting owner configuration"},503);
    if (req.method!=="POST"||!["decision","dialogue","speech","active"].includes(op)) return answer({status:"operation"},404);
    if (!this.ledger.admit(player)) return answer({status:"rate limited"},429);
    try {
      if(op==="active"){this.ledger.touch();return answer({});}
      const input=await req.json();
      const result=await callProvider(op,input,{ledger:this.ledger,key:this.env.OPENROUTER_API_KEY,approved});
      return result.audio?new Response(result.audio,{headers:{...headers,"Content-Type":"audio/mpeg"}}):answer({...result,source:"provider"});
    } catch(err) {
      const limited=err.message==="budget or repeated request";
      const recognized=/^(provider [0-9]{3}|invalid decision|invalid line|invalid speech|unknown rates|invalid content type|unreviewed model rate|unreviewed speech rate|catalogue unavailable|The operation was aborted due to timeout)$/.test(err.message);
      return answer({status:limited?"budget or repeated request":op+" unavailable",reason:recognized?err.message:"request unavailable",source:"local"},limited?429:503);
    }
  }
}
