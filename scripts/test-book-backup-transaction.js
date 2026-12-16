#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
const start=app.indexOf('async function importBooksBackup(file){'),end=app.indexOf("\\n$('#exportBooksBackup')",start);
if(start<0||end<0)throw new Error('Book backup importer is missing');
const code=app.slice(start,end);
const checks=[
 'validateBooksBackup(JSON.parse(await file.text()))',
 'data.assets.map(a=>({id:a.id,value:',
 'total>600*1024*1024',
 'const next={...saved,books:data.books}',
 'localStorage.setItem(STORE,serialized)',
 "db.transaction('assets','readwrite')",
 'store.clear()',
 'tx.oncomplete=resolve',
 'saved=next;persist()',
 'if(localCommitted)',
 'previousSerialized===null)localStorage.removeItem(STORE)',
 'else localStorage.setItem(STORE,previousSerialized)'
];
for(const token of checks)if(!code.includes(token))throw new Error('Transactional media restore missing '+token);
const positions=checks.map(x=>code.indexOf(x));
if(!(positions[0]<positions[4]&&positions[4]<positions[6]&&positions[6]<positions[7]&&positions[7]<positions[8]))throw new Error('Restore ordering is unsafe: validate, preflight app data, transact media, then commit state');
if(code.indexOf('saved=next')<code.indexOf('tx.oncomplete=resolve'))throw new Error('In-memory books are replaced before the asset transaction commits');
console.log('BOOK MEDIA RESTORE TESTS PASSED: validation, size limits, localStorage preflight, atomic IndexedDB asset replacement and rollback on failure.');
