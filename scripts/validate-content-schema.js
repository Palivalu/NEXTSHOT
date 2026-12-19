#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const file = path.resolve(process.argv[2] || 'platform-data/schemas/library-bundle-v1.schema.json');
const schema = JSON.parse(fs.readFileSync(file,'utf8'));
const errors = [];
const required = (condition,message) => { if (!condition) errors.push(message); };
required(schema.$schema === 'https://json-schema.org/draft/2020-12/schema','Unexpected JSON Schema draft.');
required(schema.$id === 'urn:gjuha-filmike:library-bundle:v1','Unexpected schema identifier.');
required(schema.type === 'object','Bundle root must be an object.');
required(schema.$defs && ['book','bookNode','bookVersion','contentBlock','mediaAsset','category','term','termCategoryLink','checklist','mediaCredit'].every(key => schema.$defs[key]),'A required entity definition is missing.');
required(['schemaVersion','books','bookNodes','bookVersions','contentBlocks','mediaAssets','categories','terms','termCategoryLinks','checklists','mediaCredits'].every(key => (schema.required||[]).includes(key)),'Bundle root is missing a required collection.');
const refs = [];
function walk(value,where) {
  if (!value || typeof value !== 'object') return;
  if (typeof value.$ref === 'string') refs.push({ref:value.$ref,where});
  for (const [key,child] of Object.entries(value)) walk(child,where+'.'+key);
}
walk(schema,'schema');
for (const item of refs) {
  if (!item.ref.startsWith('#/$defs/')) { errors.push('Unsupported schema reference '+item.ref+' at '+item.where); continue; }
  const key = item.ref.slice('#/$defs/'.length);
  if (!schema.$defs[key]) errors.push('Unresolved schema reference '+item.ref+' at '+item.where);
}
const blockTypes = schema.$defs.contentBlock?.properties?.type?.enum || [];
for (const type of ['text','image','figure','video','audio','pdf','quote','table']) {
  required(blockTypes.includes(type),'Content block type missing: '+type);
}
const mediaRequired = schema.$defs.mediaAsset?.required || [];
for (const key of ['mimeType','byteSize','sha256','storageMode','offlineRequired']) {
  required(mediaRequired.includes(key),'Media asset contract is missing required field: '+key);
}
const creditRequired = schema.$defs.mediaCredit?.required || [];
for (const key of ['author','source','license','rightsStatus']) {
  required(creditRequired.includes(key),'Media credit contract is missing required field: '+key);
}
const checklistRequired = schema.$defs.checklist?.required || [];
for (const key of ['sourceFolder','sourcePage','language']) {
  required(checklistRequired.includes(key),'Checklist contract is missing required field: '+key);
}
if (errors.length) {
  console.error('CONTENT MODEL SCHEMA VALIDATION FAILED');
  for (const error of errors) console.error('- '+error);
  process.exit(1);
}
console.log('CONTENT MODEL SCHEMA VALIDATION PASSED ('+refs.length+' internal references).');
