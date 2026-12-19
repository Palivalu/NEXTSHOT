#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'app/Gjuha-Filmike-Final/www');
const file=path.join(dir,'app.js');
let js=fs.readFileSync(file,'utf8');
if(!js.includes('function nextshotChapterProgress(book)')){
 const anchor='function visibleBooks(){';
 if(!js.includes(anchor))throw new Error('Student progress migration: visibleBooks anchor missing');
 const helpers=`
function nextshotAllChapters(items,out=[]){for(const c of items||[]){out.push(c);nextshotAllChapters(c.children,out);}return out;}
function nextshotProgressKey(book){return String(book.id)+':v'+String(book.publishedVersion||1);}
function nextshotChapterProgress(book){const all=nextshotAllChapters(book.chapters||[]),state=(saved.bookProgress||{})[nextshotProgressKey(book)]||{completed:[]},done=new Set(state.completed||[]);return {total:all.length,completed:all.filter(c=>done.has(c.id)).length,percent:all.length?Math.round(all.filter(c=>done.has(c.id)).length/all.length*100):0,done};}
function nextshotToggleChapterComplete(){if(role==='admin'){toast('Progresi personal është vetëm për studentët.');return;}const book=(saved.books||[]).find(x=>x.id===activeReaderBookId),chapter=findChapter(book?.publishedSnapshot?.chapters||book?.chapters,activeReaderChapterId);if(!book||!chapter)return;const key=nextshotProgressKey(book),all={...(saved.bookProgress||{})},state={...(all[key]||{}),completed:[...((all[key]||{}).completed||[])]},at=state.completed.indexOf(chapter.id);if(at>=0)state.completed.splice(at,1);else state.completed.push(chapter.id);state.updatedAt=new Date().toISOString();all[key]=state;saved.bookProgress=all;persist();renderBookReader();renderLibrary();toast(at>=0?'Kapitulli u hoq nga të përfunduarit.':'Kapitulli u shënua i përfunduar.');}
`;
 js=js.replace(anchor,helpers+anchor);
 const heading="'<div class=\\\"book-reader-chapter-head\\\"><span class=\\\"eyebrow\\\">KAPITULL</span><h2>'+esc(chapter.title||'Kapitull pa titull')+'</h2></div>'";
 if(!js.includes(heading))throw new Error('Student progress migration: reader chapter heading anchor missing');
 const replacement="'<div class=\\\"book-reader-chapter-head\\\"><span class=\\\"eyebrow\\\">KAPITULL</span><h2>'+esc(chapter.title||'Kapitull pa titull')+'</h2>'+(role!=='admin'?'<button type=\\\"button\\\" class=\\\"reader-complete-btn '+(nextshotChapterProgress(b).done.has(chapter.id)?'is-complete':'')+'\\\" data-reader-complete><span>'+(nextshotChapterProgress(b).done.has(chapter.id)?'✓':'○')+'</span> '+(nextshotChapterProgress(b).done.has(chapter.id)?'Kapitull i përfunduar':'Shëno si të përfunduar')+'</button>':'')+'</div>'";
 js=js.replace(heading,replacement);
 const openAnchor="const chapter=e.target.closest('[data-readchapter]');";
 if(!js.includes(openAnchor))throw new Error('Student progress migration: chapter click anchor missing');
 js=js.replace(openAnchor,"if(e.target.closest('[data-reader-complete]')){nextshotToggleChapterComplete();return;}"+openAnchor);
 const shelfAnchor="+(b.chapters||[]).reduce((n,c)=>n+1+(c.children||[]).length,0)+' pjesë të dukshme</small>";
 if(js.includes(shelfAnchor))js=js.replace(shelfAnchor,"+(b.chapters||[]).reduce((n,c)=>n+1+(c.children||[]).length,0)+' pjesë të dukshme</small>'+(role!=='admin'?'<small class=\\\"book-progress-meta\\\">Progresi yt: '+nextshotChapterProgress(b).percent+'% · '+nextshotChapterProgress(b).completed+'/'+nextshotChapterProgress(b).total+' kapituj</small>':'')+");
 fs.writeFileSync(file,js,'utf8');
}
const cssFile=path.join(dir,'app.css');
let css=fs.readFileSync(cssFile,'utf8');
if(!css.includes('.reader-complete-btn{')){
 css+='\n/* NEXTSHOT student reading progress */\n.reader-complete-btn{display:inline-flex;align-items:center;gap:8px;margin-top:12px;padding:9px 13px;border:1px solid var(--line,#d9ddd8);border-radius:999px;background:var(--surface,#fff);color:var(--text,#202420);font:inherit;font-size:13px;cursor:pointer}.reader-complete-btn.is-complete{background:#e8f3eb;border-color:#b9d9c2;color:#245b35}.reader-complete-btn span{font-weight:700}.book-progress-meta{display:block;margin-top:5px;color:var(--muted,#68716a);font-size:12px}\n';
 fs.writeFileSync(cssFile,css,'utf8');
}
console.log('Applied student reading progress: completion by published book version, chapter controls and shelf percentage.');
