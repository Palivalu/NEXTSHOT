const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const www = path.join(root, 'www');
const index = JSON.parse(fs.readFileSync(path.join(www, 'content-index.json'), 'utf8'));
const errors = [];
const checkFile = (p, from) => {
  const clean = p.split('#')[0].split('?')[0];
  if (!clean || clean.startsWith('#') || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(clean)) return;
  const resolved = path.resolve(path.dirname(from), decodeURIComponent(clean));
  if (!resolved.startsWith(www + path.sep) && resolved !== www) errors.push(`Path escapes www: ${from} -> ${p}`);
  else if (!fs.existsSync(resolved)) errors.push(`Missing local resource: ${from} -> ${p}`);
};
if (index.language !== 'sq') errors.push('content-index language must be sq');
if (index.terms.length !== 426) errors.push(`Expected 426 terms, found ${index.terms.length}`);
if (index.checks.length !== 35) errors.push(`Expected 35 checklists, found ${index.checks.length}`);
for (const e of index.terms) {
  if (!fs.existsSync(path.join(www, 'legacy', 'Lex', e.file))) errors.push(`Missing term page: ${e.file}`);
}
for (const e of index.checks) {
  if (!fs.existsSync(path.join(www, 'legacy', e.folder, e.file))) errors.push(`Missing checklist page: ${e.folder}/${e.file}`);
}
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
for (const file of walk(path.join(www,'legacy')).filter(f => /\.(html|htm)$/i.test(f))) {
  const html = fs.readFileSync(file,'utf8');
  for (const m of html.matchAll(/(?:^|\s)(?:src|poster|href)\s*=\s*["']([^"']+)["']/gim)) {
    const val=m[1];
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/|#)/i.test(val)) continue;
    checkFile(val,file);
  }
}
try { execFileSync(process.execPath, ['--check', path.join(www,'app.js')], {stdio:'pipe'}); }
catch(e) { errors.push('app.js syntax check failed: '+e.stderr.toString()); }
if (errors.length) {
  console.error(errors.slice(0,80).join('\n'));
  console.error(`Validation failed: ${errors.length} issue(s).`);
  process.exit(1);
}
console.log(`Validated ${index.terms.length} terms, ${index.checks.length} checklists, local page/media links, and app.js syntax.`);
