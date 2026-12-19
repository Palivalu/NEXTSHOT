#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const app=fs.readFileSync('app/Gjuha-Filmike-Final/www/app.js','utf8');
const search=app.slice(app.indexOf('function renderHomeSearchResults'),app.indexOf('let LEARNING_DEMO'));
for(const token of ['DB.terms.filter(','saved.customEntries','DB.checks','visibleBooks()','data-openbook=','data-search-chapter=','data-search-book=','data-search-block=','data-search-learning','publishedVersions'])if(!search.includes(token))throw new Error('Global search is missing '+token);
if(!app.includes("const first=$('#homeSearchResults button')"))throw new Error('Enter key does not activate the first available result type');
if(!app.includes('function normalizeFilmSearch(value)')||!app.includes("normalizeFilmSearch($('#glossarySearch').value)")||!app.includes('normalizeFilmSearch(node.name)'))throw new Error('Glossary and category search must normalize Albanian diacritics.');
if(!app.includes("e.target.closest('[data-search-chapter]')")||!app.includes("dataset.searchBlock"))throw new Error('Search chapter result does not open the actual chapter');
if(!app.includes("e.target.closest('[data-search-learning]')"))throw new Error('Search learning result does not open the learning destination');
console.log('GLOBAL SEARCH TESTS PASSED: glossary/custom terms, checklists, visible books, nested chapters, published learning content and keyboard activation.');
