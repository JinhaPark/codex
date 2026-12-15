import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const dist='dist';
for (const route of ['index.html','travel/tantantan/index.html','travel/caucasus/index.html']) {
  const file=join(dist,route);
  assert.ok(fs.existsSync(file), 'Missing published route '+route);
  const html=fs.readFileSync(file,'utf8');
  if (route.startsWith('travel/')) assert.match(html, /\/codex\/assets\/[^"']+\.js/, 'Missing built entry for '+route);
}
for (const route of ['tantantan/index.html','caucasus/index.html']) {
  assert.ok(!fs.existsSync(join(dist,route)), 'Duplicate top-level travel route must not be published: '+route);
}
for (const route of ['blog/index.html','blog/20261215-rmt.html','blog/20261119-singlecall.html','blog/20261109-temporal.html','blog/20261103-patentparity.html']) {
  const file=join(dist,route);
  assert.ok(fs.existsSync(file), 'Missing published blog route '+route);
}
assert.ok(!fs.existsSync(join(dist,'blog/20261103-patentlinter.html')), 'Retired blog route must not be published');
assert.ok(!fs.existsSync(join(dist,'patentlinter/index.html')), 'Retired top-level route must not be published');
const patentParityArticle=fs.readFileSync(join(dist,'blog/20261103-patentparity.html'),'utf8');
assert.doesNotMatch(patentParityArticle, /patentlinter/i, 'PatentParity article must not mention retired name');
const patentParitySvgs=[...patentParityArticle.matchAll(/src="(\/codex\/assets\/patentparity-[^"]+\.svg)"/g)].map(m=>m[1]);
assert.equal(patentParitySvgs.length, 1, 'Expected 1 built PatentParity SVG figure');
for (const svgUrl of patentParitySvgs) {
  assert.ok(fs.existsSync(join(dist, svgUrl.replace(/^\/codex\//, ''))), 'Missing built PatentParity SVG '+svgUrl);
}
const rmtArticle=fs.readFileSync(join(dist,'blog/20261215-rmt.html'),'utf8');
assert.match(rmtArticle, /cdn\.jsdelivr\.net\/npm\/katex@0\.16\.11\/dist\/katex\.min\.css/, 'Expected KaTeX CSS in RMT article');
assert.match(rmtArticle, /cdn\.jsdelivr\.net\/npm\/katex@0\.16\.11\/dist\/contrib\/auto-render\.min\.js/, 'Expected KaTeX auto-render in RMT article');
assert.match(rmtArticle, /\$\$\\rho_\{\\mathrm\{MP\}\}\(\\lambda\)/, 'Expected LaTeX display equations in RMT article');
const rmtPngs=[...rmtArticle.matchAll(/src="(\/codex\/assets\/(?:eigenvalue-density|tracy-widom|rmt-denoised-graph)-[^"]+\.png)"/g)].map(m=>m[1]);
assert.equal(rmtPngs.length, 3, 'Expected 3 built RMT PNG figures');
for (const pngUrl of rmtPngs) {
  assert.ok(fs.existsSync(join(dist, pngUrl.replace(/^\/codex\//, ''))), 'Missing built RMT PNG '+pngUrl);
}
const blogIndex=fs.readFileSync(join(dist,'blog/index.html'),'utf8');
assert.match(blogIndex, /\.\/20261215-rmt\.html/, 'Blog index must link to RMT article');
assert.ok(blogIndex.indexOf('20261215-rmt.html') < blogIndex.indexOf('20261119-singlecall.html'), 'Newest article first');
assert.match(blogIndex, /\.\/20261119-singlecall\.html/, 'Blog index must link to Single-Call');
assert.ok(blogIndex.indexOf('20261119-singlecall.html') < blogIndex.indexOf('20261109-temporal.html'), 'Newest article first');
assert.match(blogIndex, /\.\/20261109-temporal\.html/, 'Blog index must link to its article');
assert.match(blogIndex, /\.\/20261103-patentparity\.html/, 'Blog index must link to PatentParity');
assert.ok(blogIndex.indexOf('20261109-temporal.html') < blogIndex.indexOf('20261103-patentparity.html'), 'Newest article first');
assert.doesNotMatch(blogIndex, /patentlinter/i, 'Blog index must not mention retired name');
const root=fs.readFileSync(join(dist,'index.html'),'utf8');
assert.match(root, /\.\/travel\/tantantan\//);
assert.match(root, /\.\/blog\/20261103-patentparity\.html/, 'Home card must link to PatentParity');
assert.match(root, /\.\/blog\/20261215-rmt\.html/, 'Home card must link to RMT article');
assert.doesNotMatch(root, /patentlinter/i, 'Home page must not retain retired branding');
assert.match(root, /\.\/travel\/caucasus\//);
for (const file of ['sw-tantantan.js','sw-caucasus.js','sw.js','manifest-tantantan.webmanifest','manifest-caucasus.webmanifest']) {
  assert.ok(fs.existsSync(join(dist,file)), 'Missing PWA resource '+file);
}
const registry=JSON.parse(fs.readFileSync('travel/shared/images/caucasus-asset-registry.json','utf8'));
for(const asset of registry.assets){
  const path=join(dist,'illustrations',asset.file);
  assert.ok(fs.existsSync(path),'Missing published Caucasus asset '+asset.file);
  assert.equal(fs.statSync(path).size,asset.bytes,'WebP bytes changed: '+asset.file);
}
console.log('PASS: portfolio, canonical travel, and blog Pages routes and '+registry.assets.length+' shared Caucasus WebP artifacts');
