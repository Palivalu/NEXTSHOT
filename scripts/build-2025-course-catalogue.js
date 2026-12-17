#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const input = process.argv[2] || 'platform-data/accreditation/2025-course-catalogue-v1.csv';
const output = process.argv[3] || 'app/Gjuha-Filmike-Final/www/2025-course-catalogue-v1.json';
const raw = fs.readFileSync(input, 'utf8').replace(/^\uFEFF/, '');
const lines = raw.split(/\r?\n/);
const start = lines.findIndex(line => line.includes('index,programmeId,'));
if (start < 0) throw new Error('Catalogue header not found.');
const headerLine = lines[start].slice(lines[start].indexOf('index,programmeId,'));
const parse = line => {
  const out=[]; let value='', quoted=false;
  for(let i=0;i<line.length;i++){
    const c=line[i];
    if(c==='"' && quoted && line[i+1]==='"'){value+='"';i++;}
    else if(c==='"') quoted=!quoted;
    else if(c===',' && !quoted){out.push(value);value='';}
    else value+=c;
  }
  out.push(value); return out;
};
const header=parse(headerLine);
const records=lines.slice(start+1).filter(x=>x.trim()).map(line=>{
  const cells=parse(line); const row=Object.fromEntries(header.map((key,i)=>[key,cells[i]??'']));
  return {
    programmeId:row.programmeId, rowNumber:Number(row.rowNumber), courseCode:row.courseCode,
    titleSource:row.titleSource, semesterRoman:row.semesterRoman, semesterNumber:Number(row.semesterNumber),
    weeklyLectureHours:row.weeklyLectureHours===''?null:Number(row.weeklyLectureHours),
    weeklyExerciseHours:row.weeklyExerciseHours===''?null:Number(row.weeklyExerciseHours),
    ects:Number(row.ects), courseType:row.courseType, sourceTable:Number(row.sourceTable)
  };
});
const stats={};
for(const id of ['film-directing','acting']){
 const rows=records.filter(x=>x.programmeId===id);
 const required=rows.filter(x=>x.courseType==='required-or-capstone').length;
 const electives=rows.filter(x=>x.courseType==='elective-placeholder').length;
 const ects=rows.reduce((n,x)=>n+x.ects,0);
 if(rows.length!==56||required!==40||electives!==16||ects!==240) throw new Error(id+' catalogue integrity check failed: '+JSON.stringify({rows:rows.length,required,electives,ects}));
 stats[id]={rows:rows.length,requiredOrCapstone:required,electivePlaceholders:electives,listedEcts:ects};
}
if(records.length!==112) throw new Error('Expected 112 course rows; found '+records.length);
const result={schemaVersion:1,publicationStatus:'internal-verified-extraction-not-yet-approved-for-publication',sourceYear:2025,sourceKind:'programme reaccreditation elaborat',warning:'Extracted curriculum structure only. Verify the current accreditation decision and validity before treating this as the active approved curriculum. Elective placeholders are not elective options; do not add alternative elective options to mandatory ECTS totals.',stats,records};
fs.mkdirSync(path.dirname(output),{recursive:true});
fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log('Validated and generated '+records.length+' course records: '+JSON.stringify(stats));
