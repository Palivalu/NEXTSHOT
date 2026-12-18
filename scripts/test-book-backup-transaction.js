#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
const start=app.indexOf('async function importBooksBackup(file){'),end=app.indexOf("\n$('#exportBooksBackup')",start);
if(start<0||end<0)throw new Error('Book backup importer is missing');
const code=app.slice(start,end);
const required=[
 "requireAdmin('importBooksBackup')",
 'validateBooksBackup(JSON.parse(await file.text()))',
 'data.assets.map(a=>({id:a.id,value:',
 'total>600*1024*1024',
 "const journal={version:1,previousSerialized,serialized,stagingIds,assetIds:",
 "localStorage.setItem(journalKey,JSON.stringify(journal))",
 "localStorage.setItem(STORE,serialized)",
 "stagePrefix+a.id",
 "store.put(a.value,stagePrefix+a.id)",
 "store.put(a.value,a.id)",
 "store.delete(id)",
 "localStorage.removeItem(journalKey)",
 'saved=next;persist()'
];
for(const token of required)if(!code.includes(token))throw new Error('Staged media restore missing '+token);
if(code.includes('store.clear()'))throw new Error('Live asset store must never be cleared during book import');
if(code.indexOf('validateBooksBackup')>code.indexOf('store.put(a.value,stagePrefix+a.id)'))throw new Error('Backup must be validated before staging');
if(!app.includes('async function recoverPendingBookImport()'))throw new Error('Crash recovery function is missing');
if(!app.includes('await recoverPendingBookImport()'))throw new Error('Crash recovery must run during startup after persistent state loads');
if(!app.includes("const key='nextshot-book-import-journal-v1'"))throw new Error('Recovery journal key is missing');
console.log('BOOK MEDIA IMPORT CONTRACT PASSED: validation, staging, journal, promotion, rollback path, unrelated asset preservation and startup crash recovery.');
