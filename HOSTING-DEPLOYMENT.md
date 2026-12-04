# 🌐 Panduan Deploy ke Hosting (cPanel/Rumahweb)

Panduan lengkap untuk deploy website dari GitHub ke hosting Anda sehingga website bisa diakses publik.

---

## 📋 Daftar Isi

1. [Push Code ke GitHub](#1-push-code-ke-github)
2. [Trigger Build Pertama](#2-trigger-build-pertama)
3. [Setup Hosting cPanel](#3-setup-hosting-cpanel)
4. [Verifikasi Website Live](#4-verifikasi-website-live)
5. [Setup Domain (Opsional)](#5-setup-domain-opsional)

---

## 1. Push Code ke GitHub

### Jika Belum Membuat Repository

1. **Buat Repository Baru di GitHub**:
   - Buka: https://github.com/new
   - **Repository name**: `Dev.Sparingklhk`
   - **Visibility**: Public atau Private (terserah)
   - **JANGAN** centang "Initialize this repository with"
   - Klik **Create repository**

2. **Push Code dari Lokal ke GitHub**:

Buka terminal/command prompt di folder project Anda, lalu jalankan:

```bash
# Jika belum init git
git init

# Add semua file
git add .

# Commit pertama
git commit -m "Initial commit - Astro website with WordPress integration"

# Tambahkan remote (ganti USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/Dev.Sparingklhk.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

### Jika Sudah Ada Repository

```bash
# Add dan commit perubahan terbaru
git add .
git commit -m "Add auto-update system and deployment config"
git push
```

---

## 2. Trigger Build Pertama

Setelah push ke GitHub, otomatis akan trigger GitHub Actions untuk build.

### Verifikasi Build Berjalan

1. Buka repository GitHub Anda: `https://github.com/USERNAME/Dev.Sparingklhk`
2. Klik tab **Actions**
3. Lihat workflow "Build & Publish to Production Branch" sedang berjalan (orange dot)
4. Tunggu hingga selesai (green checkmark ✅) - biasanya 2-5 menit

### Jika Build Gagal

Klik workflow yang gagal, lihat error log:
- **Error "npm ci"**: Hapus `package-lock.json` dan `node_modules`, lalu `npm install` ulang di lokal, commit dan push
- **Error build**: Cek error message di log

### Verifikasi Branch Production

Setelah build sukses:
1. Di repository GitHub, klik dropdown branch (biasanya ada tulisan "main")
2. Pilih **production**
3. Anda akan melihat semua file HTML hasil build (bukan source code)

✅ Jika sudah ada branch `production` dengan file HTML, build berhasil!

---

## 3. Setup Hosting cPanel

Sekarang kita akan setup hosting untuk pull code dari GitHub.

### A. Login ke cPanel

1. Login ke cPanel hosting Anda (biasanya: `namadomain.com/cpanel` atau `cpanel.hosting.com`)
2. Username dan password dari email hosting atau dari panel control hosting

### B. Setup Git Version Control

1. **Di cPanel, cari dan klik "Git Version Control"**

2. **Klik tombol "Create"**

3. **Isi form dengan data berikut**:

   | Field | Value |
   |-------|-------|
   | **Clone URL** | `https://github.com/USERNAME/Dev.Sparingklhk.git` |
   | **Repository Path** | `/public_html` atau `/public_html/sparingklhk` |
   | **Repository Name** | `Dev.Sparingklhk` (otomatis terisi) |

   **Penting**: 
   - Ganti `USERNAME` dengan username GitHub Anda
   - Jika domain utama: gunakan `/public_html`
   - Jika subdomain/addon domain: gunakan path domain tersebut (misal: `/public_html/sparingklhk`)

4. **Klik "Create"**

   - Tunggu proses cloning selesai
   - Jika repository private, akan minta authentication (lihat bagian troubleshooting)

### C. Switch ke Branch Production

Setelah repository ter-clone:

1. **Klik tombol "Manage"** di repository yang baru dibuat
2. Di bagian **"Pull or Deploy"**, klik tab **"Switch Branch"**
3. Pilih branch **`production`**
4. Klik **"Switch"**
5. Tunggu proses selesai

### D. Update dari Remote (Pull)

1. Masih di halaman Manage
2. Klik tab **"Pull or Deploy"**
3. Klik **"Update from Remote"**
4. Tunggu proses selesai

✅ File website Anda sekarang sudah ada di hosting!

### E. Setup Auto-Pull (Agar Otomatis Update)

Supaya hosting otomatis pull setiap ada update:

1. Masih di halaman Manage
2. Di bagian **"Enable Automatic Deployment"**:
   - **Enable**: ✅ Centang
   - **Pull Interval**: `5` atau `10` atau `15` menit (sesuai kebutuhan)
3. Klik **"Save"**

---

## 4. Verifikasi Website Live

### A. Cek File di File Manager

1. Di cPanel, buka **File Manager**
2. Navigate ke folder deployment (misal: `/public_html`)
3. Pastikan ada file-file HTML:
   ```
   index.html
   artikel/
   posts/
   produk.html
   tentang-kami.html
   sitemap-0.xml
   robots.txt
   _astro/
   ```

### B. Akses Website

Buka browser, akses domain Anda:
- **Domain utama**: `https://sparingklhk.co.id`
- **Subdomain**: `https://subdomain.sparingklhk.co.id`
- **Temporary URL**: `https://ipserver/~username`

✅ Website Anda seharusnya sudah live!

---

## 5. Setup Domain (Opsional)

### A. Jika Menggunakan Domain Utama

Jika deploy ke `/public_html`, domain utama otomatis mengarah ke sana.

### B. Jika Menggunakan Subdomain

1. **Di cPanel, klik "Subdomains"**
2. **Buat subdomain baru**:
   - **Subdomain**: `www` atau nama lain
   - **Document Root**: arahkan ke folder deployment
3. **Create**

### C. Jika Menggunakan Addon Domain

1. **Di cPanel, klik "Addon Domains"**
2. **Tambah domain baru**:
   - **New Domain Name**: `sparingklhk.co.id`
   - **Document Root**: arahkan ke folder deployment
3. **Add Domain**

### D. Force HTTPS (Rekomendasi)

1. **Di cPanel, klik "SSL/TLS Status"**
2. Pastikan domain Anda ada SSL certificate
3. **Buat file `.htaccess`** di folder deployment:

```apache
# Force HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove trailing slash
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} (.+)/$
RewriteRule ^ %1 [R=301,L]
```

---

## 🎯 Alur Lengkap Update Otomatis

Setelah setup selesai, berikut alur update otomatis:

```
1. Publish Artikel di WordPress
        ↓
2. WordPress Plugin Trigger GitHub
        ↓
3. GitHub Actions Build & Push ke Branch Production
        ↓
4. Hosting Auto-Pull dari Branch Production (setiap 5-15 menit)
        ↓
5. Website Live Update! ✅
```

**Timeline**:
- WordPress trigger: instant
- GitHub build: 2-5 menit
- Hosting pull: 5-15 menit (tergantung interval)
- **Total**: 7-20 menit dari publish sampai live

---

## 🔧 Troubleshooting

### ❌ Error: "Authentication Required" (Repository Private)

**Solusi 1 - Buat Repository Public**:
1. GitHub repository > Settings
2. Scroll bawah > Danger Zone
3. Change visibility > Public

**Solusi 2 - Deploy Key (Repository tetap Private)**:
1. Di cPanel Git Manage > **Generate Deploy Key**
2. Salin public key yang dihasilkan
3. GitHub repository > Settings > Deploy keys
4. Add deploy key, paste key, centang "Allow write access"
5. Save

### ❌ Error: "Directory not empty"

**Solusi**:
1. Buat folder baru di cPanel File Manager
2. Gunakan folder tersebut sebagai Repository Path
3. Atau kosongkan folder yang ada di File Manager

### ❌ Website menampilkan "Index of /" (directory listing)

**Solusi**:
Pastikan ada file `index.html` di root folder deployment.

### ❌ Website menampilkan halaman lama hosting

**Solusi 1 - Clear browser cache**:
- Tekan `Ctrl+Shift+R` (Windows) atau `Cmd+Shift+R` (Mac)

**Solusi 2 - Disable cPanel cache**:
1. cPanel > File Manager
2. Edit `.htaccess`, tambahkan:
```apache
<FilesMatch "\.(html|htm)$">
    FileETag None
    Header unset ETag
    Header set Cache-Control "max-age=0, no-cache, no-store, must-revalidate"
</FilesMatch>
```

### ❌ File/Folder tidak ter-pull

**Solusi**:
1. Cek di GitHub branch production apakah file ada
2. Di cPanel Git Manage > Pull or Deploy > **Reset HEAD** (hati-hati, akan override semua perubahan lokal)
3. Lalu **Update from Remote**

### ❌ Auto-pull tidak bekerja

**Solusi**:
1. Cek di cPanel Git Manage apakah "Enable Automatic Deployment" sudah dicentang
2. Tunggu sesuai interval yang diset
3. Atau manual pull via **Update from Remote**

---

## 📊 Checklist Deployment

- [ ] Code sudah di-push ke GitHub (branch main)
- [ ] GitHub Actions build berhasil (branch production sudah ada)
- [ ] cPanel Git Version Control sudah setup
- [ ] Repository sudah di-clone ke hosting
- [ ] Sudah switch ke branch production
- [ ] Sudah pull pertama kali (Update from Remote)
- [ ] Auto-pull sudah diaktifkan
- [ ] Website bisa diakses via browser
- [ ] Semua halaman berfungsi normal
- [ ] SSL/HTTPS sudah aktif
- [ ] WordPress plugin auto-trigger sudah dipasang

---

## 🎉 Selamat!

Website Anda sekarang sudah live dan akan otomatis update setiap kali ada artikel baru dipublish di WordPress!

**Testing**:
1. Publish artikel baru di WordPress
2. Tunggu 7-20 menit
3. Refresh website - artikel baru sudah muncul!
4. Cek sitemap: `https://sparingklhk.co.id/sitemap-0.xml`

---

## 📞 Butuh Bantuan?

Jika masih ada masalah:
1. Cek GitHub Actions log
2. Cek cPanel Error Log
3. Cek browser console untuk JavaScript error
4. Contact support hosting jika ada masalah dengan Git Version Control

---

**Update terakhir**: Panduan ini dibuat untuk Rumahweb/cPanel shared hosting. Jika menggunakan hosting lain (VPS, cloud), prosesnya mungkin berbeda.
