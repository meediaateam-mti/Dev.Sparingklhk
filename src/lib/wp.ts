import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { Agent, fetch as undiciFetch } from "undici";

// Prioritaskan IPv4 karena DNS AAAA (IPv6) pada server dev.sparingklhk.co.id tidak merespons
try {
  dns.setDefaultResultOrder("ipv4first");
} catch {}

const WP_URL =
  import.meta.env?.WORDPRESS_API_URL ||
  (typeof process !== "undefined" ? process.env?.WORDPRESS_API_URL : undefined) ||
  "https://dev.sparingklhk.co.id/graphql";

// Buat custom agent dengan IPv4 lookup paksa & timeout optimal
const customAgent = new Agent({
  connect: {
    family: 4,
    lookup: (hostname, options, callback) => {
      dns.lookup(hostname, { ...(options || {}), family: 4 }, callback);
    },
    timeout: 8000,
  },
  headersTimeout: 8000,
  bodyTimeout: 8000,
});

// Cache persisten berbasis file agar Astro tidak crash jika server hosting sedang melakukan bot protection (Imunify360)
const CACHE_FILE = path.resolve(process.cwd(), ".wp-cache.json");
const queryCache = new Map<string, { timestamp: number; data: unknown }>();

function normalizeKey(query: string, variables: Record<string, unknown> = {}): string {
  const cleanQuery = query.replace(/\s+/g, " ").trim();
  return JSON.stringify({ query: cleanQuery, variables });
}

function loadCacheFromDisk() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      for (const [key, value] of Object.entries(parsed)) {
        queryCache.set(key, value as { timestamp: number; data: unknown });
      }
    }
  } catch {
    // Abaikan jika file cache belum ada atau error parsing
  }
}

loadCacheFromDisk();

function getFromCache(query: string, variables: Record<string, unknown> = {}) {
  const normKey = normalizeKey(query, variables);
  const rawKey = JSON.stringify({ query, variables });

  let cached = queryCache.get(normKey) || queryCache.get(rawKey);
  if (!cached && fs.existsSync(CACHE_FILE)) {
    loadCacheFromDisk();
    cached = queryCache.get(normKey) || queryCache.get(rawKey);
  }
  return cached;
}

function saveCacheToDisk() {
  try {
    let existing: Record<string, unknown> = {};
    if (fs.existsSync(CACHE_FILE)) {
      try {
        existing = JSON.parse(fs.readFileSync(CACHE_FILE, "utf-8"));
      } catch {}
    }
    for (const [k, v] of queryCache.entries()) {
      existing[k] = v;
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(existing, null, 2), "utf-8");
  } catch {
    // Abaikan kegagalan penulisan disk
  }
}

const CACHE_TTL_MS = 1000 * 60 * 5; // Cache segar 5 menit

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function wpQuery<T>(
  query: string,
  variables: Record<string, unknown> = {},
  retries = 1
): Promise<T> {
  if (!WP_URL) {
    throw new Error(
      "WORDPRESS_API_URL is missing in environment variables (.env)."
    );
  }

  const normKey = normalizeKey(query, variables);
  const rawKey = JSON.stringify({ query, variables });
  const cached = getFromCache(query, variables);
  const now = Date.now();

  const isDev = import.meta.env?.DEV;

  // Di mode produksi (build), gunakan cache jika masih segar (< 5 menit).
  // Di mode development (npm run dev), prioritaskan fetch langsung dari WordPress agar editan selalu muncul instan!
  if (!isDev && cached && now - cached.timestamp < CACHE_TTL_MS && cached.timestamp <= now) {
    return cached.data as T;
  }

  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await undiciFetch(WP_URL, {
        dispatcher: customAgent,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
        body: JSON.stringify({ query, variables }),
      });

      if (!res.ok) {
        throw new Error(
          `WordPress API returned status ${res.status}: ${res.statusText}`
        );
      }

      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("text/html")) {
        const htmlText = await res.text();
        if (htmlText.includes("One moment, please") || htmlText.includes("challenge") || htmlText.includes("cf-") || htmlText.includes("Imunify360")) {
          throw new Error(
            "WordPress API sedang terhalang pemeriksaan keamanan Cloudflare/Imunify360 ('One moment, please...')."
          );
        }
        throw new Error(
          `WordPress API mengembalikan respons HTML, bukan JSON GraphQL. Status: ${res.status}`
        );
      }

      const json = (await res.json()) as GraphQLResponse<T>;

      if (json.errors && json.errors.length > 0) {
        throw new Error(
          `GraphQL Error: ${json.errors.map((e) => e.message).join(", ")}`
        );
      }

      const result = json.data as T;
      // Simpan ke cache memory dan tulis ke disk (kedua format key)
      const cacheVal = { timestamp: Date.now(), data: result };
      queryCache.set(normKey, cacheVal);
      queryCache.set(rawKey, cacheVal);
      saveCacheToDisk();
      return result;
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }
  }

  // Jika koneksi gagal (misal server hosting sedang bot-check atau offline atau return 403),
  // gunakan data cache lokal yang sudah tersimpan agar website tetap tampil sempurna!
  if (cached?.data) {
    return cached.data as T;
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

export interface GeneralSettings {
  title: string;
  description: string;
}

export interface WPPage {
  id: string;
  title: string;
  slug: string;
  content: string;
}

export interface WPPost {
  id: string;
  databaseId: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  author?: {
    node?: {
      name?: string;
    };
  };
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText?: string;
      caption?: string;
    };
  };
}

export const GET_HOME_PAGE = `
  query GetHomePage {
    generalSettings {
      title
      description
    }
    page(id: "/", idType: URI) {
      id
      title
      slug
      content(format: RENDERED)
    }
  }
`;

export const GET_ALL_POSTS = `
  query GetAllPosts {
    posts(first: 100, where: { status: PUBLISH }) {
      nodes {
        id
        databaseId
        title
        slug
        excerpt
        content
        date
        author {
          node {
            name
          }
        }
        featuredImage {
          node {
            sourceUrl
            altText
            caption
          }
        }
      }
    }
  }
`;

export const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      databaseId
      title
      slug
      excerpt
      content
      date
      author {
        node {
          name
        }
      }
      featuredImage {
        node {
          sourceUrl
          altText
          caption
        }
      }
    }
  }
`;

export interface ExternalArticle {
  id: number;
  title: string;
  slug: string;
  link: string;
  date: string;
  formattedDate: string;
  formattedDateId?: string;
  relativeTime: string;
  relativeTimeId?: string;
  excerpt: string;
  imageUrl: string;
}

function decodeHtmlEntities(text: string): string {
  if (!text) return "";
  return text
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function extractFirstImageFromContent(html: string): string {
  if (!html) return "";
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : "";
}

function cleanExcerpt(text: string): string {
  if (!text) return "";
  const stripped = text.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  return decodeHtmlEntities(stripped);
}

/**
 * Ekstrak meta description bersih dari HTML/teks WordPress dengan batas panjang optimal SEO.
 */
export function extractMetaDescription(
  htmlOrText: string,
  maxLength = 158
): string {
  if (!htmlOrText) return "";
  // Prioritaskan paragraf non-kosong jika input berupa HTML halaman penuh
  const pMatches = [...htmlOrText.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
  const candidate =
    pMatches
      .map((m) => cleanExcerpt(m[1]))
      .find((t) => t.length >= 40) || cleanExcerpt(htmlOrText);

  if (!candidate) return "";
  if (candidate.length <= maxLength) return candidate;
  const sliced = candidate.slice(0, maxLength - 3).replace(/\s+\S*$/, "");
  return `${sliced}...`;
}

function formatArticleDate(dateStr: string) {
  const d = new Date(dateStr);
  const formattedDate = d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedDateId = d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  let relativeTime = "";
  let relativeTimeId = "";
  if (diffDays < 1) {
    relativeTime = "Today";
    relativeTimeId = "Hari ini";
  } else if (diffDays === 1) {
    relativeTime = "Yesterday";
    relativeTimeId = "Kemarin";
  } else if (diffDays < 7) {
    relativeTime = `${diffDays} days ago`;
    relativeTimeId = `${diffDays} hari lalu`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    relativeTime = `${weeks} week${weeks > 1 ? "s" : ""} ago`;
    relativeTimeId = `${weeks} minggu lalu`;
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30);
    relativeTime = `${months} month${months > 1 ? "s" : ""} ago`;
    relativeTimeId = `${months} bulan lalu`;
  } else {
    const years = Math.floor(diffDays / 365);
    relativeTime = `${years} year${years > 1 ? "s" : ""} ago`;
    relativeTimeId = `${years} tahun lalu`;
  }

  return { formattedDate, formattedDateId, relativeTime, relativeTimeId };
}

export async function fetchLatestArticles(
  limit = 12
): Promise<ExternalArticle[]> {
  const cacheKey = "articles:website_direct";
  const cached = queryCache.get(cacheKey);
  const now = Date.now();

  const isDev = import.meta.env?.DEV;

  // Di mode produksi (build), gunakan cache yang masih segar (< 5 menit).
  // Di mode development (npm run dev), prioritaskan fetch langsung agar editan artikel langsung masuk!
  if (!isDev && cached && now - cached.timestamp < CACHE_TTL_MS && cached.timestamp <= now) {
    return cached.data as ExternalArticle[];
  }

  // 1. Ambil data artikel langsung dari GraphQL WordPress website ini
  try {
    const data = await wpQuery<{ posts?: { nodes: any[] } }>(GET_ALL_POSTS);
    const nodes = data?.posts?.nodes ?? [];
    if (nodes.length > 0) {
      const articles: ExternalArticle[] = nodes.slice(0, limit).map((p) => {
        const { formattedDate, formattedDateId, relativeTime, relativeTimeId } =
          formatArticleDate(p.date);

        return {
          id: p.databaseId || p.id,
          title: decodeHtmlEntities(p.title || ""),
          slug: p.slug,
          link: `/posts/${p.slug}`,
          date: p.date,
          formattedDate,
          formattedDateId,
          relativeTime,
          relativeTimeId,
          excerpt: cleanExcerpt(p.excerpt || ""),
          imageUrl:
            p.featuredImage?.node?.sourceUrl ||
            extractFirstImageFromContent(p.content || ""),
        };
      });

      queryCache.set(cacheKey, { timestamp: Date.now(), data: articles });
      saveCacheToDisk();
      return articles;
    }
  } catch (gqlErr) {
    // Lanjutkan ke REST API jika GraphQL gagal
  }

  // 2. Fallback ke REST API resmi dari WordPress website ini (dev.sparingklhk.co.id)
  try {
    const restEndpoint = "https://dev.sparingklhk.co.id/wp-json/wp/v2/posts?per_page=12&_embed";
    const res = await undiciFetch(restEndpoint, {
      dispatcher: customAgent,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "application/json",
      },
    });

    if (res.ok) {
      const rawPosts = (await res.json()) as any[];
      if (Array.isArray(rawPosts) && rawPosts.length > 0) {
        const articles: ExternalArticle[] = rawPosts.slice(0, limit).map((p) => {
          const featuredMedia = p._embedded?.["wp:featuredmedia"]?.[0];
          const imageUrl =
            featuredMedia?.source_url ||
            featuredMedia?.media_details?.sizes?.large?.source_url ||
            featuredMedia?.media_details?.sizes?.medium_large?.source_url ||
            extractFirstImageFromContent(p.content?.rendered || "");

          const { formattedDate, formattedDateId, relativeTime, relativeTimeId } =
            formatArticleDate(p.date);

          return {
            id: p.id,
            title: decodeHtmlEntities(p.title?.rendered || ""),
            slug: p.slug,
            link: `/posts/${p.slug}`,
            date: p.date,
            formattedDate,
            formattedDateId,
            relativeTime,
            relativeTimeId,
            excerpt: cleanExcerpt(p.excerpt?.rendered || ""),
            imageUrl,
          };
        });

        queryCache.set(cacheKey, { timestamp: Date.now(), data: articles });
        saveCacheToDisk();
        return articles;
      }
    }
  } catch (restErr) {
    // Abaikan kegagalan
  }

  if (cached?.data) {
    return cached.data as ExternalArticle[];
  }

  return [];
}

