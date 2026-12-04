<?php
/**
 * Plugin Name: GitHub Webhook Auto Rebuild
 * Description: Trigger GitHub Actions rebuild otomatis saat artikel dipublish
 * Version: 1.0.0
 * Author: Dev Team
 */

if (!defined('ABSPATH')) {
    exit;
}

class GitHub_Webhook_Auto_Rebuild {
    
    private $github_token;
    private $github_repo;
    
    public function __init() {
        // Ambil konfigurasi dari wp-config.php atau environment
        $this->github_token = defined('GITHUB_WEBHOOK_TOKEN') ? GITHUB_WEBHOOK_TOKEN : getenv('GITHUB_WEBHOOK_TOKEN');
        $this->github_repo = defined('GITHUB_REPO') ? GITHUB_REPO : getenv('GITHUB_REPO');
        
        // Default repo jika tidak dikonfigurasi
        if (empty($this->github_repo)) {
            $this->github_repo = 'username/Dev.Sparingklhk'; // Ganti dengan repo Anda
        }
        
        // Hook ke event publish post
        add_action('publish_post', array($this, 'trigger_rebuild'), 10, 2);
        add_action('post_updated', array($this, 'trigger_rebuild_on_update'), 10, 3);
        
        // Tambahkan menu settings
        add_action('admin_menu', array($this, 'add_settings_page'));
        add_action('admin_init', array($this, 'register_settings'));
    }
    
    /**
     * Trigger rebuild saat post dipublish
     */
    public function trigger_rebuild($post_id, $post) {
        // Hanya untuk post type 'post' dan status 'publish'
        if ($post->post_type !== 'post' || $post->post_status !== 'publish') {
            return;
        }
        
        $this->send_github_webhook($post);
    }
    
    /**
     * Trigger rebuild saat post diupdate
     */
    public function trigger_rebuild_on_update($post_id, $post_after, $post_before) {
        // Hanya jika post berubah dari draft/pending ke publish
        // atau post yang sudah publish diupdate
        if ($post_after->post_type !== 'post') {
            return;
        }
        
        if ($post_after->post_status === 'publish' && 
            ($post_before->post_status !== 'publish' || $post_after->post_modified !== $post_before->post_modified)) {
            $this->send_github_webhook($post_after);
        }
    }
    
    /**
     * Kirim request ke GitHub API untuk trigger workflow
     */
    private function send_github_webhook($post) {
        if (empty($this->github_token) || empty($this->github_repo)) {
            error_log('GitHub Webhook: Token atau Repo tidak dikonfigurasi');
            return false;
        }
        
        $url = "https://api.github.com/repos/{$this->github_repo}/dispatches";
        
        $body = json_encode([
            'event_type' => 'wordpress_publish',
            'client_payload' => [
                'post_id' => $post->ID,
                'post_title' => $post->post_title,
                'post_slug' => $post->post_name,
                'post_date' => $post->post_date,
                'triggered_at' => current_time('mysql')
            ]
        ]);
        
        $response = wp_remote_post($url, [
            'headers' => [
                'Authorization' => 'token ' . $this->github_token,
                'Accept' => 'application/vnd.github.v3+json',
                'Content-Type' => 'application/json',
                'User-Agent' => 'WordPress/' . get_bloginfo('version')
            ],
            'body' => $body,
            'timeout' => 15
        ]);
        
        if (is_wp_error($response)) {
            error_log('GitHub Webhook Error: ' . $response->get_error_message());
            return false;
        }
        
        $status_code = wp_remote_retrieve_response_code($response);
        
        if ($status_code === 204) {
            error_log("GitHub Webhook: Berhasil trigger rebuild untuk artikel '{$post->post_title}'");
            
            // Tambahkan admin notice
            add_action('admin_notices', function() use ($post) {
                echo '<div class="notice notice-success is-dismissible">';
                echo '<p><strong>GitHub Rebuild Triggered!</strong> Artikel "' . esc_html($post->post_title) . '" akan segera dipublish ke website.</p>';
                echo '</div>';
            });
            
            return true;
        } else {
            error_log("GitHub Webhook: Gagal trigger rebuild. Status: {$status_code}");
            return false;
        }
    }
    
    /**
     * Tambahkan halaman settings
     */
    public function add_settings_page() {
        add_options_page(
            'GitHub Auto Rebuild Settings',
            'GitHub Rebuild',
            'manage_options',
            'github-webhook-settings',
            array($this, 'render_settings_page')
        );
    }
    
    /**
     * Register settings
     */
    public function register_settings() {
        register_setting('github_webhook_settings', 'github_webhook_token');
        register_setting('github_webhook_settings', 'github_repo_name');
    }
    
    /**
     * Render halaman settings
     */
    public function render_settings_page() {
        ?>
        <div class="wrap">
            <h1>GitHub Auto Rebuild Settings</h1>
            <form method="post" action="options.php">
                <?php settings_fields('github_webhook_settings'); ?>
                <table class="form-table">
                    <tr>
                        <th scope="row">
                            <label for="github_repo_name">GitHub Repository</label>
                        </th>
                        <td>
                            <input type="text" 
                                   id="github_repo_name" 
                                   name="github_repo_name" 
                                   value="<?php echo esc_attr(get_option('github_repo_name', $this->github_repo)); ?>" 
                                   class="regular-text"
                                   placeholder="username/repository-name">
                            <p class="description">Format: username/repository-name (contoh: johndoe/Dev.Sparingklhk)</p>
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">
                            <label for="github_webhook_token">GitHub Personal Access Token</label>
                        </th>
                        <td>
                            <input type="password" 
                                   id="github_webhook_token" 
                                   name="github_webhook_token" 
                                   value="<?php echo esc_attr(get_option('github_webhook_token')); ?>" 
                                   class="regular-text"
                                   placeholder="ghp_xxxxxxxxxxxx">
                            <p class="description">
                                Token harus memiliki permission: <code>repo</code> (Full control of private repositories)<br>
                                Buat token di: <a href="https://github.com/settings/tokens/new" target="_blank">GitHub Settings > Developer settings > Personal access tokens</a>
                            </p>
                        </td>
                    </tr>
                </table>
                <?php submit_button(); ?>
            </form>
            
            <hr>
            
            <h2>Test Webhook</h2>
            <p>Klik tombol di bawah untuk test trigger manual rebuild:</p>
            <button type="button" class="button button-secondary" onclick="testGitHubWebhook()">
                Test Trigger Rebuild
            </button>
            <div id="test-result" style="margin-top: 10px;"></div>
            
            <script>
            function testGitHubWebhook() {
                document.getElementById('test-result').innerHTML = '<p>Mengirim request...</p>';
                
                fetch('<?php echo admin_url('admin-ajax.php'); ?>', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: 'action=test_github_webhook'
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        document.getElementById('test-result').innerHTML = 
                            '<div class="notice notice-success inline"><p>' + data.data.message + '</p></div>';
                    } else {
                        document.getElementById('test-result').innerHTML = 
                            '<div class="notice notice-error inline"><p>' + data.data.message + '</p></div>';
                    }
                })
                .catch(error => {
                    document.getElementById('test-result').innerHTML = 
                        '<div class="notice notice-error inline"><p>Error: ' + error.message + '</p></div>';
                });
            }
            </script>
        </div>
        <?php
    }
}

// Initialize plugin
$github_webhook = new GitHub_Webhook_Auto_Rebuild();
$github_webhook->__init();

// AJAX handler untuk test webhook
add_action('wp_ajax_test_github_webhook', function() {
    $github_webhook = new GitHub_Webhook_Auto_Rebuild();
    $test_post = (object) [
        'ID' => 0,
        'post_title' => 'Test Manual Rebuild',
        'post_name' => 'test-manual',
        'post_date' => current_time('mysql')
    ];
    
    // Panggil send_github_webhook melalui reflection karena private
    $reflection = new ReflectionClass($github_webhook);
    $method = $reflection->getMethod('send_github_webhook');
    $method->setAccessible(true);
    $result = $method->invoke($github_webhook, $test_post);
    
    if ($result) {
        wp_send_json_success([
            'message' => 'Berhasil trigger GitHub rebuild! Cek GitHub Actions untuk melihat progress.'
        ]);
    } else {
        wp_send_json_error([
            'message' => 'Gagal trigger rebuild. Periksa konfigurasi token dan repository.'
        ]);
    }
});
