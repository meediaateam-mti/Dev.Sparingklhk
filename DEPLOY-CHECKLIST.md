# ✅ Deploy Checklist - Step by Step

Ikuti checklist ini untuk deploy website dari lokal ke hosting.

---

## 📦 FASE 1: Persiapan (5 menit)

### ☐ 1.1. Pastikan Code Sudah Siap

```bash
# Test build di lokal
npm run build
```

✅ Harus sukses tanpa error!

### ☐ 1.2. Pastikan .gitignore Sudah Benar

File yang TIDAK boleh di-push ke GitHub:
- ✅ `node_modules/`
- ✅ `dist/`
- ✅ `.env` (jangan push file ini!)
- ✅ `.wp-cache.json`

File yang HARUS di-push:
- ✅ Semua file di `src/`
- ✅ `package.json`
- ✅ `package-lock.json`
- ✅ `astro.config.mjs`
- ✅ `.github/workflows/`

---

## 🚀 FASE 2: Push ke GitHub (5 menit)

### ☐ 2.1. Buat Repository GitHub (Jika Belum Ada)

1. Buka: https://github.com/new
2. **Repository name**: `Dev.Sparingklhk`
3. **Visibility**: Public (atau Private jika mau)
4. **JANGAN** centang "Add a README"
5. Klik **Create repository**

### ☐ 2.2. Push Code dari Lokal

Jalankan command ini di folder project:

```bash
# Jika belum ada git
git init

# Add semua file
git add .

# Commit
git commit -m "Initial deployment setup"

# Add remote (GANTI 'USERNAME' dengan username GitHub Anda!)
git remote add origin https://github.com/USERNAME/Dev.Sparingklhk.git

# Push
git branch -M main
git push -u origin main
```

**Ganti `USERNAME`** dengan username GitHub Anda!

### ☐ 2.3. Verifikasi Push Berhasil

1. Buka: `https://github.com/USERNAME/Dev.Sparingklhk`
2. Pastikan semua file sudah ada
3. Pastikan folder `src/`, `public/`, `.github/` sudah ada

---

## ⚙️ FASE 3: GitHub Actions Build (5 menit)

### ☐ 3.1. Verifikasi Workflow Berjalan

1. Di GitHub repository, klik tab **Actions**
2. Lihat workflow "Build & Publish to Production Branch"
3. Status harus **orange** (running) atau **green** (success)

### ☐ 3.2. Tunggu Build Selesai

- Biasanya 2-5 menit
- Refresh halaman untuk update status

### ☐ 3.3. Verifikasi Branch Production Ada

1. Klik dropdown branch (tulisan "main")
2. Pilih **production**
3. Pastikan ada file: `index.html`, `artikel/`, `sitemap-0.xml`, dll.

✅ Jika branch production ada dengan file HTML, build BERHASIL!

❌ Jika build gagal:
- Klik workflow yang gagal
- Baca error message
- Fix error, commit, push ulang

---

## 🌐 FASE 4: Setup Hosting cPanel (10 menit)

### ☐ 4.1. Login ke cPanel

URL: Biasanya `namadomain.com/cpanel` atau dari panel hosting

### ☐ 4.2. Buka Git Version Control

Cari dan klik "Git™ Version Control" di cPanel

### ☐ 4.3. Create Repository

Klik tombol **"Create"**, isi:

```
Clone URL: https://github.com/USERNAME/Dev.Sparingklhk.git
Repository Path: /public_html
```

**PENTING**: 
- Ganti `USERNAME` dengan username GitHub Anda!
- Gunakan `/public_html` untuk domain utama
- Gunakan `/public_html/subdomain` untuk subdomain

Klik **"Create"** dan tunggu selesai.

### ☐ 4.4. Switch ke Branch Production

1. Klik **"Manage"** pada repository
2. Tab **"Switch Branch"**
3. Pilih **production**
4. Klik **"Switch"**
5. Tunggu selesai

### ☐ 4.5. Pull Files

1. Tab **"Pull or Deploy"**
2. Klik **"Update from Remote"**
3. Tunggu selesai

### ☐ 4.6. Enable Auto-Pull

1. Di bagian **"Enable Automatic Deployment"**
2. Centang **Enable**
3. Set interval: **10 minutes** (atau 5/15 sesuai kebutuhan)
4. Klik **"Save"**

---

## 🔍 FASE 5: Verifikasi Website (5 menit)

### ☐ 5.1. Cek File di Hosting

1. cPanel > **File Manager**
2. Navigate ke `/public_html` (atau path yang Anda pilih)
3. Pastikan ada file:
   - ✅ `index.html`
   - ✅ Folder `artikel/`
   - ✅ Folder `posts/`
   - ✅ `produk.html`
   - ✅ `tentang-kami.html`
   - ✅ `sitemap-0.xml`
   - ✅ `robots.txt`
   - ✅ Folder `_astro/`

### ☐ 5.2. Test Website di Browser

Buka: `https://sparingklhk.co.id` (atau domain Anda)

Cek halaman-halaman ini:
- ☐ Homepage: `https://sparingklhk.co.id/`
- ☐ Artikel: `https://sparingklhk.co.id/artikel/`
- ☐ Produk: `https://sparingklhk.co.id/produk/`
- ☐ Tentang: `https://sparingklhk.co.id/tentang-kami/`
- ☐ Sitemap: `https://sparingklhk.co.id/sitemap-0.xml`

### ☐ 5.3. Test Artikel Individual

Klik salah satu artikel, pastikan bisa dibuka.

### ☐ 5.4. Test di Mobile

Buka website di HP, pastikan responsive.

---

## 🔐 FASE 6: Setup HTTPS (5 menit)

### ☐ 6.1. Verifikasi SSL Aktif

1. cPanel > **SSL/TLS Status**
2. Pastikan domain Anda memiliki SSL certificate (icon hijau)
3. Jika belum, klik **Install AutoSSL**

### ☐ 6.2. Force HTTPS

1. cPanel > File Manager
2. Edit file `.htaccess` di `/public_html`
3. Tambahkan di paling atas:

```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

4. Save
5. Test: akses `http://sparingklhk.co.id` (tanpa s), harus redirect ke `https://`

---

## 🎯 FASE 7: Setup Auto-Update WordPress (10 menit)

Ikuti panduan di **QUICK-START.md** untuk setup auto-update saat artikel dipublish.

### ☐ 7.1. Buat GitHub Token

https://github.com/settings/tokens/new

### ☐ 7.2. Upload Plugin WordPress

Upload `github-webhook-trigger.php` ke `/wp-content/mu-plugins/`

### ☐ 7.3. Konfigurasi Plugin

Settings > GitHub Rebuild

### ☐ 7.4. Test

Publish artikel baru, tunggu 10-20 menit, cek website.

---

## 📊 Final Checklist

Pastikan semua ini sudah:

### Code & GitHub
- ☐ Code sudah di-push ke GitHub (branch main)
- ☐ GitHub Actions workflow sudah berjalan
- ☐ Branch production sudah ada dengan file HTML

### Hosting
- ☐ Git Version Control sudah setup
- ☐ Repository sudah di-clone ke hosting  
- ☐ Sudah switch ke branch production
- ☐ Files sudah di-pull ke hosting
- ☐ Auto-pull sudah diaktifkan

### Website
- ☐ Website bisa diakses via domain
- ☐ Semua halaman berfungsi (home, artikel, produk, tentang)
- ☐ Artikel individual bisa dibuka
- ☐ Sitemap.xml bisa diakses
- ☐ Website responsive di mobile
- ☐ HTTPS sudah aktif dan force redirect

### WordPress Integration
- ☐ Plugin auto-trigger sudah dipasang
- ☐ Plugin sudah dikonfigurasi
- ☐ Test trigger berhasil

---

## 🎉 SELESAI!

Website Anda sudah live dan siap untuk:
- ✅ Auto-update saat artikel WordPress dipublish
- ✅ Auto-rebuild setiap hari
- ✅ Sitemap otomatis terupdate

---

## 🆘 Troubleshooting Quick Reference

| Masalah | Solusi |
|---------|--------|
| Build GitHub gagal | Cek Actions log, fix error, push ulang |
| Repository private error | Buat public atau setup deploy key |
| Website tidak update | Tunggu auto-pull interval atau manual pull |
| 404 Not Found | Cek path deployment benar |
| Mixed content HTTPS | Force HTTPS di .htaccess |
| Artikel tidak muncul | Cek WordPress GraphQL endpoint aktif |

---

**Dokumentasi Lengkap**:
- Initial deployment: `HOSTING-DEPLOYMENT.md`
- Auto-update setup: `QUICK-START.md`
- Full guide: `DEPLOYMENT-GUIDE.md`
