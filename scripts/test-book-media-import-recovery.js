#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
assert.ok(app.includes("journalKey='nextshot-book-import-journal-v1'"));
assert.ok(app.includes("const key='nextshot-book-import-journal-v1'"));
assert.ok(app.includes('async function recoverPendingBookImport()'));
assert.ok(app.includes('await recoverPendingBookImport()'));
assert.ok(app.includes("decoded.forEach(a=>store.put(a.value,stagePrefix+a.id))"));
assert.ok(app.includes("stagedAssets.forEach((asset,i)=>{store.put(asset,journal.assetIds[i]);store.delete(journal.stagingIds[i]);})"));
assert.ok(app.includes("if(finalAssets.every(Boolean))"));
assert.ok(app.includes("if(stagedAssets.every(Boolean))"));
assert.ok(app.includes("if(journal.previousSerialized===null)localStorage.removeItem(STORE);else if(typeof journal.previousSerialized==='string')localStorage.setItem(STORE,journal.previousSerialized)"));
assert.ok(app.includes("Keep the journal if recovery cannot establish a safe state"));
assert.ok(!app.includes('store.clear()'),'Book import must not clear unrelated asset records');
assert.ok(app.includes("if(!requireAdmin('importBooksBackup'))return;"));
console.log('BOOK MEDIA RECOVERY SOURCE CONTRACT PASSED: committed, staged, rollback and ambiguous-state recovery are guarded. Browser/device crash-path tests remain required.');
