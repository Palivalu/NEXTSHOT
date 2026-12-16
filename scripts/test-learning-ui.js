#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const app=fs.readFileSync(path.resolve('app/Gjuha-Filmike-Final/www/app.js'),'utf8');
const html=fs.readFileSync(path.resolve('app/Gjuha-Filmike-Final/www/index.html'),'utf8');
const css=fs.readFileSync(path.resolve('app/Gjuha-Filmike-Final/www/app.css'),'utf8');
const content=JSON.parse(fs.readFileSync(path.resolve('app/Gjuha-Filmike-Final/www/content-index.json'),'utf8'));
const graph=JSON.parse(fs.readFileSync(path.resolve('platform-data/fixtures/learning-graph-v1.valid.json'),'utf8'));
const packagedGraph=JSON.parse(fs.readFileSync(path.resolve('app/Gjuha-Filmike-Final/www/learning-graph-demo.json'),'utf8'));
const precache=JSON.parse(fs.readFileSync(path.resolve('app/Gjuha-Filmike-Final/www/precache-manifest.json'),'utf8'));
if(JSON.stringify(graph)!==JSON.stringify(packagedGraph))throw new Error('Packaged offline graph differs from canonical validated fixture');
if(!precache.includes('./learning-graph-demo.json'))throw new Error('Learning graph is missing from offline precache manifest');
const terms=new Set((content.terms||[]).map(x=>x.id));
const required=['function renderLearning','function learningNext','function handleLearningAction','data-learning-action="submit"','data-learning-action="review"','data-learning-action="override"','saved.learning','data-open'];
for(const token of required)if(!app.includes(token))throw new Error('Learning UI missing '+token);
if(!html.includes('id="learningView"')||!html.includes('id="learningContent"'))throw new Error('Learning view mount point missing');
if(!css.includes('.learning-recommendation')||!css.includes('@media(max-width:620px)'))throw new Error('Responsive learning styles missing');
for(const concept of graph.concepts)for(const link of concept.sourceLinks||[])if(link.kind==='term'&&!terms.has(link.targetId))throw new Error('Missing glossary source '+link.targetId);
for(const activity of graph.activities)for(const link of activity.sourceLinks||[])if(link.kind==='term'&&!terms.has(link.targetId))throw new Error('Missing activity source '+link.targetId);
if(!graph.activities.some(x=>x.id==='activity-framing'&&x.prerequisiteIds===undefined)){} 
console.log('LEARNING UI TESTS PASSED: view mount, student evidence, teacher review/override controls, responsive styling and all glossary source links.');
