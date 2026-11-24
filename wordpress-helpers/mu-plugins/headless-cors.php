<?php
/**
 * Plugin Name: Headless WordPress CORS & API Config
 * Description: Mengaktifkan CORS untuk frontend Astro.js dan memastikan endpoint WPGraphQL dapat diakses tanpa hambatan origin.
 * Author: Antigravity
 * Version: 1.0.0
 * 
 * CARA PAKAI:
 * Salin file ini ke folder: wp-content/mu-plugins/headless-cors.php
 * (Jika folder mu-plugins belum ada di dalam wp-content, buat folder tersebut terlebih dahulu)
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('init', function () {
    // Daftarkan origin frontend Astro yang diizinkan
    $allowed_origins = [
        'http://localhost:4321',
        'http://127.0.0.1:4321',
        // Tambahkan domain production frontend Anda nanti di sini:
        // 'https://sparingklhk.menlhk.go.id',
    ];

    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

    // Izinkan semua di mode development/WP_DEBUG atau jika origin terdaftar
    if (in_array($origin, $allowed_origins, true) || (defined('WP_DEBUG') && WP_DEBUG)) {
        header("Access-Control-Allow-Origin: " . ($origin ?: '*'));
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
        header("Access-Control-Allow-Credentials: true");
        header("Access-Control-Allow-Headers: Authorization, Content-Type, X-Requested-With, Origin, Accept");
    }

    // Handle preflight OPTIONS request secara langsung
    if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        status_header(200);
        exit();
    }
});

