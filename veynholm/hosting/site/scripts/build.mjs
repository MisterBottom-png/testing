import {readdirSync,readFileSync,writeFileSync,mkdirSync,copyFileSync} from "node:fs";
import {join,relative,extname} from "node:path";
const mime={".woff":"font/woff",".woff2":"font/woff2",".txt":"text/plain; charset=utf-8",".html":"text/html; charset=utf-8",".css":"text/css",".js":"application/javascript",".json":"application/json",".webmanifest":"application/manifest+json",".webp":"image/webp",".svg":"image/svg+xml",".png":"image/png",".mp3":"audio/mpeg"};
const assets={};
function visit(dir){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const path=join(dir,entry.name);
    if(entry.isDirectory())visit(path);
    else assets["/"+relative("game",path)]=[mime[extname(path)]||"application/octet-stream",readFileSync(path).toString("base64")];
  }
}
visit("game");
mkdirSync("dist/server",{recursive:true});
mkdirSync("dist/.openai",{recursive:true});
copyFileSync(".openai/hosting.json","dist/.openai/hosting.json");
writeFileSync("dist/server/index.js","const assets="+JSON.stringify(assets)+";\n"+readFileSync("worker/entry.mjs","utf8"));
