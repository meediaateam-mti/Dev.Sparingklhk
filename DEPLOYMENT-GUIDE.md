# 🚀 Panduan Deployment & Auto-Update

Panduan lengkap untuk setup sistem auto-update artikel dan sitemap.

## 📋 Daftar Isi

1. [Setup GitHub Personal Access Token](#1-setup-github-personal-access-token)
2. [Install Plugin WordPress](#2-install-plugin-wordpress)
3. [Konfigurasi Plugin](#3-konfigurasi-plugin)
4. [Test Auto-Update](#4-test-auto-update)
5. [Cara Kerja Sistem](#5-cara-kerja-sistem)
6. [Troubleshooting](#6-troubleshooting)

---

## 1. Setup GitHub Personal Access Token

### Buat Token Baru

1. Buka [GitHub Settings > Personal Access Tokens](https://github.com/settings/tokens/new)
2. Klik **Generate new token (classic)**
3. Isi form:
   - **Note**: `WordPress Auto Rebuild Token`
   - **Expiration**: `No expiration` atau pilih durasi sesuai kebutuhan
   - **Select scopes**: Centang **`repo`** (Full control of private repositories)
4. Scroll ke bawah, klik **Generate token**
5. **PENTING**: Salin token yang dihasilkan (format: `ghp_xxxxxxxxxxxxxxxxxxxx`)
   - Token hanya ditampilkan sekali!
   - Simpan di tempat aman (password manager)

### Simpan Token sebagai GitHub Secret (Opsional untuk keamanan)

Jika tidak ingin menyimpan token di WordPress:

1. Buka repository GitHub Anda
2. **Settings** > **Secrets and variables** > **Actions**
3. Klik **New repository secret**
4. Name: `GITHUB_WEBHOOK_TOKEN`
5. Value: paste token Anda
6. Klik **Add secret**

---

## 2. Install Plugin WordPress

### Metode 1: Upload via FTP/SFTP

1. Upload file `wordpress-helpers/mu-plugins/github-webhook-trigger.php` ke:
   ```
   /wp-content/mu-plugins/github-webhook-trigger.php
   ```

2. Buat folder `mu-plugins` jika belum ada

3. File akan otomatis aktif (mu-plugins = must-use plugins)

### Metode 2: Upload via WordPress Admin

1. Login ke WordPress Admin
2. **Plugins** > **Add New** > **Upload Plugin**
3. Upload file ZIP yang berisi `github-webhook-trigger.php`
4. Aktifkan plugin

### Metode 3: Via cPanel File Manager

1. Login ke cPanel
2. Buka **File Manager**
3. Navigate ke `/public_html/wp-content/mu-plugins/`
4. Upload `github-webhook-trigger.php`

---

## 3. Konfigurasi Plugin

### Via WordPress Admin

1. Login ke WordPress Admin
2. Buka **Settings** > **GitHub Rebuild**
3. Isi konfigurasi:

   **GitHub Repository**:
   ```
   username/Dev.Sparingklhk
   ```
   Ganti `username` dengan username GitHub Anda

   **GitHub Personal Access Token**:
   ```
   ghp_xxxxxxxxxxxxxxxxxxxx
   ```
   Paste token yang sudah dibuat

4. Klik **Save Changes**

### Via wp-config.php (Metode Alternatif - Lebih Aman)

Tambahkan di file `wp-config.php` (sebelum `/* That's all, stop editing! */`):

```php
// GitHub Auto Rebuild Configuration
define('GITHUB_REPO', 'username/Dev.Sparingklhk'); // Ganti dengan repo Anda
define('GITHUB_WEBHOOK_TOKEN', 'ghp_xxxxxxxxxxxxxxxxxxxx'); // Ganti dengan token Anda
```

---

## 4. Test Auto-Update

### Test 1: Via WordPress Admin

1. Buka **Settings** > **GitHub Rebuild**
2. Scroll ke bawah ke bagian **Test Webhook**
3. Klik tombol **Test Trigger Rebuild**
4. Tunggu pesan sukses/error

### Test 2: Publish Artikel Baru

1. Buat artikel baru di WordPress
2. Klik **Publish**
3. Periksa:
   - Di WordPress akan muncul notice hijau: "GitHub Rebuild Triggered!"
   - Buka [GitHub Actions](https://github.com/username/Dev.Sparingklhk/actions)
   - Lihat workflow "Build & Publish to Production Branch" sedang berjalan
   - Tunggu ~2-5 menit hingga selesai

### Test 3: Update Artikel yang Sudah Ada

1. Edit artikel yang sudah dipublish
2. Ubah konten
3. Klik **Update**
4. Proses yang sama dengan Test 2 akan berjalan

---

## 5. Cara Kerja Sistem

### Alur Kerja Auto-Update

```
WordPress (Publish Artikel)
        ↓
WordPress Plugin (Trigger)
        ↓
GitHub API (Repository Dispatch)
        ↓
GitHub Actions Workflow
        ↓
1. Checkout code
2. Install dependencies
3. Sync data dari WordPress (npm run build)
4. Generate sitemap otomatis (Astro sitemap)
5. Push ke branch production
        ↓
Hosting (cPanel Auto-pull dari production branch)
        ↓
Website Live dengan Artikel & Sitemap Terupdate
```

### Komponen yang Bekerja

1. **WordPress Plugin** (`github-webhook-trigger.php`)
   - Mendeteksi saat artikel dipublish/update
   - Mengirim request ke GitHub API

2. **GitHub Actions** (`.github/workflows/deploy-rumahweb.yml`)
   - Menerima trigger dari WordPress
   - Menjalankan build process
   - Deploy ke branch production

3. **Astro Sitemap** (`astro.config.mjs`)
   - Otomatis generate sitemap.xml saat build
   - Mencakup semua halaman termasuk artikel baru

4. **Hosting Auto-Deploy**
   - Pull otomatis dari branch production
   - Atau manual via cPanel Git Version Control

---

## 6. Troubleshooting

### ❌ Error: "Token atau Repo tidak dikonfigurasi"

**Solusi**:
- Pastikan sudah mengisi GitHub Repository dan Token di Settings > GitHub Rebuild
- Atau tambahkan di wp-config.php

### ❌ Error: "HTTP 401 Unauthorized"

**Solusi**:
- Token salah atau expired
- Buat token baru dengan scope `repo`
- Update token di WordPress

### ❌ Error: "HTTP 404 Not Found"

**Solusi**:
- Repository name salah
- Format harus: `username/repository-name`
- Periksa ejaan nama repository

### ❌ Workflow tidak ter-trigger

**Solusi**:
1. Cek di GitHub Actions apakah ada workflow yang berjalan
2. Pastikan workflow file `.github/workflows/deploy-rumahweb.yml` ada
3. Pastikan `repository_dispatch` dengan `types: [wordpress_publish]` ada di workflow

### ❌ Build berhasil tapi website tidak update

**Solusi**:
1. Cek apakah build push ke branch `production`
2. Pastikan hosting sudah setup untuk pull dari branch `production`
3. Setup cPanel Git Version Control:
   - **Repository**: URL GitHub repo Anda
   - **Branch**: `production`
   - Enable **Pull on Schedule** setiap 5-15 menit

### 🔍 Check Error Log

**Di WordPress**:
1. Enable WP_DEBUG di wp-config.php:
   ```php
   define('WP_DEBUG', true);
   define('WP_DEBUG_LOG', true);
   ```
2. Cek file: `wp-content/debug.log`

**Di GitHub**:
1. Buka repository > **Actions**
2. Klik workflow yang gagal
3. Lihat detail error di log

---

## 🎯 Tips Optimasi

### 1. Cache Busting

Jika konten tidak berubah meski sudah rebuild, tambahkan cache busting:

**Di .htaccess** (untuk Apache):
```apache
<FilesMatch "\.(html|htm|js|css)$">
    FileETag None
    Header unset ETag
    Header set Cache-Control "max-age=0, no-cache, no-store, must-revalidate"
    Header set Pragma "no-cache"
    Header set Expires "Wed, 11 Jan 1984 05:00:00 GMT"
</FilesMatch>
```

### 2. Scheduled Rebuild

Workflow sudah include cron schedule untuk rebuild otomatis setiap hari pukul 11:50 WIB:

```yaml
schedule:
  - cron: '50 4 * * *'  # 04:50 UTC = 11:50 WIB
```

Ini memastikan website selalu sync dengan WordPress meski tidak ada artikel baru.

### 3. Manual Rebuild

Jika perlu rebuild manual tanpa publish artikel:

1. Buka [GitHub Actions](https://github.com/username/Dev.Sparingklhk/actions)
2. Pilih workflow "Build & Publish to Production Branch"
3. Klik **Run workflow**
4. Pilih branch `main`
5. Klik **Run workflow**

---

## 📞 Support

Jika masih ada masalah:

1. Periksa [GitHub Actions Log](https://github.com/username/Dev.Sparingklhk/actions)
2. Periksa WordPress debug.log
3. Pastikan semua konfigurasi sudah benar

---

## ✅ Checklist Setup

- [ ] GitHub Personal Access Token sudah dibuat
- [ ] Plugin WordPress sudah diupload dan aktif
- [ ] Konfigurasi Repository dan Token sudah diisi
- [ ] Test webhook berhasil
- [ ] Test publish artikel berhasil trigger rebuild
- [ ] Website live sudah update dengan artikel baru
- [ ] Sitemap.xml terupdate dengan artikel baru
- [ ] Hosting sudah setup auto-pull dari branch production

Selamat! Sistem auto-update Anda sudah siap! 🎉
