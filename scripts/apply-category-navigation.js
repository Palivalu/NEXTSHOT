#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const webDir = path.resolve(process.argv[2] || 'project/Gjuha-Filmike-Final/www');
const read = name => fs.readFileSync(path.join(webDir, name), 'utf8');
const write = (name, value) => fs.writeFileSync(path.join(webDir, name), value, 'utf8');

let html = read('index.html');
const glossaryIntro = '<div class="page-intro"><span class="eyebrow">REFERENCË</span><h1>Fjalori <em>A–Z</em></h1><p>Termat e gjuhës filmike, me shpjegime dhe lidhje mes koncepteve.</p></div>';
if (!html.includes(glossaryIntro)) throw new Error('Glossary intro anchor not found.');
if (!html.includes('id="categoriesView"')) {
  html = html.replace(
    glossaryIntro,
    glossaryIntro + '\n  <div class="category-launch"><button class="secondary-btn" data-go="categories">Shfleto sipas temave <span>↗</span></button><span>27 kategori · 136 vendosje burimore</span></div>'
  );
}
const checksAnchor = ' <section id="checksView" class="view">';
if (!html.includes(checksAnchor)) throw new Error('Checks view anchor not found.');
if (!html.includes('id="categoriesView"')) {
  const section = `
 <section id="categoriesView" class="view">
  <div class="page-intro"><span class="eyebrow">STRUKTURA E LIBRIT BURIMOR</span><h1>Shfleto sipas <em>temave</em></h1><p>Kategoritë dhe nënkategoritë ndjekin organizimin e librit burimor. Fjalori A–Z mbetet gjithmonë i disponueshëm.</p></div>
  <div class="search-bar"><span>⌕</span><input id="categorySearch" type="search" placeholder="Kërko brenda kategorive…" autocomplete="off"></div>
  <div class="result-meta"><span id="categoryCount">27 kategori</span><span>Struktura burimore</span></div>
  <div id="categoryTree" class="category-tree"></div>
 </section>
`;
  html = html.replace(checksAnchor, section + checksAnchor);
}
write('index.html', html);

let js = read('app.js');
if (!js.includes('let CATEGORY_INDEX')) {
  js = js.replace(
    "let DB={terms:[],checks:[]}, currentView=",
    "let DB={terms:[],checks:[]}, CATEGORY_INDEX={tree:[]}, currentView="
  );
}
if (!js.includes('function renderCategoryNodes(')) {
  const anchor = 'function renderChecks(){';
  if (!js.includes(anchor)) throw new Error('renderChecks anchor not found.');
  const code = `
function categoryNodeCount(nodes){return (nodes||[]).reduce((n,x)=>n+(typeof x==='string'?0:1+categoryNodeCount(x.children||[])),0);}
function categoryPlacementCount(nodes){return (nodes||[]).reduce((n,x)=>n+(typeof x==='string'?1:categoryPlacementCount(x.children||[])),0);}
function renderCategoryNodes(nodes,query=''){
 return (nodes||[]).map(node=>{
  if(typeof node==='string')return '';
  const children=node.children||[],nodeMatches=!!query&&node.name.toLowerCase().includes(query);
  let body='';
  if(children.length&&typeof children[0]==='string'){
   body=children.map(file=>{
    const e=DB.terms.find(t=>t.file===file);
    if(!e)return '';
    const hay=(e.title+' '+(e.text||'')+' '+file).toLowerCase();
    if(query&&!nodeMatches&&!hay.includes(query))return '';
    return '<button class="category-term" data-open="'+esc(e.id)+'"><span>'+esc(e.title)+'</span><span class="category-term-arrow">↗</span></button>';
   }).join('');
  }else body=renderCategoryNodes(children,nodeMatches?'':query);
  if(query&&!nodeMatches&&!body.trim())return '';
  const count=categoryPlacementCount(children);
  return '<details class="category-group" '+(query?'open':'')+'><summary><span>'+esc(node.name)+'</span><small>'+count+' vendosje</small></summary><div class="category-children">'+(body||'<div class="empty-state">Nuk u gjet përmbajtje në këtë kategori.</div>')+'</div></details>';
 }).join('');
}
function categoryUniqueTermCount(nodes){
 const files=[];
 const walk=a=>(a||[]).forEach(x=>typeof x==='string'?files.push(x):walk(x.children));
 walk(nodes);return new Set(files).size;
}
function renderCategories(){
 const root=$('#categoryTree');if(!root)return;
 const q=($('#categorySearch')?.value||'').trim().toLowerCase();
 root.innerHTML=renderCategoryNodes(CATEGORY_INDEX.tree||[],q)||'<div class="empty-state">Nuk u gjet asnjë kategori ose term.</div>';
 const placements=categoryPlacementCount(CATEGORY_INDEX.tree||[]);
 const categories=categoryNodeCount(CATEGORY_INDEX.tree||[]);
 $('#categoryCount').textContent=categories+' kategori · '+placements+' vendosje burimore';
}
`;
  js = js.replace(anchor, code + anchor);
}
js = js.replace(
  "b.dataset.view===name",
  "b.dataset.view===(name==='categories'?'glossary':name)"
);
js = js.replace(
  "if(name==='library')renderLibrary();if(name==='admin')renderAdmin();",
  "if(name==='library')renderLibrary();if(name==='admin')renderAdmin();if(name==='categories')renderCategories();"
);
js = js.replace(
  "$('#checkSearch').oninput=renderChecks;",
  "$('#checkSearch').oninput=renderChecks;$('#categorySearch').oninput=renderCategories;"
);
js = js.replace(
  "try{DB=await (await fetch('content-index.json')).json();}catch(e)",
  "try{DB=await (await fetch('content-index.json')).json();}catch(e)"
);
const dbLoad = "try{DB=await (await fetch('content-index.json')).json();}catch(e){console.error(e);toast('Nuk u lexua indeksi i materialit.');return;}";
if (!js.includes(dbLoad)) throw new Error('Database load anchor not found.');
if (!js.includes("fetch('category-index.sq.json')")) {
  js = js.replace(dbLoad, dbLoad + "try{CATEGORY_INDEX=await (await fetch('category-index.sq.json')).json();}catch(e){console.error('Category index unavailable',e);CATEGORY_INDEX={tree:[]};}");
}
if (!js.includes('body=children.map(file=>{') || js.includes('const unique=[...new Set(children)]')) throw new Error('Category renderer must preserve every source placement.');
write('app.js', js);

let css = read('app.css');
if (!css.includes('.category-tree{')) {
  css += `

/* Source-based category navigation */
.category-launch{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:18px 0 24px;color:var(--muted);font-size:12px}
.category-launch .secondary-btn{min-height:46px}
.category-tree{display:grid;gap:12px;margin-top:18px}
.category-group{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}
.category-group>summary{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:17px 18px;cursor:pointer;list-style:none;font-weight:600}
.category-group>summary::-webkit-details-marker{display:none}
.category-group>summary:after{content:'＋';color:var(--accent);font-size:18px;font-weight:400}
.category-group[open]>summary:after{content:'−'}
.category-group>summary small{color:var(--muted);font:11px 'DM Mono',monospace;white-space:nowrap}
.category-group[open]>summary{border-bottom:1px solid var(--line)}
.category-children{display:grid;gap:8px;padding:10px 12px 12px 18px}
.category-group .category-group{background:var(--surface2)}
.category-group .category-group>summary{padding:14px 15px}
.category-term{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:46px;padding:10px 13px;border:1px solid rgba(255,255,255,.06);border-radius:8px;background:rgba(255,255,255,.025);text-align:left}
.category-term:hover{border-color:var(--accent);background:rgba(228,182,107,.06)}
.category-term-arrow{color:var(--accent)}
@media(max-width:520px){.category-group>summary{padding:15px}.category-children{padding:8px}.category-launch{align-items:flex-start;flex-direction:column}}
`;
}
write('app.css', css);

const precachePath = path.join(webDir, 'precache-manifest.json');
if (fs.existsSync(precachePath)) {
  const files = JSON.parse(fs.readFileSync(precachePath, 'utf8'));
  if (!files.includes('./category-index.sq.json')) files.push('./category-index.sq.json');
  fs.writeFileSync(precachePath, JSON.stringify(files), 'utf8');
}

console.log('Category navigation patch applied.');
