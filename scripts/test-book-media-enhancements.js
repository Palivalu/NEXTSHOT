#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'nextshot-media-'));
try{
 for(const f of ['index.html','app.js','app.css'])fs.copyFileSync(path.join('app/Gjuha-Filmike-Final/www',f),path.join(tmp,f));
 cp.execFileSync(process.execPath,['scripts/apply-book-media-enhancements.js',tmp],{stdio:'pipe'});
 cp.execFileSync(process.execPath,['--check',path.join(tmp,'app.js')],{stdio:'pipe'});
 const html=fs.readFileSync(path.join(tmp,'index.html'),'utf8'),js=fs.readFileSync(path.join(tmp,'app.js'),'utf8'),css=fs.readFileSync(path.join(tmp,'app.css'),'utf8');
 for(const [label,ok] of [
 ['audio authoring control',html.includes('data-addblock="audio"')],
 ['audio upload MIME filter',js.includes("b.type==='audio'?'audio/*'")],
 ['audio preview and playback',js.includes('book-asset-audio')&&js.includes('book-reader-audio')],
 ['caption and alt metadata',js.includes('data-blockcaption')&&js.includes('data-blockalt')],
 ['rights metadata',js.includes('data-credit-rights')&&js.includes('rightsStatus')],
 ['reader credits',js.includes('book-reader-credit')],
 ['responsive media metadata styling',css.includes('.media-metadata{')]
 ])assert.ok(ok,'Missing '+label);
 cp.execFileSync(process.execPath,['scripts/apply-book-media-enhancements.js',tmp],{stdio:'pipe'});
 assert.equal(fs.readFileSync(path.join(tmp,'app.js'),'utf8'),js,'Enhancement patch must be idempotent');
 console.log('Book media enhancement tests passed: audio, captions, alt text, credits/rights, reader playback and idempotence.');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
