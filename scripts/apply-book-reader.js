#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const write=(n,s)=>fs.writeFileSync(path.join(dir,n),s,'utf8');

let html=read('index.html');
if(!html.includes('id="bookReaderView"')){
 const section=[
 ' <section id="bookReaderView" class="view book-reader-view">',
 '  <div class="book-reader-toolbar"><button type="button" class="back-btn" id="bookReaderBack">← <span>Biblioteka</span></button><span class="eyebrow">LEXUESI I LIBRIT</span></div>',
 '  <header class="book-reader-heading"><div id="bookReaderCover" class="book-reader-cover"></div><div><span class="eyebrow" id="bookReaderStatus">LIBËR</span><h1 id="bookReaderTitle">Titulli i librit</h1><p id="bookReaderDescription"></p><small id="bookReaderAuthor"></small></div></header>',
 '  <div class="book-reader-layout"><aside class="book-reader-outline"><div class="admin-section-head"><h2>Përmbajtja</h2><span id="bookReaderChapterCount">0</span></div><nav id="bookReaderToc" aria-label="Kapitujt e librit"></nav></aside><article class="book-reader-page"><div id="bookReaderContent"><div class="empty-state">Zgjidh një kapitull për të lexuar.</div></div></article></div>',
 ' </section>'
 ].join('\n');
 html=html.replace(' <section id="bookEditorView" class="view">',section+'\n <section id="bookEditorView" class="view">');
}
const descriptionField='<div class="field"><label>PËRSHKRIMI</label><textarea id="bookDescriptionInput" rows="3"></textarea></div>';
if(!html.includes('id="bookStatusInput"')){
 if(!html.includes(descriptionField))throw new Error('Book description field anchor missing.');
 html=html.replace(descriptionField,descriptionField+'<div class="field"><label>STATUSI I PUBLIKIMIT</label><select id="bookStatusInput"><option value="draft">Draft · Vetëm administrimi</option><option value="published">Publikuar · I dukshëm për studentët</option></select></div>');
}
if(!html.includes('class="active" data-libtab="books"')){
 html=html.replace('class="active" data-libtab="saved"','data-libtab="saved"');
 html=html.replace('data-libtab="books"','class="active" data-libtab="books"');
}
write('index.html',html);

html=html.replace('<b>Biblioteka ime</b><small>Ruaj terma dhe materiale</small>','<b>Librat dhe kapitujt</b><small>Lexo libra, kapituj dhe materiale</small>');
write('index.html',html);

let js=read('app.js');
js=js.replace("libTab='saved'","libTab='books'");
if(!js.includes('function openBookReader(')){
 js=js.replace("$('#bookDescriptionInput').value=b.description||'';", "$('#bookDescriptionInput').value=b.description||'';$('#bookStatusInput').value=b.status||'draft';");
 js=js.replace("b.description=$('#bookDescriptionInput').value.trim();b.updatedAt=", "b.description=$('#bookDescriptionInput').value.trim();b.status=$('#bookStatusInput').value;b.updatedAt=");
 js+='\n'+[
 "let activeReaderBookId=null,activeReaderChapterId=null,bookReaderUrls=[];",
 "function visibleBooks(){return (saved.books||[]).filter(b=>role==='admin'||b.status==='published').sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));}",
 "function renderLibrary(){const root=$('#libraryContent');if(!root)return;if(libTab==='saved'){const arr=(saved.bookmarks||[]).map(getEntry).filter(Boolean);root.innerHTML=arr.length?arr.map(e=>makeCard(e,'★')).join(''):'<div class=\"empty-state\">Ende nuk ke ruajtur terma. Shtyp yllin gjatë leximit për t’i mbajtur këtu.</div>';}else if(libTab==='notes'){const notes=saved.notes||{};const keys=Object.keys(notes);root.innerHTML=keys.length?keys.map(id=>{const e=getEntry(id);return '<div class=\"list-card\"><span class=\"list-mark\">✎</span><span class=\"list-copy\"><b>'+esc(e?.title||id)+'</b><small>'+esc(notes[id])+'</small></span></div>';}).join(''):'<div class=\"empty-state\">Shënimet personale do të shfaqen këtu.</div>';}else{renderBookShelf(root);}}",
 "async function renderBookShelf(root){const books=visibleBooks();root.innerHTML='<button type=\"button\" class=\"book-shelf-card builtin-book-card\" data-openbuiltinbook><span class=\"book-shelf-cover builtin-cover\">GF</span><span class=\"book-shelf-copy\"><small>REFERENCË · 426 TERMA</small><b>Gjuha Filmike · Fjalori A–Z</b><span>Fjalor alfabetik, kategori dhe lista analize.</span></span><span class=\"book-shelf-arrow\">↗</span></button>' +(books.length?books.map(b=>'<button type=\"button\" class=\"book-shelf-card\" data-openbook=\"'+esc(b.id)+'\"><span class=\"book-shelf-cover\" data-book-cover=\"'+esc(b.id)+'\">▤</span><span class=\"book-shelf-copy\"><small>'+((b.status||'draft')==='published'?'LIBËR I PUBLIKUAR':'DRAFT · ADMIN')+'</small><b>'+esc(b.name||'Libër pa titull')+'</b><span>'+esc(b.author||b.description||'Pa përshkrim')+'</span><small class=\"book-shelf-meta\">'+(b.chapters||[]).length+' kapituj · '+(b.chapters||[]).reduce((n,c)=>n+1+(c.children||[]).length,0)+' pjesë të dukshme</small></span><span class=\"book-shelf-arrow\">↗</span></button>').join(''):'<div class=\"empty-state\">'+(role==='admin'?'Nuk ka libra ende. Hyr te Unë → Administrimi për të krijuar librin e parë.':'Nuk ka ende libra të publikuar për studentët.')+'</div>');for(const b of books){if(!b.coverAssetId)continue;try{const asset=await getBookAsset(b.coverAssetId),target=root.querySelector('[data-book-cover=\"'+CSS.escape(b.id)+'\"]');if(asset?.blob&&target){const url=URL.createObjectURL(asset.blob);target.innerHTML='<img src=\"'+url+'\" alt=\"Kopertina e '+esc(b.name)+'\">';}}catch(e){console.warn('Book shelf cover unavailable',e);}}}",
 "function drawBookReaderToc(items,depth=0){return (items||[]).map((c,i)=>'<button type=\"button\" class=\"book-reader-chapter '+(c.id===activeReaderChapterId?'active':'')+'\" data-readchapter=\"'+esc(c.id)+'\" style=\"--depth:'+depth+'\"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+esc(c.title||'Kapitull pa titull')+'</b></button>'+drawBookReaderToc(c.children||[],depth+1)).join('');}",
 "function openBookReader(id){const b=(saved.books||[]).find(x=>x.id===id);if(!b)return;if(role!=='admin'&&b.status!=='published'){toast('Ky libër nuk është publikuar për studentët.');return;}activeReaderBookId=id;activeReaderChapterId=b.chapters?.[0]?.id||null;showView('bookReader');renderBookReader();}",
 "async function renderBookReader(){bookReaderUrls.forEach(URL.revokeObjectURL);bookReaderUrls=[];const b=(saved.books||[]).find(x=>x.id===activeReaderBookId);if(!b)return;$('#bookReaderTitle').textContent=b.name||'Libër pa titull';$('#bookReaderDescription').textContent=b.description||'';$('#bookReaderAuthor').textContent=b.author||'';$('#bookReaderStatus').textContent=b.status==='published'?'I PUBLIKUAR':'DRAFT · ADMIN';const chapters=b.chapters||[];$('#bookReaderChapterCount').textContent=chapters.length+' kapituj';$('#bookReaderToc').innerHTML=drawBookReaderToc(chapters)||'<div class=\"empty-state\">Ky libër ende nuk ka kapituj.</div>';const chapter=findChapter(chapters,activeReaderChapterId);if(!chapter){$('#bookReaderContent').innerHTML='<div class=\"empty-state\">Zgjidh një kapitull për të lexuar.</div>';return;}$('#bookReaderContent').innerHTML='<div class=\"book-reader-chapter-head\"><span class=\"eyebrow\">KAPITULL</span><h2>'+esc(chapter.title||'Kapitull pa titull')+'</h2></div>'+(chapter.blocks||[]).map(block=>block.type==='text'?'<section class=\"book-reader-text\">'+esc(block.content||'').replace(/\\n/g,'<br>')+'</section>':'<section class=\"book-reader-media\" data-reader-asset=\"'+esc(block.assetId||'')+'\"><span class=\"eyebrow\">'+(block.type==='image'?'FOTOGRAFI':block.type==='video'?'VIDEO':'DOKUMENT PDF')+'</span><p>'+esc(block.fileName||'Skedar')+'</p><div class=\"empty-state\">Po ngarkohet materiali…</div></section>').join('')||'<div class=\"empty-state\">Ky kapitull nuk ka ende përmbajtje.</div>';for(const block of chapter.blocks||[]){if(!block.assetId)continue;try{const asset=await getBookAsset(block.assetId),target=$('[data-reader-asset=\"'+block.assetId+'\"]');if(!asset?.blob||!target)continue;const url=URL.createObjectURL(asset.blob);bookReaderUrls.push(url);target.innerHTML=block.type==='image'?'<img class=\"book-reader-image\" src=\"'+url+'\" alt=\"'+esc(block.fileName||'Ilustrim')+'\">':block.type==='video'?'<video class=\"book-reader-video\" controls preload=\"metadata\" src=\"'+url+'\"></video>':'<iframe class=\"book-reader-pdf\" title=\"'+esc(block.fileName||'Dokument PDF')+'\" src=\"'+url+'\"></iframe>';}catch(e){console.warn('Book reader media unavailable',e);}}if(b.coverAssetId){try{const asset=await getBookAsset(b.coverAssetId);if(asset?.blob){const url=URL.createObjectURL(asset.blob);bookReaderUrls.push(url);$('#bookReaderCover').innerHTML='<img src=\"'+url+'\" alt=\"Kopertina e '+esc(b.name)+'\">';}}catch(e){}}else $('#bookReaderCover').textContent='GF';}",
 "document.addEventListener('click',e=>{const open=e.target.closest('[data-openbook]');if(open){openBookReader(open.dataset.openbook);return;}const builtin=e.target.closest('[data-openbuiltinbook]');if(builtin){showView('glossary');return;}const chapter=e.target.closest('[data-readchapter]');if(chapter){activeReaderChapterId=chapter.dataset.readchapter;renderBookReader();return;}if(e.target.closest('#bookReaderBack')){showView('library');libTab='books';$$('[data-libtab]').forEach(x=>x.classList.toggle('active',x.dataset.libtab==='books'));renderLibrary();return;}});"
 ].join('\n');
}
write('app.js',js);
let css=read('app.css');
css += '\n' + [
"/* Student-facing structured book shelf and reader */",
"#bookReaderView{padding-bottom:32px}",
".book-reader-toolbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}",
".book-reader-heading{display:grid;grid-template-columns:120px 1fr;gap:22px;align-items:center;padding:16px 0 24px;border-bottom:1px solid var(--line)}",
".book-reader-cover{width:120px;aspect-ratio:3/4;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line);color:var(--accent);font:24px 'DM Mono',monospace;overflow:hidden}",
".book-reader-cover img{width:100%;height:100%;object-fit:cover}",
".book-reader-heading h1{font:500 clamp(30px,5vw,48px)/1.08 'Playfair Display',serif;margin:8px 0}",
".book-reader-heading p,.book-reader-heading small{color:var(--muted);font-size:13px;line-height:1.6}",
".book-reader-layout{display:grid;grid-template-columns:minmax(220px,290px) minmax(0,1fr);gap:26px;margin-top:22px}",
".book-reader-outline{align-self:start;position:sticky;top:88px;border:1px solid var(--line);background:var(--surface);padding:12px;max-height:72vh;overflow:auto}",
".book-reader-outline .admin-section-head{margin:4px 0 12px}",
".book-reader-chapter{display:flex;align-items:flex-start;gap:10px;width:100%;min-height:48px;padding:12px 8px 12px calc(8px + var(--depth,0)*12px);border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--text);text-align:left}",
".book-reader-chapter>span{color:var(--accent);font:10px 'DM Mono',monospace;min-width:20px}",
".book-reader-chapter b{font-size:12px;line-height:1.45}",
".book-reader-chapter.active{background:rgba(228,182,107,.1);color:var(--accent)}",
".book-reader-page{min-width:0;padding:6px 0}",
".book-reader-chapter-head{padding:0 0 16px;border-bottom:1px solid var(--line);margin-bottom:20px}",
".book-reader-chapter-head h2{font:500 clamp(25px,4vw,38px)/1.15 'Playfair Display',serif;margin:8px 0}",
".book-reader-text{font:16px/1.85 'DM Sans',sans-serif;white-space:normal;margin:0 0 24px;overflow-wrap:anywhere}",
".book-reader-media{margin:20px 0;padding:14px;border:1px solid var(--line);background:var(--surface)}",
".book-reader-media>p{color:var(--muted);font-size:12px}",
".book-reader-image,.book-reader-video{display:block;width:100%;max-height:72vh;object-fit:contain}",
".book-reader-pdf{display:block;width:100%;height:70vh;border:0;background:#fff}",
".book-shelf-card{display:flex;align-items:center;gap:16px;width:100%;min-height:116px;margin:10px 0;padding:14px;border:1px solid var(--line);background:var(--surface);color:var(--text);text-align:left}",
".book-shelf-cover{width:66px;height:86px;flex:0 0 66px;display:grid;place-items:center;background:#24252a;border:1px solid #5d4d35;color:var(--accent);font:17px 'DM Mono',monospace;overflow:hidden}",
".book-shelf-cover img{width:100%;height:100%;object-fit:cover}",
".book-shelf-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:5px}",
".book-shelf-copy small{font:9px 'DM Mono',monospace;letter-spacing:.1em;color:var(--accent)}",
".book-shelf-copy b{font:500 20px 'Playfair Display',serif;overflow-wrap:anywhere}",
".book-shelf-copy>span{font-size:11px;line-height:1.5;color:var(--muted)}",
".book-shelf-copy .book-shelf-meta{font-size:10px}",
".book-shelf-arrow{font-size:20px;color:var(--accent)}",
".builtin-cover{background:#17181c}",
"@media(max-width:700px){.book-reader-layout{grid-template-columns:1fr;gap:16px}.book-reader-outline{position:relative;top:auto;max-height:36vh}.book-reader-heading{grid-template-columns:84px 1fr;gap:14px}.book-reader-cover{width:84px}.book-reader-text{font-size:15px}.book-shelf-card{gap:12px;padding:11px}.book-shelf-cover{width:56px;height:76px;flex-basis:56px}.book-shelf-copy b{font-size:17px}}"
].join('\n');
write('app.css',css);
const projectRoot=path.resolve(dir,'..');
const readmePath=path.join(projectRoot,'README.md');
if(fs.existsSync(readmePath)){
 let readme=fs.readFileSync(readmePath,'utf8');
 readme=readme.replace('GitHub Actions ndërton APK-në nga dega ku bëhet push (`main` ose `new-gjuha-filmike`) dhe ngarkon artefaktin `Gjuha-Filmike-APK`.','GitHub Actions ndërton APK-në nga dega `platform-foundation` për testim; dega `main` mbetet versioni stabil dhe nuk ndryshohet pa miratim.');
 const section='## Librat e strukturuar dhe lexuesi';
 if(!readme.includes(section)){
  readme+='\n\n'+section+'\n\n- Hyr te **Unë → Hyr si admin** dhe krijo fjalëkalimin lokal në pajisje.\n- Në panelin admin krijo libër, vendos titullin, autorin, përshkrimin dhe kopertinën.\n- Shto kapituj/nënkapituj dhe blloqe teksti, fotografie, video ose PDF.\n- Ruaj librin si **Draft** gjatë punës; zgjidh **Publikuar** dhe ruaje për ta shfaqur në Bibliotekën e studentit në të njëjtën pajisje.\n- Studentët hapin **Biblioteka → Librat** dhe zgjedhin librin për të lexuar kapitujt.\n- Kopjet rezervë përfshijnë strukturën dhe skedarët e lidhur. Ruaji para ndërrimit/pastrimit të pajisjes.\n\n**Kufizim:** publikimi dhe të dhënat janë lokale në këtë version. Nuk ka ende llogari reale mësimdhënësi/studenti, sinkronizim mes pajisjeve apo ruajtje cloud. Këto kërkojnë backend dhe politika server-side.\n';
 }
 fs.writeFileSync(readmePath,readme,'utf8');
}
console.log('Student-facing structured book shelf, chapter reader, media display and publish visibility added.');
