const gateway = "https://veynholm-live.vitautas.eu";
const sites = new Set(["plague.vitautas.eu","veynholm-plague.misterbottom.chatgpt.site"]);
const fail = (status, msg) => Response.json({status:msg},{status,headers:{"Cache-Control":"no-store"}});
async function gatewayRequest(request,env,url,op) {
  const who=request.headers.get("oai-authenticated-user-id")||"";
  if(op==="status" && request.method!=="GET")return fail(405,"method");
  if(op!=="status"){
    if(!["decision","dialogue","speech","active"].includes(op))return fail(404,"operation");
    if(!who)return fail(401,"sign in");
    if(request.method!=="POST"||request.headers.get("Content-Type")!=="application/json"||request.headers.get("X-Veynholm")!=="play")return fail(403,"operation");
    const origin=request.headers.get("Origin");
    if(!origin || !sites.has(new URL(origin).hostname) || new URL(origin).protocol!=="https:" || origin!==url.origin)return fail(403,"origin");
  }
  if(!env.VEYNHOLM_SITE_TOKEN)return fail(503,"service unavailable");
  const headers={"Authorization":"Bearer "+env.VEYNHOLM_SITE_TOKEN};
  if(who) {
    const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(who));
    headers["X-Player"]=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");
  }
  let body;
  if(op!=="status"){
    if(!request.body)return fail(400,"body");
    const reader=request.body.getReader(), chunks=[];
    let n=0;
    for(;;) {
      const {value,done}=await reader.read();
      if(done)break;
      n+=value.length;
      if(n>8192){await reader.cancel();return fail(413,"request too large");}
      chunks.push(value);
    }
    const buf=new Uint8Array(n);
    let offset=0;
    for(const chunk of chunks){buf.set(chunk,offset);offset+=chunk.length;}
    body=buf;
    headers["Content-Type"]="application/json";
  }
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),13000);
  try{
    const reply=await fetch(gateway+"/"+op,{method:request.method,headers,body,redirect:"manual",signal:controller.signal});
    if (reply.status>=300 && reply.status<400) return fail(502,"unexpected gateway redirect");
    return new Response(reply.body,{status:reply.status,headers:{"Content-Type":reply.headers.get("Content-Type")||"application/json","Cache-Control":"private,no-store","X-Content-Type-Options":"nosniff","Vary":"Cookie"}});
  }catch(error){console.error("Veynholm gateway fetch",String(error.message).slice(0,200));return fail(503,"gateway unavailable");}finally{clearTimeout(timer);}
}
export default {
  async fetch(request,env){
    const url=new URL(request.url);
    if(url.pathname.startsWith("/api/"))return gatewayRequest(request,env,url,url.pathname.slice(5));
    if(request.method!=="GET"&&request.method!=="HEAD")return fail(405,"method");
    const path=url.pathname==="/"?"/index.html":url.pathname;
    const asset=Object.hasOwn(assets,path) && assets[path];
    if(!asset)return new Response("Not found",{status:404});
    const headers={"Content-Type":asset[0],"Cache-Control":path.startsWith("/assets/")?"public,max-age=31536000,immutable":"no-cache","X-Content-Type-Options":"nosniff"};
    return new Response(request.method==="HEAD"?null:Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers});
  }
};
