# Headless WordPress + Astro.js Boilerplate

Proyek ini menggunakan arsitektur headless modern:
- **Backend:** WordPress + WPGraphQL (+ ACF)
- **Frontend:** Astro.js (Zero-JS static site generation / SSR)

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
   - Salin file `wordpress-helpers/mu-plugins/headless-cors.php` ke direktori instalasi WordPress Anda di:
     `wp-content/mu-plugins/headless-cors.php`
3. **Uji Endpoint:**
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

