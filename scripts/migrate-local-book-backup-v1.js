#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const [backupPath, webPath, outputPath] = process.argv.slice(2);
if (!backupPath || !webPath || !outputPath) {
  console.error('Usage: node migrate-local-book-backup-v1.js <backup.json> <www-dir> <output-dir>');
  process.exit(2);
}
const backup = JSON.parse(fs.readFileSync(path.resolve(backupPath),'utf8'));
const web = path.resolve(webPath);
const output = path.resolve(outputPath);
const contentIndex = JSON.parse(fs.readFileSync(path.join(web,'content-index.json'),'utf8'));
const categoryIndex = JSON.parse(fs.readFileSync(path.join(web,'category-index.sq.json'),'utf8'));
if (backup.format !== 'gjuha-filmike-books-backup' || backup.version !== 1 || !Array.isArray(backup.books) || !Array.isArray(backup.assets)) {
  throw new Error('Unsupported local book backup format. Expected gjuha-filmike-books-backup v1.');
}
if (!backup.exportedAt || Number.isNaN(Date.parse(backup.exportedAt))) throw new Error('Backup must contain a valid exportedAt timestamp.');
const iso = value => {
  const date = value ? new Date(value) : new Date(backup.exportedAt);
  if (Number.isNaN(date.getTime())) throw new Error('Invalid timestamp: '+value);
  return date.toISOString();
};
const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const safeName = value => String(value || 'asset').replace(/[^A-Za-z0-9._-]+/g,'_').slice(0,100);
function decodeDataUrl(url) {
  const match = /^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(url || '');
  if (!match) throw new Error('Invalid data URL in backup asset.');
  return match[2] ? Buffer.from(match[3],'base64') : Buffer.from(decodeURIComponent(match[3]),'utf8');
}
const assetsById = new Map();
for (const asset of backup.assets) {
  if (!asset || typeof asset.id !== 'string' || assetsById.has(asset.id)) throw new Error('Invalid or duplicate asset ID in backup.');
  const bytes = decodeDataUrl(asset.data);
  const mimeType = asset.type || (/^data:([^;,]+)/.exec(asset.data)||[])[1] || 'application/octet-stream';
  assetsById.set(asset.id,{source:asset,bytes,mimeType});
}
fs.mkdirSync(path.join(output,'assets'),{recursive:true});
const mediaAssets = [];
for (const [id,item] of assetsById) {
  const fileName = item.source.name || id;
  const storedName = safeName(id)+'__'+safeName(fileName);
  const storagePath = 'assets/'+storedName;
  fs.writeFileSync(path.join(output,storagePath),item.bytes);
  mediaAssets.push({
    id,fileName,mimeType:item.mimeType,byteSize:item.bytes.length,sha256:hash(item.bytes),
    storageMode:'local-user',storagePath,offlineRequired:true,createdAt:iso(backup.exportedAt),processingStatus:'ready'
  });
}
const books = [], bookNodes = [], contentBlocks = [], bookVersions = [];
const usedNodeIds = new Set(), usedBlockIds = new Set();
function collectNodes(book,items,parentId,depth,prefix) {
  (items || []).forEach((chapter,index) => {
    const nodeId = chapter.id || ('chapter:'+book.id+':'+prefix.concat(index).join('.'));
    if (usedNodeIds.has(nodeId)) throw new Error('Duplicate chapter/node ID: '+nodeId);
    usedNodeIds.add(nodeId);
    const blockIds = [];
    (chapter.blocks || []).forEach((block,blockIndex) => {
      const blockId = block.id || ('block:'+nodeId+':'+(blockIndex+1));
      if (usedBlockIds.has(blockId)) throw new Error('Duplicate content block ID: '+blockId);
      usedBlockIds.add(blockId);
      const type = block.type;
      if (!['text','image','video','pdf'].includes(type)) throw new Error('Unsupported legacy block type '+type+' in '+blockId);
      const normalized = {id:blockId,bookNodeId:nodeId,type,orderIndex:blockIndex};
      if (type === 'text') normalized.text = String(block.content || '');
      else {
        if (!block.assetId || !assetsById.has(block.assetId)) throw new Error('Missing binary asset for block '+blockId);
        normalized.assetId = block.assetId;
      }
      if (block.caption) normalized.caption = String(block.caption);
      contentBlocks.push(normalized);
      blockIds.push(blockId);
    });
    bookNodes.push({
      id:nodeId,bookId:book.id,parentId:parentId || null,kind:depth===0?'chapter':'section',
      title:String(chapter.title || 'Kapitull pa titull'),orderIndex:index,contentBlockIds:blockIds
    });
    collectNodes(book,chapter.children||[],nodeId,depth+1,prefix.concat(index));
  });
}
for (const source of backup.books) {
  if (!source || typeof source.id !== 'string' || !source.id) throw new Error('A book is missing its stable ID.');
  if (books.some(x => x.id === source.id)) throw new Error('Duplicate book ID: '+source.id);
  const createdAt = iso(source.createdAt || backup.exportedAt);
  const updatedAt = iso(source.updatedAt || source.createdAt || backup.exportedAt);
  const status = source.status === 'published' ? 'published' : source.status === 'archived' ? 'archived' : source.status === 'unpublished' ? 'unpublished' : 'draft';
  if (source.coverAssetId && !assetsById.has(source.coverAssetId)) throw new Error('Missing cover asset for book '+source.id);
  const book = {
    id:source.id,title:String(source.name || 'Libër pa titull'),subtitle:String(source.subtitle || ''),
    language:'sq',authors:source.author?[String(source.author)]:[],description:String(source.description || ''),
    status,createdAt,updatedAt,sourceReference:'local-book-editor-backup-v1'
  };
  if (source.coverAssetId) book.coverAssetId = source.coverAssetId;
  const nodeStart = bookNodes.length, blockStart = contentBlocks.length;
  collectNodes(source,source.chapters||[],null,0,[]);
  const versionId = 'version:'+source.id+':1';
  book.currentVersionId = versionId;
  const versionBlocks = contentBlocks.slice(blockStart);
  const versionAssetIds = new Set([book.coverAssetId,...versionBlocks.map(block => block.assetId)].filter(Boolean));
  const versionSnapshot = {
    book,
    nodes:bookNodes.slice(nodeStart),
    blocks:versionBlocks,
    mediaAssets:mediaAssets.filter(asset => versionAssetIds.has(asset.id)).map(asset => ({id:asset.id,sha256:asset.sha256,byteSize:asset.byteSize,mimeType:asset.mimeType}))
  };
  bookVersions.push({
    id:versionId,bookId:source.id,versionNumber:1,parentVersionId:null,
    status:status==='published'?'published':'draft',
    changeSummary:'Migrim fillestar nga backup-i lokal v1',
    snapshotSha256:hash(Buffer.from(JSON.stringify(versionSnapshot),'utf8')),
    createdAt:updatedAt
  });
  books.push(book);
}
const categories = [], termCategoryLinks = [];
const termByFile = new Map(contentIndex.terms.map(term => [term.file,term]));
function flattenCategory(nodes,parentId,parentPath) {
  (nodes || []).forEach((node,index) => {
    if (typeof node === 'string') {
      const term = termByFile.get(node);
      if (!term) throw new Error('Category map points to missing glossary record: '+node);
      termCategoryLinks.push({
        termId:term.id,categoryId:parentId,orderIndex:index,
        sourceReference:'German Marker/index.xml :: '+parentPath.join(' > ')
      });
      return;
    }
    const nextPath = parentPath.concat(node.sourceName || node.name);
    const id = 'category:'+hash(nextPath.join('|')).slice(0,24);
    categories.push({
      id,parentId:parentId || null,name:node.name,sourceName:node.sourceName || node.name,
      sourceLocale:'de',orderIndex:index,sourceReference:'German Marker/index.xml :: '+nextPath.join(' > ')
    });
    flattenCategory(node.children||[],id,nextPath);
  });
}
flattenCategory(categoryIndex.tree,null,[]);
const terms = contentIndex.terms.map(term => ({
  id:term.id,title:term.title,language:'sq',sourcePage:'legacy/Lex/'+term.file,
  supplementalClassifications:(contentIndex.supplements||[]).includes(term.file)?['supplement']:[]
}));
const checklists = contentIndex.checks.map(item => ({
  id:item.id,title:item.title,language:'sq',sourceFolder:item.folder,
  sourcePage:'legacy/'+item.folder+'/'+item.file,
  sourceReference:'content-index.json'
}));
const bundle = {
  schemaVersion:1,exportedAt:iso(backup.exportedAt),books,bookNodes,bookVersions,contentBlocks,
  mediaAssets,categories,terms,termCategoryLinks,checklists,mediaCredits:[]
};
const schemaPath = path.resolve(__dirname,'../platform-data/schemas/library-bundle-v1.schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath,'utf8'));
const errors = [];
const unique = (arr,key,label) => {
  const seen = new Set();
  for (const item of arr) { const value=key(item); if(seen.has(value)) errors.push('Duplicate '+label+': '+value); seen.add(value); }
};
unique(bundle.books,x=>x.id,'book ID');
unique(bundle.bookNodes,x=>x.id,'book node ID');
unique(bundle.contentBlocks,x=>x.id,'content block ID');
unique(bundle.mediaAssets,x=>x.id,'media asset ID');
unique(bundle.categories,x=>x.id,'category ID');
const bookIds = new Set(books.map(x=>x.id));
const nodeIds = new Set(bookNodes.map(x=>x.id));
const blockIds = new Set(contentBlocks.map(x=>x.id));
const assetIds = new Set(mediaAssets.map(x=>x.id));
for (const node of bookNodes) {
  if (!bookIds.has(node.bookId)) errors.push('Node references unknown book '+node.id);
  if (node.parentId && !nodeIds.has(node.parentId)) errors.push('Node references unknown parent '+node.id);
}
for (const block of contentBlocks) {
  if (!nodeIds.has(block.bookNodeId)) errors.push('Block references unknown node '+block.id);
  if (block.assetId && !assetIds.has(block.assetId)) errors.push('Block references unknown asset '+block.id);
}
for (const book of books) {
  if (book.coverAssetId && !assetIds.has(book.coverAssetId)) errors.push('Book references unknown cover '+book.id);
  if (!bookVersions.some(v=>v.id===book.currentVersionId)) errors.push('Book references unknown current version '+book.id);
}
for (const link of termCategoryLinks) {
  if (!categories.some(c=>c.id===link.categoryId)) errors.push('Term link references unknown category '+link.categoryId);
  if (!terms.some(t=>t.id===link.termId)) errors.push('Term link references unknown term '+link.termId);
}
if (errors.length) throw new Error('Migration integrity failed:\n- '+errors.join('\n- '));
fs.mkdirSync(output,{recursive:true});
fs.writeFileSync(path.join(output,'library-bundle-v1.json'),JSON.stringify(bundle,null,2)+'\n');
console.log(JSON.stringify({
  books:books.length,nodes:bookNodes.length,blocks:contentBlocks.length,mediaAssets:mediaAssets.length,
  categories:categories.length,terms:terms.length,termCategoryLinks:termCategoryLinks.length,
  checklists:checklists.length,mediaCredits:0,output:output
},null,2));
