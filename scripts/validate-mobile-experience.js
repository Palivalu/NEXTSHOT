#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const read=n=>fs.readFileSync(path.join(dir,n),'utf8');
const html=read('index.html'),js=read('app.js'),css=read('app.css');
const checks=[
 ['category toolbar',html.includes('class="category-toolbar"')],
 ['expand all control',html.includes('data-category-expand')],
 ['collapse all control',html.includes('data-category-collapse')],
 ['category search opens matching branches',js.includes("nodeMatches=!!query&&normalizeFilmSearch(node.name).includes(query)")&&js.includes("(query?'open':'')")],
 ['expand handler',js.includes("closest('[data-category-expand]')")],
 ['collapse handler',js.includes("closest('[data-category-collapse]')")],
 ['native document scrolling on Android',/html,body\{[^}]*height:auto!important[^}]*overflow-y:auto!important/.test(css)&&/\.app-shell\{display:block[^}]*height:auto!important[^}]*overflow:visible!important/.test(css)],
 ['main content does not trap scrolling',/#main\.main-content\{[^}]*overflow:visible!important/s.test(css)],
 ['top safe-area inset',/\.topbar\{[^}]*padding-top:env\(safe-area-inset-top\)/.test(css)],
 ['bottom navigation stays fixed',/\.bottom-nav\{position:fixed[^}]*bottom:0/.test(css)],
 ['native vertical scrolling',/overflow-y:auto!important/.test(css)],
 ['section navigation resets native page scroll',/window\.scrollTo\(\{top:0,behavior:'auto'\}\);const main=\$\('#main'\);if\(main\)main\.scrollTop=0/.test(js)],
 ['touch vertical pan',/touch-action:pan-y/.test(css)],
 ['content clears bottom navigation',/#main\.main-content[^{]*\{[^}]*padding-bottom:[^}]*env\(safe-area-inset-bottom\)/s.test(css)],
 ['category bottom clearance',/#categoriesView[^{]*\{[^}]*padding-bottom:[^}]*env\(safe-area-inset-bottom\)/s.test(css)]
];
const failed=checks.filter(x=>!x[1]).map(x=>x[0]);
if(failed.length){console.error('Mobile experience validation failed: '+failed.join(', '));process.exit(1);}
console.log('Mobile experience validation passed: vertical scrolling, safe bottom clearance and category expand/collapse controls.');
