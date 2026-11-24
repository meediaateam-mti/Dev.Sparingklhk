import fs from 'node:fs';

const cache = JSON.parse(fs.readFileSync('.wp-cache.json', 'utf8'));
const k = Object.keys(cache).find(x => x.includes('GetProdukPage'));
const content = cache[k].data.page.content;

const parts = content.split(/(?=<section|<div class="hero|<div class="cta|<div class="site-footer)/g);
console.log('--- PART 7 ---');
console.log(parts[7]);
console.log('--- PART 8 ---');
console.log(parts[8]);
console.log('--- PART 9 ---');
console.log(parts[9]);
