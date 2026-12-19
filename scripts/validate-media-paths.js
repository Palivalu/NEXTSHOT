#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const web=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const root=path.join(web,'legacy');
const files=[];
function walk(dir){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,ent.name);if(ent.isDirectory())walk(p);else if(ent.isFile()&&p.toLowerCase().endsWith('.html'))files.push(p);}}
walk(root);
const missing=[];let refs=0;
for(const file of files){
 const html=fs.readFileSync(file,'utf8');
 for(const m of html.matchAll(/(?:src|poster)\s*=\s*["']([^"']+)["']/gi)){
  const value=m[1].trim();
  if(!value||/^(?:https?:|data:|blob:|#|javascript:|mailto:)/i.test(value))continue;
  refs++;
  const local=decodeURIComponent(value.split('#')[0].split('?')[0]);
  const target=path.resolve(path.dirname(file),local);
  if(!target.startsWith(root+path.sep)&&target!==root) {missing.push(file+': unsafe path '+value);continue;}
  if(!fs.existsSync(target))missing.push(path.relative(web,file)+': '+value);
 }
}
if(missing.length){console.error('Broken local media/resource references ('+missing.length+'):\n'+missing.slice(0,80).join('\n'));process.exit(1);}
console.log('Verified '+refs+' local media/resource references across '+files.length+' legacy HTML pages; none are missing.');
