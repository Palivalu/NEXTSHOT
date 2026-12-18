#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'app/Gjuha-Filmike-Final/www');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const write=(n,s)=>fs.writeFileSync(path.join(dir,n),s,'utf8');
function replaceOnce(source,from,to,label){
  if(source.includes(to)) return source;
  if(!source.includes(from)) throw new Error('Expected source pattern missing: '+label);
  return source.replace(from,to);
}
let html=read('index.html');
html=replaceOnce(html,
  '<button class="secondary-btn" data-addblock="pdf">＋ PDF</button>',
  '<button class="secondary-btn" data-addblock="pdf">＋ PDF</button><button class="secondary-btn" data-addblock="audio">＋ Audio</button>',
  'audio block control');
write('index.html',html);

let js=read('app.js');
js=replaceOnce(js,
  "const label=b.type==='text'?'Tekst':b.type==='image'?'Fotografi':b.type==='video'?'Video':'Dokument PDF';",
  "const label=b.type==='text'?'Tekst':b.type==='image'?'Fotografi':b.type==='video'?'Video':b.type==='audio'?'Audio':'Dokument PDF';",
  'editor audio label');
js=replaceOnce(js,
  "const input=b.type==='text'?",
  "let input=b.type==='text'?",
  'mutable editor block input');
js=replaceOnce(js,
  "b.type==='image'?'image/*':b.type==='video'?'video/*':'.pdf,application/pdf'",
  "b.type==='image'?'image/*':b.type==='video'?'video/*':b.type==='audio'?'audio/*':'.pdf,application/pdf'",
  'audio file accept');
js=replaceOnce(js,
  ";return '<article class=\"chapter-block\">",
  ";if(b.type!=='text')input+='<div class=\"media-metadata\"><label>MBISHKRIMI<input type=\"text\" data-blockcaption=\"'+esc(b.id)+'\" value=\"'+esc(b.caption||'')+'\" maxlength=\"500\"></label>'+(b.type==='image'?'<label>TEKST ALTERNATIV (ALT)<input type=\"text\" data-blockalt=\"'+esc(b.id)+'\" value=\"'+esc(b.altText||'')+'\" maxlength=\"500\"></label>':'')+'<fieldset><legend>KREDITIMI I MATERIALIT</legend><label>Autori / krijuesi<input type=\"text\" data-credit-author=\"'+esc(b.id)+'\" value=\"'+esc(b.mediaCredit?.author||'')+'\" maxlength=\"240\"></label><label>Burimi<input type=\"text\" data-credit-source=\"'+esc(b.id)+'\" value=\"'+esc(b.mediaCredit?.source||'')+'\" maxlength=\"500\"></label><label>Licenca / leja<input type=\"text\" data-credit-license=\"'+esc(b.id)+'\" value=\"'+esc(b.mediaCredit?.license||'')+'\" maxlength=\"240\"></label><label>Statusi i të drejtave<select data-credit-rights=\"'+esc(b.id)+'\"><option value=\"unknown\" '+((b.mediaCredit?.rightsStatus||'unknown')==='unknown'?'selected':'')+'>I paverifikuar</option><option value=\"verified\" '+(b.mediaCredit?.rightsStatus==='verified'?'selected':'')+'>I verifikuar</option><option value=\"permission-required\" '+(b.mediaCredit?.rightsStatus==='permission-required'?'selected':'')+'>Kërkohet leje</option><option value=\"restricted\" '+(b.mediaCredit?.rightsStatus==='restricted'?'selected':'')+'>I kufizuar</option><option value=\"public-domain\" '+(b.mediaCredit?.rightsStatus==='public-domain'?'selected':'')+'>Domen publik</option></select></label></fieldset></div>';return '<article class=\"chapter-block\">",
  'media metadata editor fields');
js=replaceOnce(js,
  "const max=block.type==='video'?250*1024*1024:50*1024*1024;",
  "const max=block.type==='video'?250*1024*1024:block.type==='audio'?100*1024*1024:50*1024*1024;",
  'audio upload limit');
js=replaceOnce(js,
  "target.innerHTML=b.type==='image'?'<img class=\"book-asset-image\" src=\"'+url+'\" alt=\"'+esc(b.fileName||'Fotografi e kapitullit')+'\">':b.type==='video'?'<video class=\"book-asset-video\" controls preload=\"metadata\" src=\"'+url+'\"></video>':'<iframe class=\"book-asset-pdf\" title=\"'+esc(b.fileName||'Dokument PDF')+'\" src=\"'+url+'\"></iframe>';",
  "target.innerHTML=b.type==='image'?'<img class=\"book-asset-image\" src=\"'+url+'\" alt=\"'+esc(b.altText||b.fileName||'Fotografi e kapitullit')+'\">':b.type==='video'?'<video class=\"book-asset-video\" controls preload=\"metadata\" src=\"'+url+'\"></video>':b.type==='audio'?'<audio class=\"book-asset-audio\" controls preload=\"metadata\" src=\"'+url+'\"></audio>':'<iframe class=\"book-asset-pdf\" title=\"'+esc(b.fileName||'Dokument PDF')+'\" src=\"'+url+'\"></iframe>';",
  'editor audio preview');
const oldInput="$('#chapterBlocks').addEventListener('input',e=>{const t=e.target.closest('[data-blocktext]');if(!t)return;const c=activeChapter(),block=c?.blocks?.find(x=>x.id===t.dataset.blocktext);if(block){block.content=t.value;persist();}});";
const newInput="$('#chapterBlocks').addEventListener('input',e=>{if(!requireAdmin('block-edit'))return;const c=activeChapter();if(!c)return;const t=e.target.closest('[data-blocktext]');if(t){const block=c.blocks?.find(x=>x.id===t.dataset.blocktext);if(block){block.content=t.value;persist();}return;}const fields=[['data-blockcaption','caption'],['data-blockalt','altText'],['data-credit-author','author'],['data-credit-source','source'],['data-credit-license','license'],['data-credit-rights','rightsStatus']];for(const [attr,key] of fields){const el=e.target.closest('['+attr+']');if(!el)continue;const block=c.blocks?.find(x=>x.id===el.getAttribute(attr));if(!block)return;if(key==='caption'||key==='altText')block[key]=el.value;else{block.mediaCredit=block.mediaCredit||{id:block.id+'-credit',author:'',source:'',license:'',rightsStatus:'unknown'};block.mediaCredit[key]=el.value;}persist();return;}});";
js=replaceOnce(js,oldInput,newInput,'metadata persistence');
js=replaceOnce(js,
  "(block.type==='image'?'FOTOGRAFI':block.type==='video'?'VIDEO':'DOKUMENT PDF')",
  "(block.type==='image'?'FOTOGRAFI':block.type==='video'?'VIDEO':block.type==='audio'?'AUDIO':'DOKUMENT PDF')",
  'reader audio label');
js=replaceOnce(js,
  "<p>'+esc(block.fileName||'Skedar')+'</p><div class=\"empty-state\">Po ngarkohet materiali…</div></section>'",
  "<p>'+esc(block.fileName||'Skedar')+'</p>'+(block.caption?'<p class=\"book-reader-caption\">'+esc(block.caption)+'</p>':'')+(block.mediaCredit?.author||block.mediaCredit?.source?'<small class=\"book-reader-credit\">'+esc(block.mediaCredit.author||'')+(block.mediaCredit.source?' · '+esc(block.mediaCredit.source):'')+(block.mediaCredit.license?' · '+esc(block.mediaCredit.license):'')+'</small>':'')+'<div class=\"empty-state\">Po ngarkohet materiali…</div></section>'",
  'reader caption and credit');
js=replaceOnce(js,
  "target.innerHTML=block.type==='image'?'<img class=\"book-reader-image\" src=\"'+url+'\" alt=\"'+esc(block.fileName||'Ilustrim')+'\">':block.type==='video'?'<video class=\"book-reader-video\" controls preload=\"metadata\" src=\"'+url+'\"></video>':'<iframe class=\"book-reader-pdf\" title=\"'+esc(block.fileName||'Dokument PDF')+'\" src=\"'+url+'\"></iframe>';",
  "target.innerHTML=block.type==='image'?'<img class=\"book-reader-image\" src=\"'+url+'\" alt=\"'+esc(block.altText||block.fileName||'Ilustrim')+'\">':block.type==='video'?'<video class=\"book-reader-video\" controls preload=\"metadata\" src=\"'+url+'\"></video>':block.type==='audio'?'<audio class=\"book-reader-audio\" controls preload=\"metadata\" src=\"'+url+'\"></audio>':'<iframe class=\"book-reader-pdf\" title=\"'+esc(block.fileName||'Dokument PDF')+'\" src=\"'+url+'\"></iframe>';",
  'reader audio playback');
write('app.js',js);
let css=read('app.css');
if(!css.includes('.media-metadata{')) css+='\n.media-metadata{display:grid;gap:10px;margin:12px 0;padding:12px;border:1px solid var(--line);background:var(--surface)}.media-metadata label{display:grid;gap:5px;font-size:10px;letter-spacing:.06em;color:var(--muted)}.media-metadata input,.media-metadata select{width:100%;min-height:40px;padding:9px;background:var(--bg);color:var(--text);border:1px solid var(--line);font:13px inherit}.media-metadata fieldset{display:grid;gap:9px;border:1px solid var(--line);padding:10px}.media-metadata legend{font-size:10px;color:var(--muted)}.book-asset-audio,.book-reader-audio{display:block;width:100%;max-width:100%;margin:12px 0}.book-reader-caption{margin:8px 0;color:var(--text)}.book-reader-credit{display:block;color:var(--muted);font-size:11px;margin:6px 0 12px}\n';
write('app.css',css);
console.log('Book media enhancements applied: audio blocks, captions, image alt text and rights/credit metadata.');
