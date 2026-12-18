#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const web = path.resolve(process.argv[2] || 'project/Gjuha-Filmike-Final/www');
const legacy = path.join(web, 'legacy');
const errors = [];
const fail = message => errors.push(message);
const readJson = file => JSON.parse(fs.readFileSync(path.join(web, file), 'utf8'));
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push.apply(out, walk(target));
    else if (entry.isFile()) out.push(target);
  }
  return out;
}
const content = readJson('content-index.json');
const categories = readJson('category-index.sq.json');
const precache = readJson('precache-manifest.json');
const terms = content.terms || [];
const checks = content.checks || [];
const termFiles = new Set(terms.map(x => x.file));
if (terms.length !== 426) fail('Expected 426 glossary entries; found ' + terms.length);
if (checks.length !== 35) fail('Expected 35 checklists; found ' + checks.length);
if (new Set(terms.map(x => x.id)).size !== terms.length) fail('Glossary IDs are not unique.');
if (new Set(terms.map(x => x.file)).size !== terms.length) fail('Glossary filenames are not unique.');
if (new Set(checks.map(x => x.id)).size !== checks.length) fail('Checklist IDs are not unique.');
if (!terms.every(x => x.title && x.text && x.search)) fail('A glossary record is missing title, text or search data.');
if (!checks.every(x => x.title && x.text && x.search)) fail('A checklist record is missing title, text or search data.');
const supplements = content.supplements || [];
if (supplements.length !== 11) fail('Expected 11 supplemental classifications; found ' + supplements.length);
if (!supplements.every(file => termFiles.has(file))) fail('A supplemental classification is not part of the 426 glossary entries.');
let categoryNodes = 0, categoryPlacements = 0;
const categoryPages = new Set();
function inspectTree(nodes) {
  for (const node of nodes || []) {
    if (typeof node === 'string') { categoryPlacements++; categoryPages.add(node); }
    else { categoryNodes++; inspectTree(node.children || []); }
  }
}
inspectTree(categories.tree);
if (categories.counts.categoryNodes !== 27 || categoryNodes !== 27) fail('Category node count mismatch: ' + categoryNodes);
if (categories.counts.placements !== 136 || categoryPlacements !== 136) fail('Category placement count mismatch: ' + categoryPlacements);
if (categories.counts.uniquePages !== 113 || categoryPages.size !== 113) fail('Unique category page count mismatch: ' + categoryPages.size);
const sourceFiles = walk(web);
const mediaExtForInventory = new Set(['.png','.jpg','.jpeg','.webp','.gif','.svg','.mp4','.webm','.mp3','.wav','.ogg','.pdf']);
const mediaInventory = sourceFiles.filter(file => mediaExtForInventory.has(path.extname(file).toLowerCase())).map(file => {
  const relative = path.relative(web, file).split(path.sep).join('/');
  return {path:relative, type:path.extname(file).slice(1).toLowerCase(), bytes:fs.statSync(file).size, offlineCached:precache.includes('./'+relative)};
}).sort((a,b) => a.path.localeCompare(b.path));
const mediaNotCached = mediaInventory.filter(asset => !asset.offlineCached);
if (mediaNotCached.length) fail('Media assets missing from offline precache ('+mediaNotCached.length+'): '+mediaNotCached.slice(0,20).map(x=>x.path).join('; '));
const inventory = {
  schemaVersion:1,
  generatedFrom:'Gjuha-Filmike-Final/www during GitHub Actions build',
  language:content.language || 'sq',
  germanSourceComparison:{
    archive:'de.ammma.filmsprache_1.5.0.zip',
    previousAudit:'docs/SOURCE-CONTENT-AUDIT.md and docs/CATEGORY-IMPORT-MAP.md',
    status:'Previously documented comparison; raw German archive is not included in this build ZIP, so binary revalidation remains pending.'
  },
  counts:{
    glossaryEntries:terms.length,
    checklistEntries:checks.length,
    Check:checks.filter(x => x.folder === 'Check').length,
    MCheck:checks.filter(x => x.folder === 'MCheck').length,
    supplementalClassifications:supplements.length,
    supplementalPagesAlsoInGlossary:supplements.filter(file => termFiles.has(file)).length,
    categoryNodes:categoryNodes,
    categoryPlacements:categoryPlacements,
    uniqueCategoryPages:categoryPages.size,
    mediaFiles:mediaInventory.length
  },
  categoryTree:categories.tree,
  glossaryEntries:terms.map(x => ({id:x.id,file:x.file,title:x.title,section:x.section || 'Fjalori',supplemental:supplements.includes(x.file)})),
  checklistEntries:checks.map(x => ({id:x.id,file:x.file,folder:x.folder,title:x.title,section:x.section || 'Listat e kontrollit'})),
  mediaAssets:mediaInventory
};
fs.writeFileSync(path.join(web,'content-inventory.sq.json'), JSON.stringify(inventory,null,2)+'\n');
const writtenInventory = JSON.parse(fs.readFileSync(path.join(web,'content-inventory.sq.json'),'utf8'));
if (writtenInventory.glossaryEntries.length !== terms.length || writtenInventory.checklistEntries.length !== checks.length || writtenInventory.mediaAssets.length !== mediaInventory.length) fail('Generated content inventory failed its round-trip check.');
if (!precache.includes('./content-inventory.sq.json')) precache.push('./content-inventory.sq.json');
fs.writeFileSync(path.join(web,'precache-manifest.json'), JSON.stringify(precache));
const allFiles = walk(web);
const fileSet = new Set(allFiles.map(file => path.resolve(file)));
for (const item of terms) if (!fileSet.has(path.resolve(legacy, 'Lex', item.file))) fail('Missing glossary page: legacy/Lex/' + item.file);
for (const item of checks) if (!fileSet.has(path.resolve(legacy, item.folder, item.file))) fail('Missing checklist page: legacy/' + item.folder + '/' + item.file);
for (const file of categoryPages) if (!fileSet.has(path.resolve(legacy, 'Lex', file))) fail('Missing category-linked page: legacy/Lex/' + file);
const htmlFiles = walk(legacy).filter(file => file.toLowerCase().endsWith('.html'));
let localMediaRefs = 0, remoteMediaRefs = 0;
const missingMedia = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:src|poster)\s*=\s*["']([^"']+)["']/gi)) {
    const value = match[1].trim();
    if (!value) continue;
    if (/^(?:https?:)?\/\//i.test(value)) { remoteMediaRefs++; continue; }
    if (/^(?:data:|blob:|#|javascript:|mailto:)/i.test(value)) continue;
    localMediaRefs++;
    const relative = decodeURIComponent(value.split('#')[0].split('?')[0]);
    const target = path.resolve(path.dirname(file), relative);
    if (!target.startsWith(path.resolve(legacy) + path.sep) || !fs.existsSync(target)) {
      missingMedia.push(path.relative(web, file) + ': ' + value);
    }
  }
}
if (missingMedia.length) fail('Missing/unsafe local media references (' + missingMedia.length + '): ' + missingMedia.slice(0,20).join('; '));
if (remoteMediaRefs) fail('Found ' + remoteMediaRefs + ' remote src/poster references; required learning media must be local.');
const manifestSet = new Set(precache);
for (const required of ['./content-index.json','./category-index.sq.json','./index.html','./app.js','./app.css']) {
  if (!manifestSet.has(required)) fail('Offline precache is missing ' + required);
}
const missingPrecache = precache.filter(item => !fs.existsSync(path.resolve(web, item.replace(/^\.\//,''))));
if (missingPrecache.length) fail('Precache manifest contains ' + missingPrecache.length + ' missing files.');
const mediaExt = new Set(['.png','.jpg','.jpeg','.webp','.gif','.svg','.mp4','.webm','.mp3','.wav','.ogg','.pdf']);
const mediaFiles = allFiles.filter(file => mediaExt.has(path.extname(file).toLowerCase()));
const mediaByExtension = {};
for (const file of mediaFiles) {
  const ext = path.extname(file).toLowerCase();
  mediaByExtension[ext] = (mediaByExtension[ext] || 0) + 1;
}
const summary = {
  webFiles: allFiles.length,
  htmlFiles: allFiles.filter(file => file.toLowerCase().endsWith('.html')).length,
  legacyHtmlPages: htmlFiles.length,
  glossaryEntries: terms.length,
  checklistEntries: checks.length,
  checkFolderSplit: {Check:checks.filter(x => x.folder === 'Check').length, MCheck:checks.filter(x => x.folder === 'MCheck').length},
  supplementalClassifications: supplements.length,
  supplementalFilesAlsoInGlossary: supplements.filter(file => termFiles.has(file)).length,
  categories: categoryNodes,
  categoryPlacements: categoryPlacements,
  uniqueCategoryPages: categoryPages.size,
  mediaFiles: mediaFiles.length,
  mediaByExtension: mediaByExtension,
  localMediaReferences: localMediaRefs,
  remoteMediaReferences: remoteMediaRefs,
  offlinePrecacheEntries: precache.length,
  missingPrecacheFiles: missingPrecache.length,
  missingLocalMediaReferences: missingMedia.length
};
if (errors.length) {
  console.error('CONTENT/MEDIA AUDIT FAILED');
  for (const error of errors) console.error('- ' + error);
  process.exit(1);
}
console.log('CONTENT/MEDIA AUDIT PASSED');
console.log(JSON.stringify(summary, null, 2));
