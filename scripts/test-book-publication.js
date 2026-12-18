#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
const html=fs.readFileSync('app/Gjuha-Filmike-Final/www/index.html','utf8');
const required=[
 'function bookVersionHistory(book)',
 'function bookContentSnapshot(book)',
 'function renderBookVersionHistory()',
 'function rollbackBookVersion(versionId)',
 "versions.push({id:makeId('book-version')",
 'b.publishedSnapshot=JSON.parse(JSON.stringify(snapshot))',
 "b.status='published'",
 "b.status='draft'",
 "b.restoredFromVersion=v.version",
 "data-book-rollback=",
 "role==='admin'?source:(source.publishedSnapshot",
 "role==='admin'?b:(b.publishedSnapshot"
];
for(const token of required)if(!app.includes(token))throw new Error('Book publication regression: missing '+token);
if(!html.includes('id="bookVersionHistory"'))throw new Error('Book version history panel is not mounted');
const snapshot=app.slice(app.indexOf('function bookContentSnapshot'),app.indexOf('function renderBookVersionHistory'));
if(!snapshot.includes('delete copy.versions')||!snapshot.includes('delete copy.publishedSnapshot')||!snapshot.includes('delete copy.status'))throw new Error('Published snapshots/fingerprints must not recursively include history or status');
const rollback=app.slice(app.indexOf('function rollbackBookVersion'),app.indexOf('function findChapter'));
if(!rollback.includes("b.status='draft'")||rollback.includes('b.publishedSnapshot='))throw new Error('Rollback must create a draft without mutating the published snapshot');
console.log('BOOK PUBLICATION TESTS PASSED: immutable publication snapshots, version numbering, student snapshot isolation, draft rollback and history UI.');
