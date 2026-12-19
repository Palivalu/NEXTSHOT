#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {migrateBackup} = require('./migrate-book-backup-v1');

const bytes = Buffer.from('offline-film-lesson-image');
const data = 'data:image/png;base64,' + bytes.toString('base64');
const fixture = {
  format:'gjuha-filmike-books-backup',version:1,exportedAt:'2026-12-16T10:00:00.000Z',
  books:[{
    id:'book-existing-01',name:'Libri i provës',subtitle:'Nëntitull',author:'Autor',
    description:'Përshkrim',status:'published',createdAt:'2026-01-01T00:00:00Z',
    updatedAt:'2026-02-01T00:00:00Z',coverAssetId:'asset-cover',
    chapters:[{
      id:'chapter-existing-01',title:'Kapitulli 1',blocks:[
        {id:'text-existing-01',type:'text',content:'Teksti mbetet i paprekur.'},
        {id:'image-existing-01',type:'image',assetId:'asset-cover',fileName:'cover.png',caption:'Shembull kornize',altText:'Kamera në trekëmbësh',mediaCredit:{id:'credit-existing-01',author:'Autor shembulli',source:'Arkivi i kursit',license:'Leje e dhënë',rightsStatus:'verified'}}
      ],children:[{
        id:'section-existing-01',title:'Nënkapitulli',blocks:[
          {id:'video-existing-01',type:'video',assetId:'asset-video',fileName:'clip.mp4'}
        ],children:[]
      }]
    }]
  }],
  assets:[
    {id:'asset-cover',name:'cover.png',type:'image/png',size:bytes.length,data},
    {id:'asset-video',name:'clip.mp4',type:'video/mp4',size:4,data:'data:video/mp4;base64,AAAAAA=='}
  ]
};
const bundle = migrateBackup(fixture);
assert.equal(bundle.books[0].id,'book-existing-01');
assert.equal(bundle.books[0].currentVersionId,'book-existing-01.version.1');
assert.equal(bundle.bookNodes.length,2);
assert.deepEqual(bundle.bookNodes.map(n=>n.id),['chapter-existing-01','section-existing-01']);
assert.equal(bundle.bookNodes[1].parentId,'chapter-existing-01');
assert.deepEqual(bundle.bookNodes.map(n=>n.orderIndex),[0,0]);
assert.equal(bundle.contentBlocks.length,3);
assert.equal(bundle.contentBlocks[0].id,'text-existing-01');
assert.equal(bundle.contentBlocks[0].text,'Teksti mbetet i paprekur.');
assert.equal(bundle.contentBlocks[2].assetId,'asset-video');
assert.equal(bundle.contentBlocks[1].caption,'Shembull kornize');
assert.equal(bundle.contentBlocks[1].altText,'Kamera në trekëmbësh');
assert.equal(bundle.contentBlocks[1].sourceCreditId,'credit-existing-01');
assert.equal(bundle.mediaCredits[0].rightsStatus,'verified');
assert.equal(bundle.mediaCredits[0].source,'Arkivi i kursit');
assert.equal(bundle.mediaAssets.length,2);
assert.equal(bundle.mediaAssets[0].sha256,crypto.createHash('sha256').update(bytes).digest('hex'));
assert.equal(bundle.mediaAssets[0].offlineRequired,true);
assert.equal(bundle.bookVersions[0].status,'published');
assert.equal(fixture.books[0].chapters[0].children[0].id,'section-existing-01','Input backup must not be mutated');
assert.throws(()=>migrateBackup({...fixture,assets:[fixture.assets[0]]}),/Missing backup media/);
assert.throws(()=>migrateBackup({...fixture,books:[{...fixture.books[0],id:'bad id'}]}),/ID cannot be preserved/);
console.log('Book backup migration tests passed: IDs, nesting, order, block types, media bytes/SHA-256, version snapshot, and non-mutation.');
