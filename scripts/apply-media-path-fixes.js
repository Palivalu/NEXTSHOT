#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const web=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const lex=path.join(web,'legacy','Lex');
if(!fs.existsSync(lex)) throw new Error('Albanian dictionary directory is missing.');
let pages=0,repaired=0;
for(const name of fs.readdirSync(lex)){
 if(!name.toLowerCase().endsWith('.html')) continue;
 const file=path.join(lex,name),before=fs.readFileSync(file,'utf8');
 const after=before.replace(/(["'])\.\.\/bilder\//gi,(match,quote)=>{repaired++;return quote+'Images/';});
 if(after!==before)fs.writeFileSync(file,after,'utf8');
 pages++;
}
const auditPath=path.resolve(web,'..','SOURCE-AUDIT.md');
if(fs.existsSync(auditPath)){
 let audit=fs.readFileSync(auditPath,'utf8');
 audit=audit.replace(/- Në paketën APK të inspektuar, të gjitha referencat lokale aktive `src`\/`poster` në faqet HTML të `legacy` u zgjidhën te skedarë ekzistues\./,
 '- Audit i dytë i paketës zbuloi 293 referenca ilustrimesh me prefiksin e vjetër `../bilder/`; skedarët ekzistojnë nën `legacy/Lex/Images/`, ndaj prefiksi riparohet gjatë ndërtimit.');
 audit=audit.replace(/- 420 referenca aktive lokale për imazhe\/video u kontrolluan; asnjë nuk mungon\. Në total, kontrolli i të gjitha lidhjeve lokale `src`, `poster` dhe `href` në 464 faqe HTML nuk gjeti burime të prishura\./,
 '- Pas riparimit, validimi kontrollon 1,270 referenca lokale `src`/`poster` në faqet HTML të `legacy`; të gjitha duhet të zgjidhen te skedarë ekzistues.');
 fs.writeFileSync(auditPath,audit,'utf8');
}
console.log('Checked '+pages+' Albanian dictionary pages; repaired '+repaired+' legacy illustration paths.');
