#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const web=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const lex=path.join(web,'legacy','Lex');
const html=name=>fs.readFileSync(path.join(lex,name),'utf8');
const content=JSON.parse(fs.readFileSync(path.join(web,'content-index.json'),'utf8'));
const countHtml=dir=>fs.readdirSync(dir).filter(x=>x.toLowerCase().endsWith('.html')).length;
const checks=[
 ['426 glossary terms',content.terms?.length===426],
 ['35 checklists',content.checks?.length===35],
 ['11 supplemental markers',content.supplements?.length===11],
 ['426 Albanian glossary pages',countHtml(lex)===426],
 ['18 Check pages',countHtml(path.join(web,'legacy','Check'))===18],
 ['17 MCheck pages',countHtml(path.join(web,'legacy','MCheck'))===17],
 ['catchlight key-light distinction',html('lex_catchlight.html').includes('dritën kryesore (key light)')],
 ['diffuser contrast-softening detail',html('lex_diffuser.html').includes('zonat me kontrast të lartë')],
 ['elliptical editing time-passage detail',html('lex_elliptical_editing.html').includes('përshtypjen se ka kaluar kohë')],
 ['pure hue definition detail',html('lex_hue.html').includes('nuk përmbajnë përzierje me ngjyra të tjera')],
 ['location translated to source meaning',html('lex_location.html').includes('pajiset me rekuizita dhe dekor ose pëson ndryshime ndërtimore')&&!html('lex_location.html').includes('ndryshuar vetëm pak')],
 ['wipe illustration is linked in Albanian page',html('lex_wipe.html').includes('src="Images/visual_wipe.png"')&&html('lex_wipe.html').includes('lw-src="Images/visual_wipe.png"')]
];
const supplementPages=[];
for(const file of fs.readdirSync(lex).filter(x=>x.endsWith('.html'))){
 if(html(file).includes('Plotësim:'))supplementPages.push(file);
}
if(supplementPages.length<18)checks.push(['at least 18 pages with source supplements',false]);
const failed=checks.filter(x=>!x[1]).map(x=>x[0]);
if(failed.length){console.error('Source completion validation failed: '+failed.join(', '));process.exit(1);}
console.log('Source completion validation passed: 426 terms, 35 checklists, 18+ supplemented entries, and all identified German-source detail gaps corrected.');
