import {mkdirSync,cpSync,existsSync} from "node:fs";
mkdirSync("dist",{recursive:true});
for(const p of ["index.html","manifest.webmanifest","robots.txt","sitemap.xml","src","data"]) if(existsSync(p)) cpSync(p,"dist/"+p,{recursive:true});
if(existsSync("public")) cpSync("public","dist",{recursive:true});
console.log("build OK em dist/");
