// Writes every .html page from src/. No dependencies: node build.mjs
import { writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pages, layout } from './src/pages.mjs';

const at = (f) => new URL(f, import.meta.url);
// Changes when the CSS or JS changes, so browsers never keep a stale copy.
const version = createHash('sha1').update(readFileSync(at('assets/site.css'))).update(readFileSync(at('assets/site.js'))).digest('hex').slice(0, 8);
for (const [file, page] of Object.entries(pages)) writeFileSync(at(file), layout(file, page, version));

writeFileSync(at('404.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | FNFL</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;text-align:center;gap:20px;padding:24px;box-sizing:border-box;background:#f2c200;color:#131f40;font:18px/1.5 "Libre Franklin",Arial,sans-serif}h1{margin:0;font:400 clamp(64px,14vw,180px)/.9 "League Gothic","Arial Narrow",Impact,sans-serif}a{color:inherit;font-weight:700}</style></head>
<body><h1>Flag on the play</h1><p>Illegal page. Five-yard penalty, repeat the click.</p><a id="home" href="/">Go to the home page</a>
<script>/* On GitHub Pages the site lives in a folder named after the repository. */
if(location.hostname.endsWith('.github.io'))document.getElementById('home').href='/'+location.pathname.split('/')[1]+'/'</script></body></html>
`);
console.log(`Built ${Object.keys(pages).length + 1} pages (${version})`);
