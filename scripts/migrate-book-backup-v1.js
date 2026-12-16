#!/usr/bin/env node
'use strict';

/**
 * Non-destructive converter for the current local book-backup format.
 * Usage: node scripts/migrate-book-backup-v1.js backup.json output-directory
 * The input is never modified. Media bytes are written under output-directory/media.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const iso = value => {
  const date = value ? new Date(value) : new Date(0);
  return Number.isNaN(date.getTime()) ? new Date(0).toISOString() : date.toISOString();
};
const safeId = (value, fallback) => {
  const id = String(value || fallback || '');
  if (!/^[A-Za-z0-9][A-Za-z0-9._:-]{0,159}$/.test(id)) {
    throw new Error('ID cannot be preserved under the v1 ID contract: ' + id);
  }
  return id;
};
function decodeDataUrl(value) {
  const match = /^data:([^;,]*);base64,([A-Za-z0-9+/=\r\n]+)$/.exec(value || '');
  if (!match) throw new Error('Unsupported or malformed media data URL.');
  return { mimeType: match[1] || 'application/octet-stream', bytes: Buffer.from(match[2], 'base64') };
}
function migrateBackup(backup, options = {}) {
  if (!backup || backup.format !== 'gjuha-filmike-books-backup' || backup.version !== 1 ||
      !Array.isArray(backup.books) || !Array.isArray(backup.assets)) {
    throw new Error('Input must be a version 1 Gjuha Filmike books backup.');
  }
  const exportedAt = iso(backup.exportedAt);
  const assetsById = new Map();
  for (const asset of backup.assets) {
    if (!asset || typeof asset.id !== 'string' || assetsById.has(asset.id)) {
      throw new Error('Missing or duplicate media asset ID.');
    }
    const decoded = decodeDataUrl(asset.data);
    const declaredMime = asset.type && asset.type !== 'application/octet-stream' ? asset.type : decoded.mimeType;
    if (declaredMime !== decoded.mimeType && decoded.mimeType !== 'application/octet-stream') {
      throw new Error('MIME mismatch for media asset ' + asset.id + '.');
    }
    const digest = crypto.createHash('sha256').update(decoded.bytes).digest('hex');
    if (Number.isFinite(asset.size) && asset.size > 0 && asset.size !== decoded.bytes.length) {
      throw new Error('Byte-size mismatch for media asset ' + asset.id + '.');
    }
    assetsById.set(asset.id, {
      id: safeId(asset.id), fileName: String(asset.name || asset.id),
      mimeType: declaredMime, byteSize: decoded.bytes.length, sha256: digest,
      storageMode: 'local-user', storagePath: 'media/' + safeId(asset.id) + path.extname(String(asset.name || 'asset')).slice(0, 12),
      offlineRequired: true, createdAt: exportedAt,
      processingStatus: 'ready', bytes: decoded.bytes
    });
  }

  const bundle = {
    schemaVersion: 1, exportedAt, books: [], bookNodes: [], bookVersions: [],
    contentBlocks: [], mediaAssets: [], categories: [], terms: [],
    termCategoryLinks: [], checklists: [], mediaCredits: []
  };
  const usedNodeIds = new Set(), usedBlockIds = new Set(), usedCreditIds = new Set(), referencedAssets = new Set();
  const allAssetIds = new Set(assetsById.keys());
  const claim = (set, id, kind) => {
    if (set.has(id)) throw new Error('Duplicate ' + kind + ' ID: ' + id);
    set.add(id); return id;
  };
  for (const legacyBook of backup.books) {
    if (!legacyBook || typeof legacyBook !== 'object') throw new Error('Invalid book record.');
    const bookId = safeId(legacyBook.id);
    const createdAt = iso(legacyBook.createdAt || exportedAt);
    const updatedAt = iso(legacyBook.updatedAt || createdAt);
    const status = ['draft','review','published','unpublished','archived'].includes(legacyBook.status)
      ? legacyBook.status : 'draft';
    const versionId = safeId(bookId + '.version.1');
    const nodeIds = [], blockIds = [];
    const coverAssetId = legacyBook.coverAssetId ? safeId(legacyBook.coverAssetId) : undefined;
    if (coverAssetId) referencedAssets.add(coverAssetId);

    function visit(chapters, parentId, depth) {
      if (!Array.isArray(chapters)) return;
      chapters.forEach((chapter, index) => {
        if (!chapter || typeof chapter !== 'object') throw new Error('Invalid chapter in book ' + bookId);
        const nodeId = safeId(chapter.id);
        claim(usedNodeIds, nodeId, 'book node');
        nodeIds.push(nodeId);
        const ownBlocks = [];
        const node = {
          id: nodeId, bookId, parentId: parentId || null,
          kind: depth === 0 ? 'chapter' : 'section',
          title: String(chapter.title || 'Pa titull'),
          orderIndex: index, contentBlockIds: ownBlocks,
          sourceNodeId: nodeId, createdAt: iso(chapter.createdAt || createdAt),
          updatedAt: iso(chapter.updatedAt || updatedAt)
        };
        bundle.bookNodes.push(node);
        (chapter.blocks || []).forEach((block, blockIndex) => {
          if (!block || typeof block !== 'object') throw new Error('Invalid content block in ' + nodeId);
          const blockId = safeId(block.id || nodeId + '.block.' + blockIndex);
          claim(usedBlockIds, blockId, 'content block');
          const typeMap = {text:'text',image:'image',video:'video',pdf:'pdf',audio:'audio'};
          const type = typeMap[block.type];
          if (!type) throw new Error('Unsupported legacy block type "' + block.type + '" in ' + nodeId);
          const item = {id:blockId,bookNodeId:nodeId,type,orderIndex:blockIndex};
          if (type === 'text') item.text = String(block.content || '');
          else {
            const assetId = safeId(block.assetId);
            if (!allAssetIds.has(assetId)) throw new Error('Missing backup media for asset ' + assetId);
            item.assetId = assetId; referencedAssets.add(assetId);
            if (block.caption) item.caption = String(block.caption);
            if (block.altText) item.altText = String(block.altText);
            if (block.mediaCredit && typeof block.mediaCredit === 'object') {
              const credit = block.mediaCredit;
              const creditId = safeId(credit.id || blockId + '.credit');
              claim(usedCreditIds, creditId, 'media credit');
              const rights = ['verified','permission-required','restricted','public-domain','unknown'].includes(credit.rightsStatus)
                ? credit.rightsStatus : 'unknown';
              const record = {
                id:creditId, author:String(credit.author || ''),
                source:String(credit.source || 'Not provided'),
                license:String(credit.license || 'Not provided'),
                rightsStatus:rights
              };
              if (credit.attribution) record.attribution = String(credit.attribution);
              if (credit.acquiredAt) record.acquiredAt = String(credit.acquiredAt);
              if (Array.isArray(credit.restrictions)) record.restrictions = credit.restrictions.map(String);
              if (credit.notes) record.notes = String(credit.notes);
              bundle.mediaCredits.push(record);
              item.sourceCreditId = creditId;
            }
          }
          bundle.contentBlocks.push(item); ownBlocks.push(blockId); blockIds.push(blockId);
        });
        visit(chapter.children || [], nodeId, depth + 1);
      });
    }
    visit(legacyBook.chapters || [], null, 0);
    const snapshot = {
      book: legacyBook,
      nodes: bundle.bookNodes.filter(x => x.bookId === bookId),
      blocks: bundle.contentBlocks.filter(x => nodeIds.includes(x.bookNodeId))
    };
    const snapshotSha256 = crypto.createHash('sha256').update(JSON.stringify(snapshot)).digest('hex');
    const book = {
      id:bookId, slug:legacyBook.slug || bookId,
      title:String(legacyBook.name || 'Libër pa titull'),
      subtitle:String(legacyBook.subtitle || ''),
      language:String(legacyBook.language || 'sq'),
      authors:legacyBook.author ? [String(legacyBook.author)] : [],
      contributors:[], description:String(legacyBook.description || ''),
      status, currentVersionId:versionId, sourceReference:'gjuha-filmike-books-backup-v1',
      createdAt, updatedAt
    };
    if (coverAssetId) book.coverAssetId = coverAssetId;
    bundle.books.push(book);
    bundle.bookVersions.push({
      id:versionId,bookId,versionNumber:1,parentVersionId:null,
      status:status === 'published' ? 'published' : status === 'review' ? 'review' : 'draft',
      changeSummary:'Migrim jo-shkatërrues nga rezervimi lokal v1.',
      snapshotSha256,createdAt
    });
  }
  for (const id of referencedAssets) {
    const asset = assetsById.get(id);
    if (!asset) throw new Error('Referenced asset is absent from backup: ' + id);
    const {bytes, ...metadata} = asset;
    bundle.mediaAssets.push(metadata);
    if (options.writeMedia) {
      const target = path.join(options.writeMedia, path.basename(metadata.storagePath));
      fs.mkdirSync(path.dirname(target), {recursive:true});
      fs.writeFileSync(target, bytes, {flag:'wx'});
    }
  }
  return bundle;
}
module.exports = {migrateBackup, decodeDataUrl};

if (require.main === module) {
  const input = process.argv[2], output = process.argv[3];
  if (!input || !output) {
    console.error('Usage: node scripts/migrate-book-backup-v1.js backup.json output-directory');
    process.exit(2);
  }
  try {
    const backup = JSON.parse(fs.readFileSync(input, 'utf8'));
    fs.mkdirSync(output, {recursive:true});
    const bundle = migrateBackup(backup, {writeMedia:path.join(output,'media')});
    const out = path.join(output,'library-bundle-v1.json');
    fs.writeFileSync(out, JSON.stringify(bundle,null,2)+'\n', {flag:'wx'});
    console.log('Migration passed: '+bundle.books.length+' books, '+bundle.bookNodes.length+
      ' nodes, '+bundle.contentBlocks.length+' blocks, '+bundle.mediaAssets.length+' media assets.');
    console.log('Bundle: '+out);
  } catch (error) {
    console.error('Migration failed: '+error.message);
    process.exit(1);
  }
}
