#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
function segment(start,end){const a=app.indexOf(start),b=app.indexOf(end,a+start.length);assert.ok(a>=0&&b>a,'missing source segment '+start);return app.slice(a,b);}
for(const token of [
 "const ADMIN_VIEWS=new Set(['admin','bookEditor'])",
 "function requireAdmin(action){if(role==='admin')return true;",
 "function showView(name,fromPop=false){if(ADMIN_VIEWS.has(name)&&!requireAdmin",
 "function persistBook(){if(!requireAdmin('persistBook'))return;",
 "function rollbackBookVersion(versionId){if(!requireAdmin('rollbackBookVersion'))return;",
 "function openBookEditor(id){if(!requireAdmin('openBookEditor'))return;",
 "function createBook(){if(!requireAdmin('createBook'))return;",
 "function editEntry(e,isNew=false){if(!requireAdmin('editEntry'))return;",
 "function importBackup(file){\n if(!requireAdmin('importBackup'))return;",
 "async function importBooksBackup(file){",
 "if(!requireAdmin('importBooksBackup'))return;",
 "function exportBooksBackup(){if(!requireAdmin('exportBooksBackup'))return;",
 "function exportLearningGraph(){if(!requireAdmin('exportLearningGraph'))return;",
 "adminActions.has(action)&&!requireAdmin('learning:'+action)",
 "if(!requireAdmin('block-file'))return;",
 "if(!requireAdmin('block-edit'))return;",
 "if(!requireAdmin('book-cover'))return;",
 "if(!requireAdmin('saveBook'))return;"
])assert.ok(app.includes(token),'missing authorization guard: '+token);
for(const token of [
 "if(!requireAdmin('movechapter'))return;",
 "if(!requireAdmin('removechapter'))return;",
 "if(!requireAdmin('moveblock'))return;",
 "if(!requireAdmin('removeblock'))return;",
 "if(!requireAdmin('addblock'))return;",
 "if(!requireAdmin('editcustom'))return;"
])assert.ok(app.includes(token),'missing delegated-handler guard: '+token);
// The student-owned personal paths remain available and are not routed through requireAdmin.
const noteStart=app.indexOf('function addNote()'),bookmarkStart=app.indexOf('function toggleBookmark()');
assert.ok(noteStart>=0&&bookmarkStart>noteStart,'personal note/bookmark handlers missing');
const notes=app.slice(noteStart,bookmarkStart);
assert.ok(notes.includes('saved.notes')&&!notes.includes('requireAdmin'),'personal note flow unexpectedly guarded or changed');
const bookmarkEnd=app.indexOf('\\nfunction ',bookmarkStart+1);
const bookmarks=app.slice(bookmarkStart,bookmarkEnd>bookmarkStart?bookmarkEnd:app.length);
assert.ok(bookmarks.includes('saved.bookmarks')&&!bookmarks.includes('requireAdmin'),'bookmark flow unexpectedly guarded or changed');
console.log('ROLE AUTHORIZATION SOURCE CONTRACT PASSED. This is a source-level regression test, not a browser/device authentication test.');
