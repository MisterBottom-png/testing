import test from "node:test";
import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import {HostedLedger} from "../server/hosted/ledger.mjs";
test("hosted SQL reservations are shared, deduplicated and bounded across players and active time",()=>{
 const db=new DatabaseSync(":memory:"); let now=500000;
 const sql={exec(q,...args){return db.prepare(q).all(...args)}};
 const trans=fn=>{db.exec("BEGIN");try{const v=fn();db.exec("COMMIT");return v;}catch(err){db.exec("ROLLBACK");throw err;}};
 const a=new HostedLedger(sql,trans,()=>now),b=new HostedLedger(sql,trans,()=>now);
 const r=a.reserve("first","speech",0.13,"voice");
 assert.ok(r);assert.equal(b.reserve("first","speech",0.001,"voice"),null);
 assert.equal(b.reserve("next","speech",0.011,"voice"),null);
 assert.ok(b.reserve("reply","dialogue",0.045,"gemini"));
 assert.equal(a.reserve("another","decision",0.005,"jev"),null);
 a.finish(r,null,200,"uncertain");
 for(let i=0;i<24;i++)assert.ok(a.admit("player-one"));
 assert.equal(b.admit("player-one"),false);assert.ok(b.admit("player-two"));
 now+=7200000;b.touch();assert.ok(a.total()>0.17);
 for(let i=0;i<181;i++){now+=20000;a.touch();b.touch();}
 assert.equal(a.total(),0);assert.equal(a.reserve("first","speech",0.001,"voice"),null);
 db.close();
});
