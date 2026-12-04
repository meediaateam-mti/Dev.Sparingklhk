# 🎯 MULAI DARI SINI - Panduan Deploy ke Hosting

Anda sekarang di tahap: **Code ada di lokal dan GitHub, mau deploy ke hosting**

---

## 🚦 Langkah Cepat (30 menit)

### STEP 1: Push ke GitHub (5 menit)

```bash
# Di folder project, jalankan:
git add .
git commit -m "Ready for deployment"
git push
```

Jika belum ada repository GitHub:
```bash
# Buat dulu di https://github.com/new
# Lalu jalankan:
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/Dev.Sparingklhk.git
git branch -M main
git push -u origin main
```

**Ganti `USERNAME`** dengan username GitHub Anda!

---

### STEP 2: Tunggu Build Selesai (3 menit)

1. Buka: https://github.com/USERNAME/Dev.Sparingklhk/actions
2. Lihat workflow "Build & Publish to Production Branch"
3. Tunggu hingga status berubah jadi ✅ (hijau)

---

### STEP 3: Setup Hosting cPanel (10 menit)

1. **Login cPanel** (URL dari hosting Anda)

2. **Cari "Git Version Control"**, klik

3. **Klik "Create"**, isi:
   ```
   Clone URL: https://github.com/USERNAME/Dev.Sparingklhk.git
   Repository Path: /public_html
   ```
   Ganti `USERNAME` dengan username GitHub Anda!

4. **Klik "Create"**, tunggu selesai

5. **Klik "Manage"** pada repository yang baru dibuat

6. **Tab "Switch Branch"** > Pilih **production** > Klik "Switch"

7. **Tab "Pull or Deploy"** > Klik **"Update from Remote"**

8. **Enable Automatic Deployment**:
   - Centang "Enable"
   - Interval: 10 minutes
   - Klik "Save"

---

### STEP 4: Verifikasi Website Live (2 menit)

1. Buka domain Anda di browser: `https://sparingklhk.co.id`
2. Cek semua halaman berfungsi
3. Cek sitemap: `https://sparingklhk.co.id/sitemap-0.xml`

✅ **SELESAI! Website sudah live!**

---

## 🎁 BONUS: Setup Auto-Update (10 menit)

Agar website otomatis update saat artikel WordPress dipublish:

### 1. Buat GitHub Token
- Buka: https://github.com/settings/tokens/new
- Centang scope: **repo**
- Generate & salin token

### 2. Upload Plugin WordPress
Upload file ini:
```
wordpress-helpers/mu-plugins/github-webhook-trigger.php
```
Ke:
```
/wp-content/mu-plugins/github-webhook-trigger.php
```

### 3. Konfigurasi
- WordPress Admin > Settings > GitHub Rebuild
- Isi Repository dan Token
- Klik Test

✅ **Setiap publish artikel, website otomatis update dalam 10-20 menit!**

---

## 📖 Dokumentasi Lengkap

| File | Untuk Apa |
|------|-----------|
| **DEPLOY-CHECKLIST.md** | ✅ Checklist deployment lengkap |
| **QUICK-START.md** | ⚡ Setup auto-update 5 menit |
| **HOSTING-DEPLOYMENT.md** | 🌐 Panduan detail cPanel |
| **DEPLOYMENT-GUIDE.md** | 📚 Troubleshooting lengkap |

---

## 🆘 Troubleshooting Cepat

### Website tidak muncul
- Cek di File Manager apakah ada file `index.html` di `/public_html`
- Pastikan sudah pull dari branch **production** (bukan main!)

### Build GitHub gagal
- Buka: GitHub > Actions > Klik workflow yang gagal
- Lihat error log
- Biasanya masalah di `package-lock.json` atau dependency

### Auto-pull tidak jalan
- Pastikan "Enable Automatic Deployment" sudah dicentang
- Atau manual pull: Manage > Pull or Deploy > Update from Remote

---

## 📞 Butuh Detail Lebih?

Baca file **DEPLOY-CHECKLIST.md** untuk panduan step-by-step lengkap!

---

**Timeline Total**:
- Push ke GitHub: 5 menit
- Build GitHub: 3 menit  
- Setup cPanel: 10 menit
- Verifikasi: 2 menit
- **TOTAL: ~20 menit** ⚡

Selamat deploy! 🚀
