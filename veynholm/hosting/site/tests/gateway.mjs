import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const entry = await readFile(new URL("../dist/server/index.js",import.meta.url),"utf8");
const {default:site}=await import("data:text/javascript;base64,"+Buffer.from(entry).toString("base64"));
const base="https://plague.vitautas.eu";
const env={VEYNHOLM_SITE_TOKEN:"test-only"};
let calls=0;
globalThis.fetch=async (target,options)=>{
  calls++;
  assert.equal(target,"https://veynholm-live.vitautas.eu/dialogue");
  assert.equal(options.headers.Authorization,"Bearer test-only");
  assert.match(options.headers["X-Player"],/^[a-f0-9]{64}$/);
  assert.equal(options.headers.Cookie,undefined);
  assert.deepEqual(JSON.parse(new TextDecoder().decode(options.body)),{event:"test-fixture",intent:"work"});
  return Response.json({source:"provider"});
};
function send(identity,origin=base){
  const headers={"Content-Type":"application/json","X-Veynholm":"play",Origin:origin};
  if(identity)headers["oai-authenticated-user-id"]=identity;
  return site.fetch(new Request(base+"/api/dialogue",{method:"POST",headers,body:JSON.stringify({event:"test-fixture",intent:"work"})}),env);
}
assert.equal((await send("")).status,401);
assert.equal((await send("fixture","https://example.org")).status,403);
assert.equal(calls,0);
const accepted=await send("fixture");
assert.equal(accepted.status,200);assert.equal(calls,1);
assert.deepEqual(await accepted.json(),{source:"provider"});
console.log("Site identity, same-origin and relay checks passed using a fixture identity.");
