#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(process.argv[2]||'project/Gjuha-Filmike-Final/www');
const files=['index.html','app.js'];
const replacements=[
  ['Krijo zë të ri në fjalor','Shto zë të ri në fjalor'],
  ['Krijo një koleksion të ri','Shto një koleksion të ri'],
  ['Krijo një libër të strukturuar','Shto një libër të strukturuar'],
  ['Krijo librin','Shto librin'],
  ['Krijo libër','Shto libër'],
  ['Krijo hyrjen admin','Vendos hyrjen e administratorit'],
  ['Krijo admin','Aktivizo administrimin'],
  ['Krijo një hapësirë të re','Hap një hapësirë të re'],
  ['Koleksioni u krijua','Koleksioni u shtua'],
  ['Rezervimi u krijua','Rezervimi u përgatit'],
  ['për të krijuar librin e parë','për të shtuar librin e parë'],
  ['Krijimi filmik me inteligjencë artificiale','Realizimi i filmit me inteligjencë artificiale'],
  ['praktikën krijuese','praktikën e realizimit'],
  ['Studio krijuese','Studio e projekteve'],
  ['STUDIO KRIJUESE','STUDIO E PROJEKTEVE'],
  ['Krijo','Shto'],
  ['krijua','u shtua']
];
for(const file of files){
  const full=path.join(dir,file);
  let content=fs.readFileSync(full,'utf8');
  for(const [from,to] of replacements) content=content.split(from).join(to);
  fs.writeFileSync(full,content);
}
for(const file of files){
  const content=fs.readFileSync(path.join(dir,file),'utf8');
  if(/krijo|krijua|krijuar|krijimi|krijuese/i.test(content)){
    throw new Error('Rejected human-action wording remains in '+file);
  }
}
console.log('Approved Albanian terminology applied and checked in index.html/app.js.');
