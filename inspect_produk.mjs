import fs from 'node:fs';

const cache = JSON.parse(fs.readFileSync('.wp-cache.json', 'utf8'));
const k = Object.keys(cache).find(x => x.includes('GetProdukPage'));
const content = cache[k].data.page.content;

console.log('Total content length:', content.length);

// Split by sections or major divs
const parts = content.split(/(?=<section|<div class="hero|<div class="cta|<div class="site-footer)/g);
parts.forEach((p, i) => {
  const preview = p.substring(0, 150).replace(/\s+/g, ' ');
  console.log(`Part ${i}: ${preview}`);
});
