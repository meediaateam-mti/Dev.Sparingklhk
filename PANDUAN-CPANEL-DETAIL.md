# 🎯 PANDUAN LENGKAP SETUP cPANEL (Step-by-Step dengan Screenshot)

Panduan super detail untuk deploy website dari GitHub ke hosting cPanel.

---

## 📋 Yang Anda Butuhkan

Sebelum mulai, pastikan Anda punya:
- ✅ Akses login cPanel (username & password)
- ✅ Domain sudah pointing ke hosting
- ✅ Repository GitHub: `https://github.com/meediaateam-mti/Dev.Sparingklhk.git`
- ✅ Build GitHub sudah selesai (branch `production` sudah ada)

---

## 🚀 PART 1: Login ke cPanel

### Step 1.1: Buka cPanel

Ada beberapa cara akses cPanel:

**Cara 1 - Via Domain**:
```
https://sparingklhk.co.id/cpanel
atau
https://sparingklhk.co.id:2083
```

**Cara 2 - Via URL Hosting**:
```
https://cpanel.rumahweb.com
atau
https://panel.rumahweb.com
```
(Lihat email dari hosting untuk URL yang benar)

**Cara 3 - Via Client Area Hosting**:
1. Login ke client area/member area hosting Anda
2. Cari menu "My Services" atau "Layanan Saya"
3. Klik domain `sparingklhk.co.id`
4. Klik tombol "Login to cPanel"

### Step 1.2: Masukkan Username & Password

- **Username**: Biasanya di email welcome hosting (contoh: `sparingk123` atau `meediaateam`)
- **Password**: Password yang Anda buat/terima dari hosting

Klik **Log in**

✅ Anda sekarang masuk ke halaman utama cPanel!

---

## 🔧 PART 2: Setup Git Version Control

### Step 2.1: Cari Menu "Git Version Control"

Di halaman utama cPanel:

1. **Scroll ke bawah** atau gunakan **Search bar** di kanan atas
2. Ketik: `git` di search bar
3. Klik icon **"Git™ Version Control"**

**Lokasi biasanya**:
- Kategori: **"Files"** atau **"Advanced"**
- Icon: Logo Git (warna merah/oranye)

### Step 2.2: Halaman Git Version Control

Anda akan melihat halaman dengan:
- Judul: "Git™ Version Control"
- Tombol: **"Create"** di kanan atas
- List repository (kosong jika belum ada)

Klik tombol **"Create"** (biru, di kanan atas)

### Step 2.3: Form Create Repository

Sekarang Anda akan melihat form. Isi dengan data berikut:

---

#### 📝 FORM FIELD: Clone a Repository

**Clone URL** ⭐ (PENTING!)
```
https://github.com/meediaateam-mti/Dev.Sparingklhk.git
```

**Penjelasan**:
- Ini adalah URL repository GitHub Anda
- HARUS ada `.git` di akhir
- Copy-paste persis seperti di atas

---

#### 📝 FORM FIELD: Repository Path

**Repository Path** ⭐ (PENTING!)

**Pilihan A - Untuk Domain Utama**:
```
/public_html
```
Gunakan ini jika `sparingklhk.co.id` adalah domain utama Anda

**Pilihan B - Untuk Subdomain** (contoh: `www.sparingklhk.co.id`):
```
/public_html/www
```

**Pilihan C - Untuk Addon Domain**:
```
/home/username/sparingklhk.co.id
```
(Ganti `username` dengan username cPanel Anda)

**❓ Cara Tahu Path yang Benar**:
1. Buka **File Manager** di cPanel
2. Lihat folder mana yang sudah ada untuk domain Anda
3. Jika tidak ada, gunakan `/public_html`

---

#### 📝 FORM FIELD: Repository Name

**Repository Name** (Otomatis Terisi)
```
Dev.Sparingklhk
```

Ini akan otomatis terisi dari URL GitHub. **Biarkan saja**.

---

#### 📝 FORM FIELD LAINNYA

Bagian ini biasanya **TIDAK PERLU** diisi untuk repository public:

- **Clone Username**: (kosongkan)
- **Clone Password/Token**: (kosongkan)
- **Clone SSH Key**: (kosongkan)

**Catatan**: Hanya isi jika repository GitHub Anda **private**. Jika public, kosongkan saja.

---

### Step 2.4: Klik "Create"

1. **Double-check** semua data sudah benar
2. Klik tombol **"Create"** di bawah form (tombol biru)
3. **Tunggu** proses cloning (10-30 detik)

**Loading Screen**:
- Akan muncul loading/spinner
- Jangan tutup browser!
- Tunggu sampai selesai

**Jika Berhasil**:
- ✅ Muncul pesan: "Success: The system successfully cloned the repository..."
- ✅ Repository muncul di list dengan nama `Dev.Sparingklhk`

**Jika Gagal**:
- ❌ Periksa URL GitHub (harus ada `.git`)
- ❌ Periksa path folder (harus valid)
- ❌ Jika repository private, tambahkan authentication

---

## 🔄 PART 3: Switch ke Branch Production

**PENTING**: Repository GitHub punya 2 branch:
- `main` = source code (Astro files)
- `production` = hasil build (HTML files) ⭐ **INI YANG KITA BUTUHKAN!**

### Step 3.1: Klik "Manage"

Di halaman Git Version Control:
1. Cari repository **"Dev.Sparingklhk"** di list
2. Klik tombol **"Manage"** di sebelah kanan repository

### Step 3.2: Lihat Informasi Repository

Anda akan melihat halaman detail dengan beberapa tab:
- **Basic Information** (default aktif)
- **Pull or Deploy**
- **Branches**

Dan informasi seperti:
- Repository Path: `/public_html`
- Repository Name: `Dev.Sparingklhk`
- Current Branch: **main** ⚠️ (ini yang akan kita ganti!)

### Step 3.3: Switch Branch

**Cara 1 - Via Dropdown** (Paling Mudah):

1. Lihat bagian **"Current Branch"** atau **"Head"**
2. Ada dropdown yang menampilkan: `main`
3. Klik dropdown tersebut
4. Pilih: **`production`**
5. Klik **"Switch"** atau konfirmasi

**Cara 2 - Via Tab Branches**:

1. Klik tab **"Branches"** di atas
2. Cari branch bernama `production`
3. Klik tombol **"Switch"** di sebelah kanan branch production

### Step 3.4: Konfirmasi Switch

- Akan muncul konfirmasi/loading
- **Tunggu** hingga selesai (5-15 detik)
- Pesan sukses: "Successfully switched to branch production"

### Step 3.5: Verifikasi Branch

Pastikan sekarang:
- Current Branch: **production** ✅
- Atau di tab Branches, production ada tanda centang/active

---

## 📥 PART 4: Pull Files (Download dari GitHub)

Setelah switch ke branch production, file belum ter-download. Kita perlu pull.

### Step 4.1: Buka Tab "Pull or Deploy"

1. Masih di halaman Manage repository
2. Klik tab **"Pull or Deploy"** di atas
3. Anda akan melihat beberapa section

### Step 4.2: Section "Update from Remote"

Di bagian ini ada:
- Tombol **"Update from Remote"** (biru besar)
- Atau tombol **"Pull"**

### Step 4.3: Klik "Update from Remote"

1. Klik tombol **"Update from Remote"**
2. **Tunggu** proses pull (10-60 detik tergantung ukuran file)
3. Loading akan muncul

**Proses yang Terjadi**:
- Hosting download semua file dari GitHub branch production
- File HTML, CSS, JS, images, dll akan dicopy ke folder `/public_html`

### Step 4.4: Verifikasi Pull Berhasil

**Pesan Sukses**:
```
Successfully pulled from origin/production
Updated files:
  index.html
  artikel/index.html
  ...
```

Jika berhasil, Anda akan melihat list file yang di-update.

**Jika Error**:
- Baca pesan error
- Biasanya masalah: conflict, permission, atau path salah

---

## ⚙️ PART 5: Enable Automatic Deployment (Auto-Pull)

Ini PENTING! Agar hosting otomatis pull setiap ada update dari GitHub.

### Step 5.1: Scroll ke Section "Enable Automatic Deployment"

Masih di tab "Pull or Deploy", scroll ke bawah.

Anda akan melihat section:
```
Enable Automatic Deployment
```

### Step 5.2: Centang "Enable"

Ada checkbox:
```
☐ Enable automatic deployment from origin/production
```

**Centang checkbox** ini! ✅

### Step 5.3: Set Pull Interval

Setelah centang, akan muncul field:

**Pull Interval** (dalam menit):
```
[ 10 ] minutes
```

**Rekomendasi**:
- `5` menit = Update cepat, tapi sering pull (lebih banyak resource)
- `10` menit = **Recommended** ✅ Balance antara speed dan resource
- `15` menit = Update agak lambat, hemat resource

Isi: **`10`**

### Step 5.4: Save Settings

Klik tombol **"Save"** atau **"Update"** di bawah section.

**Pesan Sukses**:
```
✅ Automatic deployment enabled successfully
```

### Step 5.5: Verifikasi Auto-Pull Aktif

Setelah save, Anda akan melihat:
```
✅ Automatic deployment is enabled
Interval: 10 minutes
Next pull: [timestamp]
```

---

## 🔍 PART 6: Verifikasi File di Hosting

Mari kita pastikan file sudah benar-benar ada di hosting.

### Step 6.1: Buka File Manager

1. Kembali ke **Home** cPanel (klik logo cPanel di kiri atas)
2. Scroll atau search: **"File Manager"**
3. Klik icon **"File Manager"**

### Step 6.2: Navigate ke Folder Deployment

1. File Manager terbuka
2. Di sidebar kiri, klik folder: **`public_html`**
3. Atau navigate ke path yang Anda pilih tadi

### Step 6.3: Periksa File-File Ini

Anda HARUS melihat file-file ini:

**Files** (harus ada):
```
✅ index.html          (homepage)
✅ produk.html         (halaman produk)
✅ tentang-kami.html   (halaman tentang)
✅ sitemap-0.xml       (sitemap)
✅ robots.txt          (robots)
✅ favicon.png         (favicon)
```

**Folders** (harus ada):
```
✅ _astro/             (CSS, JS, assets Astro)
✅ artikel/            (halaman artikel/blog)
✅ posts/              (dynamic post pages)
```

### Step 6.4: Preview File

1. **Klik kanan** pada `index.html`
2. Pilih **"View"** atau **"Code Editor"**
3. Pastikan isinya adalah HTML (bukan source code Astro)

**Yang BENAR** (harus tampak seperti ini):
```html
<!DOCTYPE html>
<html>
<head>
  <title>Sparingklhk</title>
  ...
</head>
<body>
  ...
</body>
</html>
```

**Yang SALAH** (jika tampak seperti ini, Anda salah branch!):
```astro
---
import Layout from '../layouts/Layout.astro';
---
```

Jika isinya Astro code, berarti Anda masih di branch `main`. Ulangi PART 3!

---

## 🌐 PART 7: Test Website di Browser

### Step 7.1: Buka Domain

Buka browser baru, ketik:
```
https://sparingklhk.co.id
```

### Step 7.2: Yang Harus Terlihat

✅ **Homepage** muncul dengan konten WordPress
✅ **Styling** sudah bagus (CSS loaded)
✅ **Logo/Images** muncul
✅ **Menu navigation** berfungsi

### Step 7.3: Test Halaman Lain

Klik menu atau akses langsung:

```
https://sparingklhk.co.id/artikel/
https://sparingklhk.co.id/produk/
https://sparingklhk.co.id/tentang-kami/
```

Semua harus berfungsi!

### Step 7.4: Test Artikel Individual

1. Buka halaman artikel: `https://sparingklhk.co.id/artikel/`
2. Klik salah satu artikel
3. Pastikan artikel bisa dibuka
4. URL contoh: `https://sparingklhk.co.id/posts/nama-artikel/`

### Step 7.5: Test Sitemap

Buka:
```
https://sparingklhk.co.id/sitemap-0.xml
```

Harus muncul XML dengan list semua halaman website.

### Step 7.6: Test di Mobile

Buka website di HP, pastikan responsive dan berfungsi baik.

---

## 🔐 PART 8: Setup HTTPS/SSL (Bonus)

### Step 8.1: Cek SSL Certificate

1. Kembali ke cPanel
2. Cari **"SSL/TLS Status"**
3. Klik SSL/TLS Status

### Step 8.2: Verifikasi SSL Aktif

Lihat domain `sparingklhk.co.id`:
- ✅ Icon hijau = SSL aktif
- ⚠️ Icon kuning/merah = SSL belum aktif

### Step 8.3: Install SSL (Jika Belum Aktif)

Jika belum aktif:
1. Centang domain `sparingklhk.co.id`
2. Klik **"Run AutoSSL"**
3. Tunggu proses selesai (1-5 menit)

### Step 8.4: Force HTTPS

Agar semua akses otomatis pakai HTTPS:

1. Buka **File Manager**
2. Navigate ke `/public_html`
3. Cari file **`.htaccess`**
4. Jika tidak ada, klik **"+ File"**, buat file bernama `.htaccess`
5. **Edit** file `.htaccess`
6. Tambahkan di **PALING ATAS**:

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

7. **Save Changes**

### Step 8.5: Test Force HTTPS

Akses: `http://sparingklhk.co.id` (tanpa 's')

Harus otomatis redirect ke: `https://sparingklhk.co.id` ✅

---

## ✅ CHECKLIST FINAL - Pastikan Semua Sudah Dikerjakan

Centang semua item ini:

### Setup cPanel
- [ ] Sudah login ke cPanel
- [ ] Git Version Control sudah dibuka
- [ ] Repository sudah di-clone dari GitHub
- [ ] Repository muncul di list dengan nama "Dev.Sparingklhk"

### Branch & Files
- [ ] Sudah switch ke branch **production** (bukan main!)
- [ ] Sudah pull/update from remote
- [ ] File `index.html` ada di `/public_html`
- [ ] Folder `_astro/`, `artikel/`, `posts/` ada

### Auto-Pull
- [ ] Automatic Deployment sudah **enabled**
- [ ] Pull interval sudah diset (10 menit)
- [ ] Ada pesan "Next pull: ..."

### Website Testing
- [ ] Homepage bisa diakses: https://sparingklhk.co.id
- [ ] Halaman artikel bisa diakses
- [ ] Halaman produk bisa diakses
- [ ] Halaman tentang bisa diakses
- [ ] Artikel individual bisa dibuka
- [ ] Sitemap bisa diakses: https://sparingklhk.co.id/sitemap-0.xml
- [ ] Website responsive di mobile

### Security
- [ ] SSL certificate aktif (icon hijau)
- [ ] Force HTTPS sudah disetup di .htaccess
- [ ] Akses HTTP redirect ke HTTPS

---

## 🎉 SELESAI!

Website Anda sudah live dan berjalan!

### 🔄 Cara Kerja Auto-Update Sekarang

Setiap **10 menit**, hosting akan:
1. Cek apakah ada update di GitHub branch production
2. Jika ada update, otomatis pull (download)
3. File website otomatis terupdate

### 📅 Timeline Update

```
1. Anda push code ke GitHub (branch main)
        ↓ (2-5 menit)
2. GitHub Actions build & push ke branch production
        ↓ (5-15 menit - tunggu interval auto-pull)
3. cPanel auto-pull dari branch production
        ↓
4. Website live terupdate! ✅
```

**Total waktu**: 7-20 menit dari push sampai live

---

## 🆘 TROUBLESHOOTING UMUM

### ❌ Problem: "Git is not available"

**Solusi**:
- Hosting Anda belum support Git
- Contact support hosting untuk enable Git
- Atau upgrade paket hosting

### ❌ Problem: "Directory is not empty"

**Solusi**:
1. Gunakan path folder yang berbeda (buat folder baru)
2. Atau kosongkan folder yang ada di File Manager
3. Atau gunakan path: `/public_html/website`

### ❌ Problem: "Authentication failed"

**Solusi**:
- Jika repository **public**: Pastikan URL benar
- Jika repository **private**:
  1. Di GitHub: Settings > Deploy keys
  2. Di cPanel Manage: Generate deploy key
  3. Copy public key ke GitHub

### ❌ Problem: Website tampil tapi blank/no style

**Solusi**:
1. Cek di File Manager apakah folder `_astro/` ada
2. Pastikan Anda di branch **production**, bukan main
3. Clear browser cache (Ctrl+Shift+R)

### ❌ Problem: 404 Not Found untuk artikel

**Solusi**:
1. Pastikan folder `posts/` ada di hosting
2. Cek di GitHub branch production apakah folder posts ada
3. Pull ulang: Update from Remote

### ❌ Problem: Auto-pull tidak bekerja

**Solusi**:
1. Verifikasi "Enable Automatic Deployment" sudah dicentang
2. Tunggu sesuai interval (10 menit)
3. Atau manual pull: Manage > Pull or Deploy > Update from Remote
4. Cek cron jobs di cPanel apakah ada error

---

## 📞 Butuh Bantuan Lebih?

**Dokumentasi Lain**:
- Troubleshooting lengkap: `DEPLOYMENT-GUIDE.md`
- Setup auto-update WordPress: `QUICK-START.md`

**Support Hosting**:
- Contact support hosting Anda
- Berikan info: "Butuh bantuan setup Git Version Control"

---

**Panduan ini dibuat untuk**: Rumahweb / cPanel shared hosting

Selamat! Website Anda sudah live! 🚀🎉
