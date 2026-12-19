'use strict';
const fs=require('node:fs');
const path=require('node:path');
const file=path.join(__dirname,'..','platform-data','accreditation','source-register-v1.json');
const data=JSON.parse(fs.readFileSync(file,'utf8'));
const expected=['film-directing','theatre-directing','film-editing','screenwriting-dramaturgy','acting','cinematography','production'];
const actual=data.programmeSources.map(x=>x.programmeId);
if(expected.some(id=>!actual.includes(id))||actual.length!==7)throw new Error('Accreditation register must contain exactly the seven approved scope programmes.');
for(const p of data.programmeSources){
 if(!p.sourceFile||!p.sha256||!/^[a-f0-9]{64}$/.test(p.sha256))throw new Error('Missing source provenance or SHA-256 for '+p.programmeId);
 if(p.publicContentStatus==='approved-for-publication'&&p.sourceStatus!=='approved-current')throw new Error('Unverified programme cannot be published: '+p.programmeId);
 if(p.personalDataPresent&&p.publicContentStatus==='approved-for-publication')throw new Error('Source containing personal data needs a sanitized derivative: '+p.programmeId);
 if(['film-directing','acting'].includes(p.programmeId)){
  if(p.documentYearOnCover!==2025||p.declaredEcts!==240||p.courseStructureAudit?.listedCourseRows!==56||p.courseStructureAudit?.ectsSumAcrossEightSemesters!==240)throw new Error('2025 course structure audit mismatch: '+p.programmeId);
 }
}
const production=data.programmeSources.find(x=>x.programmeId==='production');
if(!production.integrityFlags?.length||production.publicContentStatus==='approved-for-publication')throw new Error('Production bilingual heading discrepancy must remain quarantined.');
if(!data.publicationPolicy.excludePersonalData||!data.publicationPolicy.requireApprovalEvidence||!data.publicationPolicy.requireCurrentLegalReview)throw new Error('Publication safety policy incomplete.');
console.log('Accreditation source register valid: 7 programmes; two 2025 / 240 ECTS source audits; no unverified or personal-data-bearing source is approved for public publication.');
