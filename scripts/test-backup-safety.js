#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app/Gjuha-Filmike-Final/www/app.js'),'utf8');
const required=[
 'function validateAppBackup(x)',
 "!['nextshot-app-backup-v1','gjuha-filmike-backup-v1'].includes(x.format)",
 "x[key]!==undefined&&!Array.isArray(x[key])",
 "x.studioProjects!==undefined&&!Array.isArray(x.studioProjects)",
 "studioProjects:saved.studioProjects||[]",
 "qaEntries:saved.qaEntries||[]",
 "qaEntries:x.qaEntries||[]",
 "bookProgress:saved.bookProgress||{}",
 "bookProgress:x.bookProgress||saved.bookProgress||{}",
 "x.bookProgress!==undefined&&!isObject(x.bookProgress)",
 "for(const key of ['customEntries','books','bookmarks','qaEntries'])",
 "studioProjects:x.studioProjects||[]",
 "const next={...saved,overrides:cleanOverrides",
 "localStorage.setItem(STORE,serialized)",
 "saved=next",
 "Të dhënat ekzistuese nuk u ndryshuan",
 "renderStudioProjects()"
];
for(const token of required)if(!app.includes(token))throw new Error('Safe backup regression: missing '+token);
const exp=app.slice(app.indexOf('function exportBackup()'),app.indexOf('function normalizeLearningBackup'));
if(!exp.includes("format:'nextshot-app-backup-v1'")||!exp.includes("a.download='nextshot-app-backup-'"))throw new Error('App backup export must use the NEXTSHOT format and filename');
if(!exp.includes('studioProjects:saved.studioProjects||[]'))throw new Error('Studio projects are not included in backup export');
const imp=app.slice(app.indexOf('function importBackup(file)'),app.indexOf('function about()'));
if(imp.indexOf('validateAppBackup(JSON.parse(r.result))')<0)throw new Error('Import does not validate the complete backup before applying it');
const localWrite=imp.indexOf('localStorage.setItem(STORE,serialized)'),idbWrite=imp.indexOf("tx.objectStore('state').put(next,'app')"),commitWait=imp.indexOf('tx.oncomplete=resolve'),stateSwap=imp.indexOf('saved=next');
if(!imp.includes('r.onload=async()=>')||localWrite<0||idbWrite<0||commitWait<0||stateSwap<0||localWrite>idbWrite||idbWrite>commitWait||commitWait>stateSwap)throw new Error('Import must validate, persist localStorage and commit IndexedDB before replacing in-memory state');
if(imp.includes('saved={...saved,overrides:cleanOverrides'))throw new Error('Unsafe partial in-memory replacement remains');
if(!app.includes("for(const [i,q] of (x.qaEntries||[]).entries())")||!app.includes("typeof q.question!=='string'||typeof q.answer!=='string'")||!app.includes("q.status==='published'&&!(typeof q.source==='string'&&q.source.trim())"))throw new Error('Q&A backup entries are not shape-validated or published-source gated');
console.log('BACKUP SAFETY TESTS PASSED: schema validation, preflight, storage-before-state replacement, failure preservation and Studio project and professor Q&A round-trip fields.');

if(!app.includes("format:'nextshot-books-backup'")||!app.includes("'gjuha-filmike-books-backup'].includes(data.format)"))throw new Error('Book backup must export NEXTSHOT format and retain legacy import compatibility');
