#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const write=(n,s)=>fs.writeFileSync(path.join(dir,n),s,'utf8');

let html=read('index.html');
const meta='<div class="result-meta"><span id="categoryCount">27 kategori</span><span>Struktura burimore</span></div>';
if(!html.includes('data-category-expand')){
 if(!html.includes(meta)) throw new Error('Category result meta anchor missing.');
 html=html.replace(meta,meta+'\n  <div class="category-toolbar"><span>SHFLETO STRUKTURËN</span><div><button type="button" data-category-expand>Hap të gjitha</button><button type="button" data-category-collapse>Mbyll të gjitha</button></div></div>');
}
write('index.html',html);

let js=read('app.js');
if(!js.includes("data-category-expand")){
 const anchor="const open=e.target.closest('[data-open]');";
 if(!js.includes(anchor)) throw new Error('Global click handler anchor missing.');
 js=js.replace(anchor,"const expandCategories=e.target.closest('[data-category-expand]');if(expandCategories){$('#categoryTree').querySelectorAll('details.category-group').forEach(x=>x.open=true);return;}const collapseCategories=e.target.closest('[data-category-collapse]');if(collapseCategories){$('#categoryTree').querySelectorAll('details.category-group').forEach(x=>x.open=false);return;}"+anchor);
}
js=js.replace("window.scrollTo({top:0,behavior:'smooth'});","window.scrollTo({top:0,behavior:'auto'});const main=$('#main');if(main)main.scrollTop=0;");
if(!js.includes("window.scrollTo({top:0,behavior:'auto'});const main=$('#main');if(main)main.scrollTop=0;")) throw new Error('Native document scroll reset was not applied.');
write('app.js',js);

let css=read('app.css');
css+=`

/* Mobile browsing and native vertical scrolling */
html,body{height:auto!important;min-height:100%;overflow-x:hidden!important;overflow-y:auto!important;touch-action:pan-y pinch-zoom;-webkit-overflow-scrolling:touch}
.app-shell{height:auto!important;min-height:100dvh;overflow:visible!important}
#main.main-content{height:auto!important;min-height:0;overflow:visible!important;padding-bottom:calc(var(--navH) + env(safe-area-inset-bottom) + 64px)}
.view,.view.active{height:auto!important;min-height:0;overflow:visible!important;transform:none}
#categoriesView{padding-bottom:calc(var(--navH) + env(safe-area-inset-bottom) + 48px)}
#categoryTree{padding-bottom:30px;touch-action:pan-y}
.category-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 0;border-bottom:1px solid var(--line);color:var(--muted);font:10px 'DM Mono',monospace;letter-spacing:.12em}
.category-toolbar>div{display:flex;gap:8px;flex-wrap:wrap}
.category-toolbar button{min-height:42px;padding:0 13px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--text);font:11px 'DM Sans',sans-serif;letter-spacing:0}
.category-toolbar button:first-child{border-color:#776348;color:var(--accent)}
.category-group>summary{min-height:68px;touch-action:pan-y}
.category-children{padding-bottom:18px}
.category-term{min-height:52px}
.bottom-nav{padding-bottom:calc(6px + env(safe-area-inset-bottom));}
@media(max-width:620px){.category-toolbar{align-items:flex-start;flex-direction:column}.category-toolbar>div{width:100%}.category-toolbar button{flex:1}}
`;

/* Android-safe native document scrolling: avoid a nested WebView scroll container */
css += `
@media(max-width:899px){
 html,body{width:100%;height:auto!important;min-height:100%;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior-y:auto;touch-action:pan-y pinch-zoom}
 body{position:relative}
 .app-shell{display:block;width:100%;height:auto!important;min-height:100dvh;overflow:visible!important}
 .topbar{position:sticky;top:0;z-index:20;height:calc(64px + env(safe-area-inset-top));padding-top:env(safe-area-inset-top)}
 #main.main-content{display:block;width:100%;height:auto!important;min-height:0;overflow:visible!important;overscroll-behavior: auto;touch-action:pan-y;padding-bottom:calc(var(--navH) + env(safe-area-inset-bottom) + 64px)}
 #main.main-content>.view,#main.main-content>.view.active{height:auto!important;min-height:0;overflow:visible!important;transform:none;animation:none}
 #main.main-content>.view.active{display:block}
 .bottom-nav{position:fixed;z-index:40;left:0;right:0;bottom:0;height:calc(var(--navH) + env(safe-area-inset-bottom));padding-bottom:calc(6px + env(safe-area-inset-bottom))}
 #categoriesView{padding-bottom:32px}
 #categoryTree{padding-bottom:48px}
}
`;

write('app.css',css);
console.log('Mobile scroll and category browsing improvements applied.');
