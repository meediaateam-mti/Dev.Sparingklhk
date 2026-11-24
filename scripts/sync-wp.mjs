import fs from 'node:fs';

const WP_URL = 'https://dev.sparingklhk.co.id/graphql';

const QUERIES = [
  {
    name: 'GetHomePage',
    query: `
      query GetHomePage {
        generalSettings { title description }
        page(id: "/", idType: URI) { id title slug content(format: RENDERED) }
      }
    `
  },
  {
    name: 'GetProdukPage',
    query: `
      query GetProdukPage {
        generalSettings { title description }
        page(id: "/produk/", idType: URI) { id title slug content(format: RENDERED) }
      }
    `
  },
  {
    name: 'GetTentangPage',
    query: `
      query GetTentangPage {
        generalSettings { title description }
        page(id: "/tentang-kami/", idType: URI) { id title slug content(format: RENDERED) }
      }
    `
  },
  {
    name: 'GetHeaderPage',
    query: `
      query GetHeaderPage {
        page(id: "/header/", idType: URI) { id title slug content(format: RENDERED) }
      }
    `
  },
  {
    name: 'GetAllPosts',
    query: `
      query GetAllPosts {
        posts(first: 20, where: { status: PUBLISH }) {
          nodes {
            id
            databaseId
            title
            slug
            excerpt
            date
            author { node { name } }
            featuredImage { node { sourceUrl altText caption } }
          }
        }
      }
    `
  }
];

export async function syncAll() {
  console.log('🔄 Menyinkronkan semua data dari WordPress live...');
  const cachePath = '.wp-cache.json';
  let cache = {};
  if (fs.existsSync(cachePath)) {
    try {
      cache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    } catch {}
  }

  // 1. Sinkronkan Favicon / Site Icon langsung dari WordPress
  try {
    const wpInfoRes = await fetch('https://dev.sparingklhk.co.id/wp-json/');
    const wpInfo = await wpInfoRes.json();
    if (wpInfo.site_icon_url) {
      const iconRes = await fetch(wpInfo.site_icon_url);
      const iconBuf = Buffer.from(await iconRes.arrayBuffer());
      if (!fs.existsSync('public')) {
        fs.mkdirSync('public', { recursive: true });
      }
      fs.writeFileSync('public/favicon.png', iconBuf);
      fs.writeFileSync('public/favicon.ico', iconBuf);
      console.log('✅ Berhasil sync Favicon dari WordPress Site Icon');
    }
  } catch (e) {
    console.warn('⚠️ Gagal sync Favicon:', e.message);
  }

  for (const item of QUERIES) {
    try {
      const res = await fetch(WP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: item.query })
      });
      const json = await res.json();
      if (json.data) {
        const cleanQuery = item.query.replace(/\s+/g, ' ').trim();
        const normKey = JSON.stringify({ query: cleanQuery, variables: {} });
        const rawKey = JSON.stringify({ query: item.query, variables: {} });
        const val = { timestamp: Date.now(), data: json.data };
        cache[normKey] = val;
        cache[rawKey] = val;
        console.log(`✅ Berhasil sync: ${item.name}`);
      }
    } catch (e) {
      console.warn(`⚠️ Gagal sync ${item.name}:`, e.message);
    }
  }

  fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2), 'utf8');
  console.log('🎉 Selesai! Cache lokal telah diperbarui dengan data WordPress terbaru.');
}

// Jika dijalankan langsung dari CLI: node scripts/sync-wp.mjs
if (process.argv[1]?.endsWith('sync-wp.mjs')) {
  syncAll();
}
