#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || 'project/Gjuha-Filmike-Final/www');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const html = read('index.html');
const js = read('app.js');
const css = read('app.css');
const requiredHtml = [
  'bookEditorView','bookTitleInput','bookSubtitleInput','bookAuthorInput',
  'bookDescriptionInput','bookStatusInput','Librat dhe kapitujt','class="active" data-libtab="books"','bookReaderView','bookReaderBack','bookReaderTitle','bookReaderToc','bookReaderContent','bookCoverInput','bookCoverPreview','addChapterBtn','addSubchapterBtn',
  'saveBookBtn','chapterTree','chapterTitleInput','chapterBlocks','exportBooksBackup','importBooksBackup','booksBackupFile','booksBackupStatus'
];
const requiredJs = [
  'BOOK_ASSET_DB','function openBookEditor','function openBookReader','function drawBookReaderToc','function renderBookShelf','function visibleBooks','function renderChapterTree',
  'function renderChapterEditor','data-openbook','data-readchapter',"$('#bookStatusInput').value","const requestedStatus=$('#bookStatusInput').value","libTab='books'",'function createBook','function persistBook',
  'data-editbook','data-chapter','data-addblock','data-blockfile',
  'saveBookAsset','getBookAsset','bookEditorBack','addSubchapterBtn',
  'saveBookBtn','bookCoverInput','renderBookCoverPreview','activeBookId=b.id','data-moveblock','data-movechapter','data-removechapter','function collectBookAssetIds','function exportBooksBackup','function importBooksBackup','gjuha-filmike-books-backup','booksBackupFile'
];
const requiredCss = [
  '.book-editor-layout{','.chapter-tree','.chapter-blocks',
  '.book-asset-image','.book-asset-video','.book-asset-pdf','.book-cover-image','.chapter-order-actions','.book-backup-tools','.book-reader-layout','.book-shelf-card','.book-reader-image',
  'env(safe-area-inset-bottom)'
];
const failures = [];
for (const token of requiredHtml) if (!html.includes(token)) failures.push('HTML missing: ' + token);
for (const token of requiredJs) if (!js.includes(token)) failures.push('JS missing: ' + token);
for (const token of requiredCss) if (!css.includes(token)) failures.push('CSS missing: ' + token);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (duplicateIds.length) failures.push('Duplicate HTML IDs: ' + duplicateIds.join(', '));
const bookViewCount = (html.match(/id="bookEditorView"/g) || []).length;
if (bookViewCount !== 1) failures.push('Expected exactly one bookEditorView; found ' + bookViewCount);
const handlers = [
  ["bookEditorBack", "bookEditorBack'"],
  ["addChapterBtn", "addChapterBtn'"],
  ["addSubchapterBtn", "addSubchapterBtn'"],
  ["saveBookBtn", "saveBookBtn'"],
  ["exportBooksBackup", "exportBooksBackup'"],
  ["importBooksBackup", "importBooksBackup'"]
];
for (const [id, token] of handlers) {
  if (!html.includes('id="' + id + '"') || !js.includes(token)) failures.push('Missing handler wiring: ' + id);
}
if (!js.includes("showView('bookReader')")) failures.push('Book reader navigation is not wired.');
if (!js.includes("showView('bookEditor')")) failures.push('Book editor navigation is not wired.');
if (!js.includes("showView('admin')")) failures.push('Return-to-admin navigation is not wired.');
if (failures.length) {
  console.error('Book editor validation failed:\n- ' + failures.join('\n- '));
  process.exit(1);
}
console.log('Book editor structural validation passed: required view, unique IDs, navigation, persistence, media backup/restore, handlers and responsive styles are present.');
