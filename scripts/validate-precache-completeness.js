const fs=require('node:fs');
const path=require('node:path');
const root=process.argv[2]||'app/Gjuha-Filmike-Final/www';
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'precache-manifest.json'),'utf8'));
const listed=new Set(manifest);
const required=new Set(['./2025-course-catalogue-v1.json']);
for(const match of html.matchAll(/<(?:script|link)\\b[^>]*(?:src|href)=["']([^"']+)["'][^>]*>/gi)){
  const url=match[1];
  if(/^(?:[a-z]+:|\\/\\/|#|data:)/i.test(url)) continue;
  required.add(url.startsWith('./')?url:'./'+url.replace(/^\\.\\//,''));
}
const missing=[...required].filter(x=>!listed.has(x));
const absent=manifest.filter(x=>x.startsWith('./')&&!fs.existsSync(path.join(root,x.slice(2))));
if(missing.length) throw new Error('Required UI assets missing from precache: '+missing.join(', '));
if(absent.length) throw new Error('Precache references missing files: '+absent.join(', '));
console.log('Precache complete: '+required.size+' required shell/data assets; '+manifest.length+' entries, all present.');
