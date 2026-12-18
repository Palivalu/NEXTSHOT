#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'nextshot-course-catalogue-'));
try{
 const output=path.join(tmp,'catalogue.json');
 const run=spawnSync(process.execPath,['scripts/build-2025-course-catalogue.js','platform-data/accreditation/2025-course-catalogue-v1.csv',output],{encoding:'utf8'});
 if(run.status!==0)throw new Error(run.stderr||run.stdout||'Importer failed');
 const data=JSON.parse(fs.readFileSync(output,'utf8'));
 if(data.records.length!==112)throw new Error('Expected 112 records');
 for(const id of ['film-directing','acting']){
  const rows=data.records.filter(x=>x.programmeId===id);
  if(rows.length!==56)throw new Error(id+' should have 56 rows');
  for(let semester=1;semester<=8;semester++)if(!rows.some(x=>x.semesterNumber===semester))throw new Error(id+' missing semester '+semester);
  if(rows.reduce((n,x)=>n+x.ects,0)!==240)throw new Error(id+' ECTS sum mismatch');
 }
 console.log('2025 course catalogue regression checks passed.');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
