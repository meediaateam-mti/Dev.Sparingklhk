# ⚡ Quick Start - Auto Update Setup

Panduan singkat untuk setup sistem auto-update artikel dan sitemap dalam 5 menit.

## 🎯 Langkah Cepat

### 1️⃣ Buat GitHub Token (2 menit)

1. Buka: https://github.com/settings/tokens/new
2. Isi:
   - **Note**: `WordPress Auto Rebuild`
   - **Expiration**: `No expiration`
   - **Scopes**: ✅ Centang **`repo`**
3. **Generate token**
4. **Salin token** (format: `ghp_xxxxxxxxxxxx`)

### 2️⃣ Upload Plugin ke WordPress (1 menit)

**Via FTP/SFTP**:
```
Upload file ini:
wordpress-helpers/mu-plugins/github-webhook-trigger.php

Ke lokasi:
/wp-content/mu-plugins/github-webhook-trigger.php
```

Plugin akan otomatis aktif!

### 3️⃣ Konfigurasi Plugin (1 menit)

1. Login WordPress Admin
2. **Settings** > **GitHub Rebuild**
3. Isi:
   - **Repository**: `username/Dev.Sparingklhk` (ganti `username`)
   - **Token**: paste token dari step 1
4. **Save Changes**

### 4️⃣ Test (1 menit)

**Cara 1 - Test Button**:
1. Masih di **Settings** > **GitHub Rebuild**
2. Klik **Test Trigger Rebuild**
3. Tunggu pesan sukses ✅

**Cara 2 - Publish Artikel**:
1. Buat artikel baru
2. Klik **Publish**
3. Lihat notice hijau: "GitHub Rebuild Triggered!"

### 5️⃣ Verifikasi

1. Buka: https://github.com/username/Dev.Sparingklhk/actions
2. Lihat workflow sedang berjalan
3. Tunggu 2-5 menit
4. Cek website live - artikel baru sudah muncul!
5. Cek sitemap: https://sparingklhk.co.id/sitemap-0.xml

---

## ✅ Selesai!

Setiap kali Anda publish atau update artikel di WordPress, sistem akan:

1. ✅ Otomatis rebuild website
2. ✅ Sync artikel terbaru
3. ✅ Update sitemap.xml
4. ✅ Deploy ke hosting

---

## 🔧 Setup Hosting (cPanel)

Agar hosting auto-pull dari GitHub:

1. Login cPanel
2. **Git Version Control**
3. **Create**:
   - **Repository URL**: `https://github.com/username/Dev.Sparingklhk.git`
   - **Branch**: `production`
   - **Repository Path**: `/public_html` atau `/sparingklhk.co.id`
4. **Create**
5. **Manage** > **Pull or Deploy** > **Update from Remote**

**Setup Auto-Pull** (opsional):
- Enable **Pull on Schedule**
- Interval: 5-15 menit

---

## 🆘 Troubleshooting Cepat

| Masalah | Solusi |
|---------|--------|
| Token error | Buat token baru, pastikan scope `repo` dicentang |
| Repository not found | Format: `username/repo-name` tanpa spasi |
| Workflow tidak jalan | Cek `.github/workflows/deploy-rumahweb.yml` ada |
| Website tidak update | Setup cPanel Git auto-pull dari branch `production` |

---

## 📚 Dokumentasi Lengkap

Untuk troubleshooting detail dan konfigurasi lanjutan, baca:
- [DEPLOYMENT-GUIDE.md](./DEPLOYMENT-GUIDE.md)

---

Butuh bantuan? Cek log:
- **WordPress**: `wp-content/debug.log`
- **GitHub**: Repository > Actions > Klik workflow > Lihat log
