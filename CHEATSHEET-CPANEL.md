# 📄 CPANEL DEPLOYMENT CHEATSHEET

**Print atau simpan file ini untuk referensi cepat!**

---

## 🎯 LANGKAH CEPAT CPANEL (Copy-Paste Ready!)

### 1. LOGIN CPANEL
```
URL: sparingklhk.co.id/cpanel
Username: [lihat email hosting]
Password: [lihat email hosting]
```

### 2. GIT VERSION CONTROL
```
Search di cPanel: "git"
Klik: Git™ Version Control
Klik: Create
```

### 3. ISI FORM
```
Clone URL:
https://github.com/meediaateam-mti/Dev.Sparingklhk.git

Repository Path:
/public_html

Klik: Create
Tunggu: 10-30 detik
```

### 4. SWITCH BRANCH
```
Klik: Manage (pada repository)
Dropdown: main → pilih production
Klik: Switch
Tunggu: 5-15 detik
```

### 5. PULL FILES
```
Tab: Pull or Deploy
Klik: Update from Remote
Tunggu: 10-60 detik
```

### 6. AUTO-PULL
```
Scroll bawah
Centang: ☑ Enable automatic deployment
Isi: 10 (minutes)
Klik: Save
```

### 7. VERIFIKASI
```
File Manager → public_html
Harus ada: index.html, artikel/, _astro/

Browser:
https://sparingklhk.co.id
```

---

## ⚠️ PENTING!

| Item | Value | Notes |
|------|-------|-------|
| **GitHub URL** | `https://github.com/meediaateam-mti/Dev.Sparingklhk.git` | Harus ada `.git` |
| **Branch** | `production` | BUKAN main! |
| **Path** | `/public_html` | Atau path domain Anda |
| **Auto-Pull** | `10 minutes` | Recommended |

---

## ✅ CHECKLIST

```
[ ] Login cPanel berhasil
[ ] Git Version Control dibuka
[ ] Repository di-clone (muncul di list)
[ ] Branch switched ke production
[ ] Files di-pull (Update from Remote)
[ ] Auto-pull enabled (10 minutes)
[ ] File Manager: index.html ada
[ ] Browser: website bisa diakses
```

---

## 🆘 ERROR? SOLUSI CEPAT!

| Error | Solusi |
|-------|--------|
| "Git not available" | Contact hosting support |
| "Directory not empty" | Gunakan path: `/public_html/website` |
| Website blank | Pastikan branch **production**, bukan main! |
| 404 Not Found | Cek path deployment benar |
| Auto-pull tidak jalan | Pastikan sudah centang "Enable" |

---

## 📞 SUPPORT

**Dokumentasi Lengkap**:
- Quick: `STEP-BY-STEP-CPANEL.md`
- Detail: `PANDUAN-CPANEL-DETAIL.md`
- Checklist: `DEPLOY-CHECKLIST.md`

**Links**:
- GitHub: https://github.com/meediaateam-mti/Dev.Sparingklhk
- Actions: https://github.com/meediaateam-mti/Dev.Sparingklhk/actions

---

## ⏱️ TIMELINE

| Tahap | Waktu |
|-------|-------|
| Login + Git Menu | 2 min |
| Clone Repository | 2 min |
| Switch Branch | 2 min |
| Pull Files | 1 min |
| Enable Auto-Pull | 2 min |
| Verifikasi | 1 min |
| **TOTAL** | **10 min** ✅ |

---

## 🎉 SETELAH SELESAI

Website Anda:
- ✅ Live di: https://sparingklhk.co.id
- ✅ Auto-update setiap 10 menit
- ✅ Siap produksi!

**Next**: Setup WordPress auto-trigger → `QUICK-START.md`

---

**Print cheatsheet ini untuk referensi saat setup!** 📄
