#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const schema=JSON.parse(fs.readFileSync(path.resolve('platform-data/schemas/learning-graph-v1.schema.json'),'utf8'));
const input=process.argv[2] || 'platform-data/fixtures/learning-graph-v1.valid.json';
const bundle=JSON.parse(fs.readFileSync(path.resolve(input),'utf8'));
const errors=[];
const fail=m=>errors.push(m);
const schemaRefs=[];
(function scan(value,where){if(!value||typeof value!=='object')return;if(typeof value.$ref==='string')schemaRefs.push({ref:value.$ref,where});for(const [key,child] of Object.entries(value))scan(child,where+'.'+key);})(schema,'schema');
for(const item of schemaRefs){if(!item.ref.startsWith('#/$defs/'))fail('Unsupported schema reference '+item.ref);else if(!schema.$defs[item.ref.slice('#/$defs/'.length)])fail('Unresolved schema reference '+item.ref);}
const required=(o,keys,label)=>keys.forEach(k=>{if(o[k]===undefined)fail(label+' missing '+k);});
const ids=new Set();
const add=(items,type)=>{for(const x of items||[]){if(!x.id)fail(type+' without id');else if(ids.has(x.id))fail('Duplicate id: '+x.id);else ids.add(x.id);}};
required(bundle,['schemaVersion','concepts','competencies','activities','relations','learnerEvidence','recommendationDecisions'],'bundle');
if(bundle.schemaVersion!==1)fail('schemaVersion must be 1');
for(const k of ['concepts','competencies','activities','relations','learnerEvidence','recommendationDecisions'])if(!Array.isArray(bundle[k]))fail(k+' must be an array');
for(const [k,t] of [['concepts','concept'],['competencies','competency'],['activities','activity'],['relations','relation'],['learnerEvidence','evidence'],['recommendationDecisions','recommendation']])add(bundle[k],t);
const concepts=new Map((bundle.concepts||[]).map(x=>[x.id,x]));
const competencies=new Map((bundle.competencies||[]).map(x=>[x.id,x]));
const activities=new Map((bundle.activities||[]).map(x=>[x.id,x]));
const refs=(arr,map,label)=>{for(const id of arr||[])if(!map.has(id))fail(label+' references missing id '+id);};
for(const c of bundle.concepts||[]){required(c,['title','summary','language','status','sourceLinks','learningOutcomeIds','activityIds'],'concept '+c.id);if(c.status==='published'&&(!c.sourceLinks||!c.sourceLinks.length))fail('Published concept lacks source link: '+c.id);refs(c.activityIds,activities,'Concept '+c.id);}
for(const c of bundle.competencies||[]){required(c,['title','description','level','assessmentCriteria','conceptIds','activityIds'],'competency '+c.id);refs(c.conceptIds,concepts,'Competency '+c.id);refs(c.activityIds,activities,'Competency '+c.id);}
for(const a of bundle.activities||[]){required(a,['type','title','instructions','expectedEvidence','conceptIds','competencyIds','sourceLinks','status'],'activity '+a.id);if(a.status==='published'&&(!a.conceptIds.length&&!a.competencyIds.length))fail('Published activity lacks concept/competency link: '+a.id);refs(a.conceptIds,concepts,'Activity '+a.id);refs(a.competencyIds,competencies,'Activity '+a.id);}
const edges=new Map();
for(const r of bundle.relations||[]){required(r,['fromId','toId','relationType','rationale','strength'],'relation '+r.id);if(!concepts.has(r.fromId)||!concepts.has(r.toId))fail('Relation must connect existing concepts: '+r.id);if(r.relationType==='prerequisite'){if(!edges.has(r.fromId))edges.set(r.fromId,[]);edges.get(r.fromId).push(r.toId);}}
const visiting=new Set(),visited=new Set();
function visit(id){if(visiting.has(id)){fail('Prerequisite cycle includes '+id);return;}if(visited.has(id))return;visiting.add(id);for(const next of edges.get(id)||[])visit(next);visiting.delete(id);visited.add(id);}
for(const id of concepts.keys())visit(id);
for(const e of bundle.learnerEvidence||[]){if(!activities.has(e.activityId))fail('Evidence references missing activity '+e.activityId);refs(e.conceptIds,concepts,'Evidence '+e.id);refs(e.competencyIds,competencies,'Evidence '+e.id);}
for(const r of bundle.recommendationDecisions||[]){const a=activities.get(r.recommendedActivityId);if(!a)fail('Recommendation references missing activity '+r.recommendedActivityId);else if(a.status!=='published')fail('Recommendation targets non-published activity '+a.id);refs(r.alternatives,activities,'Recommendation '+r.id);}
if(errors.length){console.error('LEARNING GRAPH VALIDATION FAILED');for(const e of errors)console.error('- '+e);process.exit(1);}
console.log('LEARNING GRAPH VALIDATION PASSED: '+concepts.size+' concepts, '+competencies.size+' competencies, '+activities.size+' activities, '+(bundle.relations||[]).length+' relations.');
