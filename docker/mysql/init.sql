-- 初期データベース設定
CREATE DATABASE IF NOT EXISTS syukatsu_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS syukatsu_app_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ユーザー権限設定
GRANT ALL PRIVILEGES ON syukatsu_app.* TO 'laravel'@'%';
GRANT ALL PRIVILEGES ON syukatsu_app_test.* TO 'laravel'@'%';

-- 設定の反映
FLUSH PRIVILEGES;