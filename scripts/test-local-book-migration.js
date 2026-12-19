#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname,'..');
const fixture = path.join(root,'tests/fixtures/local-book-backup-v1.json');
const web = path.resolve(process.argv[2] || path.join(root,'app/Gjuha-Filmike-Final/www'));
const migration = path.join(__dirname,'migrate-local-book-backup-v1.js');
const before = crypto.createHash('sha256').update(fs.readFileSync(fixture)).digest('hex');
const temp = fs.mkdtempSync(path.join(os.tmpdir(),'gf-book-migration-'));
try {
  execFileSync(process.execPath,[migration,fixture,web,temp],{stdio:'inherit'});
  const bundle = JSON.parse(fs.readFileSync(path.join(temp,'library-bundle-v1.json'),'utf8'));
  const expect = (condition,message) => { if(!condition) throw new Error(message); };
  expect(bundle.books.length===1,'Expected one migrated book.');
  expect(bundle.bookNodes.length===2,'Expected two flattened book nodes.');
  expect(bundle.contentBlocks.length===4,'Expected four migrated content blocks.');
  expect(bundle.mediaAssets.length===3,'Expected three media assets.');
  expect(bundle.terms.length===426,'Expected all 426 glossary terms.');
  expect(bundle.checklists.length===35,'Expected all 35 checklists.');
  expect(bundle.categories.length===27,'Expected 27 category nodes.');
  expect(bundle.termCategoryLinks.length===136,'Expected all 136 category placements.');
  expect(bundle.mediaCredits.length===0,'Do not invent media-credit records.');
  expect(bundle.books[0].id==='book-fixture-1','Book ID was not preserved.');
  expect(bundle.bookNodes.some(x=>x.id==='subchapter-fixture-1'&&x.parentId==='chapter-fixture-1'),'Nested parent relationship was not preserved.');
  expect(bundle.contentBlocks.map(x=>x.type).sort().join(',')==='image,pdf,text,video','Legacy block types were not preserved.');
  for(const asset of bundle.mediaAssets){
    const file=path.join(temp,asset.storagePath);
    expect(fs.existsSync(file),'Missing migrated asset '+asset.id);
    const digest=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    expect(digest===asset.sha256,'Asset checksum mismatch '+asset.id);
  }
  const after = crypto.createHash('sha256').update(fs.readFileSync(fixture)).digest('hex');
  expect(before===after,'The source backup fixture was modified.');
  console.log('LOCAL BOOK MIGRATION TEST PASSED: IDs, nested structure, four block types, 3 assets/checksums, 426 terms, 35 checklists and 27/136 category map preserved.');
} finally {
  fs.rmSync(temp,{recursive:true,force:true});
}
