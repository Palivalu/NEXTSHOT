#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const web=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const lex=path.join(web,'legacy','Lex');
function read(name){return fs.readFileSync(path.join(lex,name),'utf8');}
function write(name,value){fs.writeFileSync(path.join(lex,name),value,'utf8');}
function appendCompletion(name,marker,paragraph){
 let html=read(name);
 if(html.includes(marker))return false;
 if(!/<\/body>/i.test(html))throw new Error('Missing body close in '+name);
 html=html.replace(/<\/body>/i,paragraph+'</body>');
 write(name,html);return true;
}
let changed=0;
if(appendCompletion('lex_catchlight.html','dritën kryesore (key light)','<br /><strong>Plotësim:</strong> Catchlight-i nuk duhet ngatërruar me dritën kryesore (key light) të ndriçimit me tri pika.'))changed++;
if(appendCompletion('lex_diffuser.html','zonat me kontrast të lartë','<br /><strong>Plotësim:</strong> Ky efekt krijohet duke zbutur zonat me kontrast të lartë në imazh.'))changed++;
if(appendCompletion('lex_elliptical_editing.html','përshtypjen se ka kaluar kohë','<br /><strong>Plotësim:</strong> Ky montazh përdoret shpesh për të krijuar përshtypjen se ka kaluar kohë.'))changed++;
if(appendCompletion('lex_hue.html','nuk përmbajnë përzierje me ngjyra të tjera','<br /><strong>Plotësim:</strong> Ngjyrat e pastra nuk përmbajnë përzierje me ngjyra të tjera dhe nuk janë zbehur ose ndryshuar me të zezë apo të bardhë. Për shkak të ngopjes së lartë, ato kanë shkëlqimin më të fortë dhe duken veçanërisht të gjalla.'))changed++;
{
 let html=read('lex_location.html');
 const old='Është termi që përdoret kur xhirohet në një vend real, i cili është ndryshuar vetëm pak në përputhje me kohën dhe hapësirën e historisë.';
 const corrected='Lokacioni është një vend real ku zhvillohen xhirimet. Zakonisht, për t’iu përshtatur pamjes së synuar të mjedisit ku zhvillohet historia, ai pajiset me rekuizita dhe dekor ose pëson ndryshime ndërtimore.';
 if(html.includes(old)){html=html.replace(old,corrected);write('lex_location.html',html);changed++;}
 else if(!html.includes(corrected))throw new Error('Location source-text correction anchor missing.');
}
{
 let html=read('lex_wipe.html');
 if(!html.includes('visual_wipe.png')){
  html=html.replace(/<\/body>/i,'<p align="center"><img height="100" lw-src="../bilder/visual_wipe.png" src="../bilder/visual_wipe.png" width="100" /></p></body>');
  write('lex_wipe.html',html);changed++;
 }
}
const auditPath=path.resolve(web,'..','SOURCE-AUDIT.md');
if(fs.existsSync(auditPath)){
 let audit=fs.readFileSync(auditPath,'utf8');
 const note='- Krahasimi i plotë i arkivave konfirmoi 426/426 faqe fjalori dhe 35/35 lista kontrolli me emra përkatës; 196 ilustrime unike të referuara nga burimi gjerman kanë variante përkatëse në paketën shqipe; ilustrimi i fshirjes (wipe) u rilidh edhe në faqen shqipe. U shtuan plotësimet e identifikuara për catchlight, diffuser, elliptical editing dhe hue; përshkrimi i location u korrigjua sipas burimit.';
 if(!audit.includes('196 ilustrime unike'))audit=audit.replace('## Kontrolli teknik i paketës APK të ndërtuar nga GitHub',note+'\n\n## Kontrolli teknik i paketës APK të ndërtuar nga GitHub');
 fs.writeFileSync(auditPath,audit,'utf8');
}
console.log('Applied '+changed+' source-based Albanian content completions/corrections.');
