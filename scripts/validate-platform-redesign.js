#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const js=fs.readFileSync(path.join(dir,'app.js'),'utf8');
const css=fs.readFileSync(path.join(dir,'app.css'),'utf8');
const requiredViews=['homeView','glossaryView','categoriesView','checksView','libraryView','bookReaderView','bookEditorView','theoryView','directingView','screenwritingView','generativeView','visualView','editingView','actingView','productionDesignView','soundView','productionView','animationView','learningView','studioView'];
const missing=requiredViews.filter(id=>!html.includes('id="'+id+'"'));
if(missing.length)throw Error('Missing platform destinations: '+missing.join(', '));
for(const token of ['id="homeSearch"','id="homeSearchResults"','data-go="glossary"','data-go="categories"','data-go="checks"','data-go="library"','class="new-rail"','class="bottom-nav"']){
 if(!html.includes(token))throw Error('Missing redesigned interface element: '+token);
}
if(!js.includes("const go=e.target.closest('[data-go]')"))throw Error('New destination navigation is not wired.');
if(!js.includes('function renderHomeSearchResults(')||!js.includes("$('#homeSearch').oninput"))throw Error('Home search is not wired.');
if(!js.includes('DB.terms.filter('))throw Error('Home search does not query the real glossary index.');
if(!js.includes('data-open="'))throw Error('Home search results are missing working term links.');
if(!html.includes('Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.'))throw Error('Platform tagline wording is incorrect.');
if(html.includes('Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe krijuar film.'))throw Error('Disallowed wording remains in the platform tagline.');
const searchStart=js.indexOf('function renderHomeSearchResults('),searchEnd=js.indexOf('function bind(',searchStart);
const searchCode=js.slice(searchStart,searchEnd<0?undefined:searchEnd);
if(searchCode.includes('allTerms().filter('))throw Error('Home search references an undefined allTerms helper.');
if(!js.includes("showView(destination)")&&!js.includes("showView(go.dataset.go)"))throw Error('New destinations do not route to their matching views.');
if(!css.includes('.new-hero')||!css.includes('.new-rail')||!css.includes('env(safe-area-inset-bottom)')||!css.includes('prefers-reduced-motion'))throw Error('Responsive or accessibility styling is missing.');
console.log('Platform validation passed: '+requiredViews.length+' destinations, wired home search/navigation, responsive shell and preserved reader/editor surfaces.');
