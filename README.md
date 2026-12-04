# 🌟 Sparingklhk Website - Headless WordPress + Astro.js

Website modern dengan arsitektur headless dan auto-update system:
- **Backend:** WordPress + WPGraphQL
- **Frontend:** Astro.js (Static Site Generation)
- **Deployment:** GitHub Actions + cPanel Auto-Deploy
- **Auto-Update:** Webhook trigger saat artikel WordPress dipublish

---

## 📚 Dokumentasi

### 🚀 Deployment ke Hosting (Pilih Salah Satu)
- **[⚡ STEP-BY-STEP-CPANEL.md](STEP-BY-STEP-CPANEL.md)** - Deploy super cepat 10 menit (RECOMMENDED!)
- **[📖 PANDUAN-CPANEL-DETAIL.md](PANDUAN-CPANEL-DETAIL.md)** - Panduan detail setiap langkah + troubleshooting
- **[✅ DEPLOY-CHECKLIST.md](DEPLOY-CHECKLIST.md)** - Checklist lengkap untuk follow-along
- **[📄 CHEATSHEET-CPANEL.md](CHEATSHEET-CPANEL.md)** - Print & simpan untuk referensi cepat

### ⚡ Auto-Update WordPress
- **[⚡ QUICK-START.md](QUICK-START.md)** - Setup auto-update dalam 5 menit
- **[📚 DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)** - Dokumentasi lengkap + troubleshooting

### 📊 Overview & Status
- **[🎯 MULAI-DARI-SINI.md](MULAI-DARI-SINI.md)** - Panduan singkat mulai dari mana
- **[📋 RINGKASAN-LENGKAP.md](RINGKASAN-LENGKAP.md)** - Index semua dokumentasi
- **[📊 STATUS-DEPLOYMENT.md](STATUS-DEPLOYMENT.md)** - Cek status & langkah selanjutnya

---

## 🚀 Memulai Frontend (Astro)

### 1. Install Dependensi
Jalankan perintah berikut di terminal:
```bash
npm install
```

### 2. Konfigurasi Endpoint WordPress
Buka file `.env` dan sesuaikan URL GraphQL dengan backend WordPress Anda:
```env
WORDPRESS_API_URL="http://localhost:8000/graphql"
```

### 3. Jalankan Server Development
```bash
npm run dev
```
Buka browser di [http://localhost:4321](http://localhost:4321).

### 4. Build untuk Production (Static HTML)
```bash
npm run build
npm run preview
```

---

## ⚙️ Konfigurasi Backend (WordPress)

1. **Install Plugin di WordPress:**
   - **WPGraphQL** *(Wajib)*: Menyediakan endpoint GraphQL di `/graphql`.
   - **Advanced Custom Fields (ACF)** *(Opsional tapi disarankan)*: Untuk custom fields.
   - **WPGraphQL for ACF** *(Opsional)*: Menghubungkan ACF ke schema WPGraphQL.

2. **Aktifkan CORS:**
   - Salin file `wordpress-helpers/mu-plugins/headless-cors.php` ke:
     `wp-content/mu-plugins/headless-cors.php`

3. **Setup Auto-Update (Opsional tapi Disarankan):**
   - Upload `wordpress-helpers/mu-plugins/github-webhook-trigger.php` ke:
     `wp-content/mu-plugins/github-webhook-trigger.php`
   - Ikuti panduan di [QUICK-START.md](QUICK-START.md)

4. **Uji Endpoint:**
   Buka menu **GraphQL > GraphiQL IDE** di WP Admin, lalu coba query sederhana:
   ```graphql
   {
     posts {
       nodes {
         title
         slug
       }
     }
   }
   ```

---

## 🚀 Deployment

### Deploy dari Lokal ke Hosting

Ikuti checklist deployment: **[DEPLOY-CHECKLIST.md](DEPLOY-CHECKLIST.md)**

**Ringkasan**:
1. Push code ke GitHub
2. GitHub Actions otomatis build
3. Setup Git di cPanel hosting
4. Website live! 🎉

### Sistem Auto-Update

Setelah deployment, setup auto-update agar website otomatis update saat artikel WordPress dipublish:

1. Buat GitHub Personal Access Token
2. Upload WordPress plugin
3. Konfigurasi plugin
4. Selesai!

Detail: **[QUICK-START.md](QUICK-START.md)**

---

## 🎯 Fitur

- ✅ Static Site Generation (super cepat!)
- ✅ Auto-sync data dari WordPress
- ✅ Auto-generate sitemap
- ✅ Auto-update saat artikel dipublish
- ✅ Responsive design
- ✅ SEO friendly
- ✅ Zero client-side JavaScript (kecuali yang diperlukan)

---

## 📦 Scripts

```bash
# Development
npm run dev          # Jalankan dev server dengan sync WordPress
npm run sync         # Sync data dari WordPress saja

# Production
npm run build        # Build website untuk production
npm run preview      # Preview hasil build

# Utilities
npm run astro        # Jalankan Astro CLI
npm run tunnel       # Buat tunnel untuk testing (localtunnel)
```

---

## 🔄 Alur Update Otomatis

```
WordPress (Publish Artikel)
        ↓
WordPress Plugin Trigger
        ↓
GitHub Actions Build
        ↓
Push ke Branch Production
        ↓
Hosting Auto-Pull
        ↓
Website Live Update! ✨
```

Timeline: 7-20 menit dari publish sampai live

---

## 🛠️ Tech Stack

- **Frontend Framework**: [Astro.js](https://astro.build)
- **CMS**: [WordPress](https://wordpress.org) + [WPGraphQL](https://www.wpgraphql.com)
- **Styling**: CSS (bisa ditambah Tailwind/UnoCSS)
- **Deployment**: GitHub Actions + cPanel
- **Sitemap**: [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)

---

## 📄 License

MIT License - bebas digunakan untuk project apapun!

