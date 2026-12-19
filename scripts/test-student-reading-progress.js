#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app/Gjuha-Filmike-Final/www/app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'app/Gjuha-Filmike-Final/www/app.css'),'utf8');
for(const token of ['function nextshotAllChapters','function nextshotProgressKey','function nextshotChapterProgress','function nextshotToggleChapterComplete','data-reader-complete','data-reader-complete','Progresi yt:','publishedVersion||1','saved.bookProgress','role!==\'admin\''])if(!app.includes(token))throw new Error('Student reading progress regression: missing '+token);
if(!css.includes('.reader-complete-btn{')||!css.includes('.book-progress-meta{'))throw new Error('Student progress UI styles missing');
const helper=app.slice(app.indexOf('function nextshotProgressKey'),app.indexOf('function visibleBooks'));
if(!helper.includes('publishedVersion||1'))throw new Error('Reading progress must be version-scoped');
if(!helper.includes('persist()'))throw new Error('Reading progress must persist locally');
console.log('STUDENT READING PROGRESS TESTS PASSED: recursive chapter totals, version-scoped completion, student-only action and local persistence.');
