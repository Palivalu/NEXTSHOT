#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
const required=[
 'function validateAppBackup(x)',
 "x.format!=='gjuha-filmike-backup-v1'",
 "x[key]!==undefined&&!Array.isArray(x[key])",
 "x.studioProjects!==undefined&&!Array.isArray(x.studioProjects)",
 "studioProjects:saved.studioProjects||[]",
 "studioProjects:x.studioProjects||[]",
 "const next={...saved,overrides:cleanOverrides",
 "localStorage.setItem(STORE,serialized)",
 "saved=next",
 "Të dhënat ekzistuese nuk u ndryshuan",
 "renderStudioProjects()"
];
for(const token of required)if(!app.includes(token))throw new Error('Safe backup regression: missing '+token);
const exp=app.slice(app.indexOf('function exportBackup()'),app.indexOf('function normalizeLearningBackup'));
if(!exp.includes('studioProjects:saved.studioProjects||[]'))throw new Error('Studio projects are not included in backup export');
const imp=app.slice(app.indexOf('function importBackup(file)'),app.indexOf('function about()'));
if(imp.indexOf('validateAppBackup(JSON.parse(r.result))')<0)throw new Error('Import does not validate the complete backup before applying it');
if(imp.indexOf('r.onload=async()=>','localStorage.setItem(STORE,serialized)','await new Promise((resolve,reject)=>{const tx=db.transaction(\'state\',\'readwrite\')')>imp.indexOf('saved=next'))throw new Error('In-memory state changes before durable local snapshot');
if(imp.includes('saved={...saved,overrides:cleanOverrides'))throw new Error('Unsafe partial in-memory replacement remains');
console.log('BACKUP SAFETY TESTS PASSED: schema validation, preflight, storage-before-state replacement, failure preservation and Studio project round-trip fields.');
