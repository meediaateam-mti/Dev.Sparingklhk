# ⚡ CPANEL SETUP - Super Simple Step-by-Step

Panduan tercepat untuk deploy ke cPanel dalam 10 menit.

---

## 🎯 STEP 1: Login cPanel (1 menit)

```
┌─────────────────────────────────────┐
│   BUKA BROWSER                      │
│                                     │
│   URL: sparingklhk.co.id/cpanel    │
│        atau                         │
│        cpanel.rumahweb.com         │
│                                     │
│   Username: [username Anda]        │
│   Password: [password Anda]        │
│                                     │
│   [ Log in ]                       │
└─────────────────────────────────────┘
```

**Info login** ada di email welcome hosting.

---

## 🔧 STEP 2: Buka Git Version Control (1 menit)

```
┌─────────────────────────────────────────┐
│  cPANEL HOME                            │
│  ┌────────────────────────────────┐    │
│  │ [🔍 Search]  ketik: git        │    │
│  └────────────────────────────────┘    │
│                                         │
│  Results:                               │
│  ┌────────────────┐                    │
│  │ 🔴 Git™        │  ← KLIK INI!       │
│  │ Version Control│                     │
│  └────────────────┘                    │
└─────────────────────────────────────────┘
```

Atau scroll cari di kategori **Files**.

---

## 📦 STEP 3: Create Repository (2 menit)

```
┌───────────────────────────────────────────────────┐
│  Git™ Version Control                             │
│                                                   │
│  [ Create ]  ← KLIK INI!                         │
│                                                   │
└───────────────────────────────────────────────────┘

FORM ISI:
┌───────────────────────────────────────────────────┐
│  Clone URL *                                      │
│  ┌─────────────────────────────────────────────┐ │
│  │ https://github.com/meediaateam-mti/        │ │
│  │ Dev.Sparingklhk.git                        │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  Repository Path *                                │
│  ┌─────────────────────────────────────────────┐ │
│  │ /public_html                               │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  Repository Name (auto)                           │
│  ┌─────────────────────────────────────────────┐ │
│  │ Dev.Sparingklhk                            │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  [ Create ]  ← KLIK!                             │
└───────────────────────────────────────────────────┘
```

**Tunggu 10-30 detik** sampai muncul pesan sukses.

---

## 🔄 STEP 4: Switch ke Branch Production (2 menit)

```
┌───────────────────────────────────────────────────┐
│  Git™ Version Control                             │
│                                                   │
│  Repositories:                                    │
│  ┌─────────────────────────────────────────────┐ │
│  │ 📁 Dev.Sparingklhk              [Manage]   │ │ ← KLIK MANAGE!
│  │    Path: /public_html                      │ │
│  │    Branch: main                            │ │
│  └─────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────┘

HALAMAN MANAGE:
┌───────────────────────────────────────────────────┐
│  Manage Repository: Dev.Sparingklhk               │
│  ─────────────────────────────────────────────    │
│  [Basic Info] [Pull or Deploy] [Branches]        │
│                                                   │
│  Current Branch: main                             │
│  ┌────────────┐                                  │
│  │ main    ▼ │  ← KLIK dropdown!                │
│  └────────────┘                                  │
│     → main                                        │
│     → production  ← PILIH INI!                   │
│                                                   │
│  [ Switch ]  ← KLIK!                             │
└───────────────────────────────────────────────────┘
```

**Tunggu 5-15 detik** sampai berhasil switch.

---

## 📥 STEP 5: Pull Files (1 menit)

```
┌───────────────────────────────────────────────────┐
│  Manage Repository: Dev.Sparingklhk               │
│  ─────────────────────────────────────────────    │
│  [Basic Info] [Pull or Deploy] [Branches]        │
│            ▲                                      │
│            └─ KLIK TAB INI!                      │
│                                                   │
│  Update from Remote:                              │
│  ┌─────────────────────────────────┐            │
│  │  [ Update from Remote ]         │ ← KLIK!    │
│  └─────────────────────────────────┘            │
│                                                   │
│  ⏳ Pulling files from GitHub...                 │
│                                                   │
│  ✅ Successfully pulled from origin/production    │
│     Updated files:                                │
│     - index.html                                  │
│     - artikel/index.html                          │
│     - ... (banyak file)                          │
└───────────────────────────────────────────────────┘
```

**Tunggu 10-60 detik** sampai semua file ter-download.

---

## ⚙️ STEP 6: Enable Auto-Pull (2 menit)

```
┌───────────────────────────────────────────────────┐
│  Masih di tab [Pull or Deploy]                   │
│                                                   │
│  Scroll ke bawah ↓                                │
│                                                   │
│  Enable Automatic Deployment:                     │
│  ┌────────────────────────────────────────────┐  │
│  │ ☐ Enable automatic deployment from        │  │
│  │   origin/production                        │  │ ← CENTANG!
│  └────────────────────────────────────────────┘  │
│                                                   │
│  Setelah centang, akan muncul:                   │
│  ┌────────────────────────────────────────────┐  │
│  │ Pull Interval (minutes):                   │  │
│  │ ┌──────┐                                   │  │
│  │ │  10  │  ← ISI 10                         │  │
│  │ └──────┘                                   │  │
│  │                                            │  │
│  │ [ Save ]  ← KLIK!                         │  │
│  └────────────────────────────────────────────┘  │
│                                                   │
│  ✅ Automatic deployment enabled!                 │
└───────────────────────────────────────────────────┘
```

---

## 🔍 STEP 7: Verifikasi File (1 menit)

```
┌───────────────────────────────────────────────────┐
│  cPANEL HOME                                      │
│  Search: file manager                             │
│                                                   │
│  [ 📁 File Manager ]  ← KLIK!                    │
└───────────────────────────────────────────────────┘

FILE MANAGER:
┌───────────────────────────────────────────────────┐
│  📁 home                                          │
│    └─ 📁 username                                │
│         ├─ 📁 public_html  ← KLIK!              │
│         │    ├─ 📄 index.html          ✅       │
│         │    ├─ 📄 produk.html         ✅       │
│         │    ├─ 📄 tentang-kami.html   ✅       │
│         │    ├─ 📄 sitemap-0.xml       ✅       │
│         │    ├─ 📄 robots.txt          ✅       │
│         │    ├─ 📁 _astro/             ✅       │
│         │    ├─ 📁 artikel/            ✅       │
│         │    └─ 📁 posts/              ✅       │
└───────────────────────────────────────────────────┘
```

Jika semua file ✅ ada, **BERHASIL!**

---

## 🌐 STEP 8: Test Website! (1 menit)

```
┌───────────────────────────────────────────────────┐
│  BUKA BROWSER BARU                                │
│                                                   │
│  URL: https://sparingklhk.co.id                  │
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │                                             │ │
│  │  ✅ Homepage muncul                         │ │
│  │  ✅ Styling bagus                           │ │
│  │  ✅ Menu berfungsi                          │ │
│  │  ✅ Images muncul                           │ │
│  │                                             │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  Test halaman lain:                               │
│  - https://sparingklhk.co.id/artikel/     ✅     │
│  - https://sparingklhk.co.id/produk/      ✅     │
│  - https://sparingklhk.co.id/tentang-kami/✅     │
│                                                   │
│  Test sitemap:                                    │
│  - https://sparingklhk.co.id/sitemap-0.xml ✅    │
└───────────────────────────────────────────────────┘
```

**Jika semua ✅ → SELESAI! Website LIVE!** 🎉

---

## ✅ CHECKLIST CEPAT

Copy checklist ini dan centang saat Anda kerjakan:

```
[ ] 1. Login cPanel
[ ] 2. Buka Git Version Control
[ ] 3. Klik Create
[ ] 4. Isi Clone URL: https://github.com/meediaateam-mti/Dev.Sparingklhk.git
[ ] 5. Isi Repository Path: /public_html
[ ] 6. Klik Create dan tunggu selesai
[ ] 7. Klik Manage pada repository
[ ] 8. Switch branch dari main ke production
[ ] 9. Klik tab "Pull or Deploy"
[ ] 10. Klik "Update from Remote"
[ ] 11. Tunggu pull selesai
[ ] 12. Centang "Enable automatic deployment"
[ ] 13. Isi interval: 10 minutes
[ ] 14. Klik Save
[ ] 15. Buka File Manager
[ ] 16. Cek folder public_html ada file index.html
[ ] 17. Buka browser: https://sparingklhk.co.id
[ ] 18. Website muncul dan berfungsi!
```

---

## 🆘 ERROR? CEK INI!

### ❌ "Git not available"
→ Contact support hosting, minta enable Git

### ❌ "Directory not empty"
→ Gunakan path lain: `/public_html/website`

### ❌ Website blank/no CSS
→ Pastikan Anda di branch **production**, bukan main!

### ❌ 404 Not Found
→ Pastikan path deployment benar: `/public_html`

### ❌ Auto-pull tidak jalan
→ Pastikan sudah centang "Enable automatic deployment"

---

## 📊 VISUALISASI ALUR

```
┌──────────────────────────────────────────────────────┐
│                  ALUR LENGKAP                        │
└──────────────────────────────────────────────────────┘

1. LOGIN CPANEL
   │
   ↓
2. GIT VERSION CONTROL
   │
   ↓
3. CREATE REPOSITORY
   │   • Clone URL: GitHub repo
   │   • Path: /public_html
   │
   ↓
4. MANAGE → SWITCH BRANCH
   │   • Dari: main
   │   • Ke: production ⭐
   │
   ↓
5. PULL OR DEPLOY
   │   • Update from Remote
   │   • File download ke hosting
   │
   ↓
6. ENABLE AUTO-PULL
   │   • Centang enable
   │   • Set 10 minutes
   │
   ↓
7. VERIFIKASI
   │   • File Manager: cek file
   │   • Browser: test website
   │
   ↓
8. ✅ WEBSITE LIVE!

```

---

## 🎯 TIMELINE

| Step | Waktu | Total |
|------|-------|-------|
| Login cPanel | 1 min | 1 min |
| Buka Git Version Control | 1 min | 2 min |
| Create Repository | 2 min | 4 min |
| Switch Branch | 2 min | 6 min |
| Pull Files | 1 min | 7 min |
| Enable Auto-Pull | 2 min | 9 min |
| Verifikasi | 1 min | **10 min** ✅ |

**Total: 10 menit dari mulai sampai live!** ⚡

---

## 🎉 SELESAI!

Website Anda sekarang:
- ✅ Live di internet
- ✅ Auto-update setiap 10 menit dari GitHub
- ✅ Siap produksi

**Next**: Setup WordPress auto-trigger? Baca **QUICK-START.md**

---

**Panduan Detail**: Jika butuh penjelasan lebih lengkap, baca **PANDUAN-CPANEL-DETAIL.md**
