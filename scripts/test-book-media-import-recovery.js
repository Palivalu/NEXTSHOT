#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
assert.ok(app.includes("const journalKey='nextshot-book-import-journal-v1'"));
assert.ok(app.includes("const key='nextshot-book-import-journal-v1'"));
assert.ok(app.includes('async function recoverPendingBookImport()'));
assert.ok(app.includes('await recoverPendingBookImport()'));
assert.ok(app.includes("store.put(a.value,stagePrefix+a.id)"));
assert.ok(app.includes('store.put(req.result,journal.assetIds[i])'));
assert.ok(app.includes("localStorage.setItem(STORE,serialized)"));
assert.ok(app.includes("if(previousSerialized===null)localStorage.removeItem(STORE);else localStorage.setItem(STORE,previousSerialized)"));
assert.ok(!app.includes('store.clear()'),'Book import must not clear unrelated asset records');
assert.ok(app.includes("if(!requireAdmin('importBooksBackup'))return;"));
console.log('BOOK MEDIA RECOVERY SOURCE CONTRACT PASSED. The real IndexedDB failure/crash paths still require browser/device testing.');
