# 就活企業管理アプリ データベース設計書

## 1. データベース概要

### 設計方針
- **正規化**: 第3正規形まで適用し、データの整合性を保つ
- **パフォーマンス**: 適切なインデックス設計
- **拡張性**: フェーズ2以降の機能追加を考慮した柔軟な設計
- **セキュリティ**: 個人情報の適切な管理

### 使用技術
```
Database: MySQL 8.0
Character Set: utf8mb4
Collation: utf8mb4_unicode_ci
Engine: InnoDB
```

## 2. ER図

```mermaid
erDiagram
    users ||--o{ user_companies : "管理"
    users ||--o{ events : "作成"
    users ||--o{ tasks : "作成"
    users ||--o{ es_templates : "作成"
    users ||--o{ es_submissions : "提出"
    users ||--o{ newsletters : "受信"
    
    companies ||--o{ user_companies : "対象"
    companies ||--o{ events : "関連"
    companies ||--o{ tasks : "関連"
    companies ||--o{ es_submissions : "提出先"
    
    user_companies ||--o{ events : "基づく"
    user_companies ||--o{ tasks : "基づく"
    
    es_templates ||--o{ es_submissions : "使用"
    
    users {
        id bigint PK
        name varchar
        email varchar
        password varchar
        email_verified_at timestamp
        remember_token varchar
        created_at timestamp
        updated_at timestamp
    }
    
    companies {
        id bigint PK
        name varchar
        industry varchar
        website varchar
        description text
        logo_url varchar
        employee_count varchar
        location varchar
        created_at timestamp
        updated_at timestamp
    }
    
    user_companies {
        id bigint PK
        user_id bigint FK
        company_id bigint FK
        rank enum
        status enum
        tags json
        mypage_url varchar
        mypage_id varchar
        mypage_password varchar
        notes text
        applied_at timestamp
        created_at timestamp
        updated_at timestamp
    }
    
    events {
        id bigint PK
        user_id bigint FK
        company_id bigint FK
        user_company_id bigint FK
        type enum
        title varchar
        description text
        start_datetime timestamp
        end_datetime timestamp
        location varchar
        is_online boolean
        meeting_url varchar
        reminder_settings json
        status enum
        result enum
        notes text
        created_at timestamp
        updated_at timestamp
    }
    
    tasks {
        id bigint PK
        user_id bigint FK
        company_id bigint FK
        user_company_id bigint FK
        title varchar
        description text
        priority enum
        status enum
        due_date timestamp
        completed_at timestamp
        created_at timestamp
        updated_at timestamp
    }
    
    es_templates {
        id bigint PK
        user_id bigint FK
        type enum
        title varchar
        content text
        character_count int
        is_default boolean
        created_at timestamp
        updated_at timestamp
    }
    
    es_submissions {
        id bigint PK
        user_id bigint FK
        company_id bigint FK
        user_company_id bigint FK
        template_id bigint FK
        title varchar
        content text
        character_count int
        status enum
        submitted_at timestamp
        deadline timestamp
        created_at timestamp
        updated_at timestamp
    }
    
    newsletters {
        id bigint PK
        title varchar
        content text
        type enum
        target_users json
        scheduled_at timestamp
        sent_at timestamp
        created_at timestamp
        updated_at timestamp
    }
    
    user_newsletters {
        id bigint PK
        user_id bigint FK
        newsletter_id bigint FK
        sent_at timestamp
        opened_at timestamp
        clicked_at timestamp
        created_at timestamp
        updated_at timestamp
    }
```

## 3. テーブル詳細定義

### 3.1 users（ユーザー）
```sql
CREATE TABLE users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL COMMENT 'ユーザー名',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT 'メールアドレス',
    email_verified_at TIMESTAMP NULL COMMENT 'メール認証日時',
    password VARCHAR(255) NOT NULL COMMENT 'パスワード（ハッシュ化）',
    remember_token VARCHAR(100) NULL COMMENT 'Remember Token',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='ユーザー情報';
```

### 3.2 companies（企業マスタ）
```sql
CREATE TABLE companies (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL COMMENT '企業名',
    industry VARCHAR(100) NULL COMMENT '業界',
    website VARCHAR(255) NULL COMMENT '企業Webサイト',
    description TEXT NULL COMMENT '企業説明',
    logo_url VARCHAR(255) NULL COMMENT 'ロゴ画像URL',
    employee_count VARCHAR(50) NULL COMMENT '従業員数',
    location VARCHAR(255) NULL COMMENT '本社所在地',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_name (name),
    INDEX idx_industry (industry),
    FULLTEXT idx_fulltext_search (name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='企業マスタ';
```

### 3.3 user_companies（ユーザー企業管理）
```sql
CREATE TABLE user_companies (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザーID',
    company_id BIGINT UNSIGNED NOT NULL COMMENT '企業ID',
    rank ENUM('S', 'A', 'B', 'C') NOT NULL DEFAULT 'C' COMMENT '志望度ランク',
    status ENUM(
        'interested',      -- 興味あり
        'entry_planned',   -- エントリー予定
        'entry_completed', -- エントリー済み
        'document_review', -- 書類選考中
        'interview_1st',   -- 一次面接
        'interview_2nd',   -- 二次面接
        'interview_final', -- 最終面接
        'offer_received',  -- 内定
        'offer_accepted',  -- 内定承諾
        'rejected',        -- 不合格
        'withdrawn'        -- 辞退
    ) NOT NULL DEFAULT 'interested' COMMENT '選考状況',
    tags JSON NULL COMMENT 'タグ（第一志望, 練習企業, 滑り止めなど）',
    mypage_url VARCHAR(255) NULL COMMENT '採用マイページURL',
    mypage_id VARCHAR(255) NULL COMMENT 'マイページID',
    mypage_password VARCHAR(255) NULL COMMENT 'マイページパスワード（暗号化）',
    notes TEXT NULL COMMENT 'メモ',
    applied_at TIMESTAMP NULL COMMENT 'エントリー日時',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_user_company (user_id, company_id),
    INDEX idx_user_id (user_id),
    INDEX idx_company_id (company_id),
    INDEX idx_rank (rank),
    INDEX idx_status (status),
    INDEX idx_applied_at (applied_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='ユーザー企業管理';
```

### 3.4 events（イベント・スケジュール）
```sql
CREATE TABLE events (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザーID',
    company_id BIGINT UNSIGNED NULL COMMENT '企業ID',
    user_company_id BIGINT UNSIGNED NULL COMMENT 'ユーザー企業管理ID',
    type ENUM(
        'company_info',    -- 企業説明会
        'internship',      -- インターンシップ
        'interview',       -- 面接
        'group_discussion',-- グループディスカッション
        'aptitude_test',   -- 適性検査
        'es_deadline',     -- ES締切
        'result_announcement', -- 結果発表
        'other'            -- その他
    ) NOT NULL COMMENT 'イベント種別',
    title VARCHAR(255) NOT NULL COMMENT 'タイトル',
    description TEXT NULL COMMENT '詳細説明',
    start_datetime TIMESTAMP NOT NULL COMMENT '開始日時',
    end_datetime TIMESTAMP NULL COMMENT '終了日時',
    location VARCHAR(255) NULL COMMENT '場所',
    is_online BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'オンライン開催フラグ',
    meeting_url VARCHAR(255) NULL COMMENT 'オンライン会議URL',
    reminder_settings JSON NULL COMMENT 'リマインダー設定',
    status ENUM('scheduled', 'completed', 'cancelled') NOT NULL DEFAULT 'scheduled' COMMENT 'ステータス',
    result ENUM('passed', 'failed', 'pending', 'not_applicable') NULL COMMENT '結果',
    notes TEXT NULL COMMENT 'メモ・振り返り',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_user_id (user_id),
    INDEX idx_company_id (company_id),
    INDEX idx_user_company_id (user_company_id),
    INDEX idx_type (type),
    INDEX idx_start_datetime (start_datetime),
    INDEX idx_status (status),
    INDEX idx_user_date (user_id, start_datetime),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL,
    FOREIGN KEY (user_company_id) REFERENCES user_companies(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='イベント・スケジュール';
```

### 3.5 tasks（タスク管理）
```sql
CREATE TABLE tasks (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザーID',
    company_id BIGINT UNSIGNED NULL COMMENT '企業ID',
    user_company_id BIGINT UNSIGNED NULL COMMENT 'ユーザー企業管理ID',
    title VARCHAR(255) NOT NULL COMMENT 'タスク名',
    description TEXT NULL COMMENT '詳細説明',
    priority ENUM('high', 'medium', 'low') NOT NULL DEFAULT 'medium' COMMENT '優先度',
    status ENUM('pending', 'in_progress', 'completed', 'cancelled') NOT NULL DEFAULT 'pending' COMMENT 'ステータス',
    due_date TIMESTAMP NULL COMMENT '期限',
    completed_at TIMESTAMP NULL COMMENT '完了日時',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_user_id (user_id),
    INDEX idx_company_id (company_id),
    INDEX idx_user_company_id (user_company_id),
    INDEX idx_priority (priority),
    INDEX idx_status (status),
    INDEX idx_due_date (due_date),
    INDEX idx_user_priority_due (user_id, priority, due_date),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL,
    FOREIGN KEY (user_company_id) REFERENCES user_companies(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='タスク管理';
```

### 3.6 es_templates（ESテンプレート）
```sql
CREATE TABLE es_templates (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザーID',
    type ENUM(
        'motivation',     -- 志望動機
        'self_pr',        -- 自己PR
        'student_life',   -- 学生時代頑張ったこと（ガクチカ）
        'career_plan',    -- キャリアプラン
        'strength',       -- 強み・長所
        'weakness',       -- 弱み・短所
        'reason_choice',  -- 選択理由
        'other'           -- その他
    ) NOT NULL COMMENT 'テンプレート種別',
    title VARCHAR(255) NOT NULL COMMENT 'タイトル',
    content TEXT NOT NULL COMMENT '内容',
    character_count INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '文字数',
    is_default BOOLEAN NOT NULL DEFAULT FALSE COMMENT 'デフォルトテンプレートフラグ',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_user_type (user_id, type),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='ESテンプレート';
```

### 3.7 es_submissions（ES提出管理）
```sql
CREATE TABLE es_submissions (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザーID',
    company_id BIGINT UNSIGNED NOT NULL COMMENT '企業ID',
    user_company_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザー企業管理ID',
    template_id BIGINT UNSIGNED NULL COMMENT '使用テンプレートID',
    title VARCHAR(255) NOT NULL COMMENT 'ES項目名',
    content TEXT NOT NULL COMMENT 'ES内容',
    character_count INT UNSIGNED NOT NULL DEFAULT 0 COMMENT '文字数',
    status ENUM('draft', 'submitted', 'passed', 'failed') NOT NULL DEFAULT 'draft' COMMENT 'ステータス',
    submitted_at TIMESTAMP NULL COMMENT '提出日時',
    deadline TIMESTAMP NULL COMMENT '締切日時',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_user_id (user_id),
    INDEX idx_company_id (company_id),
    INDEX idx_user_company_id (user_company_id),
    INDEX idx_template_id (template_id),
    INDEX idx_status (status),
    INDEX idx_deadline (deadline),
    INDEX idx_user_deadline (user_id, deadline),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    FOREIGN KEY (user_company_id) REFERENCES user_companies(id) ON DELETE CASCADE,
    FOREIGN KEY (template_id) REFERENCES es_templates(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='ES提出管理';
```

### 3.8 newsletters（メールマガジン）
```sql
CREATE TABLE newsletters (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL COMMENT 'タイトル',
    content TEXT NOT NULL COMMENT '内容',
    type ENUM('general', 'reminder', 'tips', 'announcement') NOT NULL DEFAULT 'general' COMMENT '種別',
    target_users JSON NULL COMMENT '配信対象ユーザー条件',
    scheduled_at TIMESTAMP NULL COMMENT '配信予定日時',
    sent_at TIMESTAMP NULL COMMENT '配信日時',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_type (type),
    INDEX idx_scheduled_at (scheduled_at),
    INDEX idx_sent_at (sent_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='メールマガジン';
```

### 3.9 user_newsletters（ユーザー配信履歴）
```sql
CREATE TABLE user_newsletters (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL COMMENT 'ユーザーID',
    newsletter_id BIGINT UNSIGNED NOT NULL COMMENT 'メールマガジンID',
    sent_at TIMESTAMP NOT NULL COMMENT '送信日時',
    opened_at TIMESTAMP NULL COMMENT '開封日時',
    clicked_at TIMESTAMP NULL COMMENT 'クリック日時',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_user_newsletter (user_id, newsletter_id),
    INDEX idx_user_id (user_id),
    INDEX idx_newsletter_id (newsletter_id),
    INDEX idx_sent_at (sent_at),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (newsletter_id) REFERENCES newsletters(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
  COMMENT='ユーザー配信履歴';
```

## 4. インデックス戦略

### 4.1 パフォーマンス重視のインデックス
```sql
-- ユーザー別企業一覧取得の高速化
CREATE INDEX idx_user_companies_user_status ON user_companies(user_id, status);

-- カレンダー表示の高速化
CREATE INDEX idx_events_user_date_range ON events(user_id, start_datetime, end_datetime);

-- 今日のタスク取得の高速化
CREATE INDEX idx_tasks_user_due_status ON tasks(user_id, due_date, status);

-- ES締切管理の高速化
CREATE INDEX idx_es_deadline_status ON es_submissions(deadline, status);

-- 企業検索の高速化（全文検索）
ALTER TABLE companies ADD FULLTEXT(name, description);
```

### 4.2 複合インデックス設計原則
```sql
-- WHERE句で使用頻度の高い順に列を配置
-- 例：user_id（必須）→ date（範囲検索）→ status（等価検索）
CREATE INDEX idx_events_user_date_status ON events(user_id, start_datetime, status);
```

## 5. データサンプル

<!-- ### 5.1 業界マスタデータ
```sql
-- 主要業界のサンプルデータ
INSERT INTO companies (name, industry, website, description, employee_count, location) VALUES
('株式会社ABC商事', '商社', 'https://abc-trading.co.jp', '総合商社として...', '1000-4999名', '東京都千代田区'),
('XYZテクノロジー', 'IT・ソフトウェア', 'https://xyz-tech.com', 'AI・IoT分野の...', '500-999名', '東京都渋谷区'),
('メガバンク東日本', '金融・銀行', 'https://mega-bank.co.jp', '地域密着型の...', '5000名以上', '東京都丸の内'),
('グローバル製造', 'メーカー・製造', 'https://global-mfg.co.jp', '自動車部品の...', '3000-4999名', '愛知県名古屋市');
``` -->

### 5.2 ユーザーデータサンプル
```sql
-- テストユーザー
INSERT INTO users (name, email, password, email_verified_at) VALUES
('田中太郎', 'tanaka@example.com', '$2y$10$...', NOW()),
('山田花子', 'yamada@example.com', '$2y$10$...', NOW());
```

## 6. データ移行・初期設定

### 6.1 マイグレーション順序
```bash
1. users
2. companies
3. user_companies
4. events
5. tasks
6. es_templates
7. es_submissions
8. newsletters
9. user_newsletters
```

### 6.2 シーダーデータ
```sql
-- 業界マスタ
INSERT INTO companies (name, industry) VALUES
('sample_companies.sql'),

-- ESテンプレート例
INSERT INTO es_templates (user_id, type, title, content) VALUES
(1, 'motivation', '志望動機テンプレート', '貴社を志望する理由は...'),
(1, 'self_pr', '自己PRテンプレート', '私の強みは...');
```

## 7. セキュリティ対策

### 7.1 暗号化対象データ
```sql
-- 暗号化が必要なフィールド
user_companies.mypage_password -- 採用マイページパスワード
users.password                 -- ユーザーパスワード
```

### 7.2 アクセス制御
```sql
-- ユーザー別データアクセス制御
-- 全テーブルでuser_idによる行レベルセキュリティ
SELECT * FROM user_companies WHERE user_id = :current_user_id;
SELECT * FROM events WHERE user_id = :current_user_id;
```

### 7.3 バックアップ戦略
```sql
-- 日次バックアップ
mysqldump --single-transaction --routines --triggers job_hunting_app > backup_$(date +%Y%m%d).sql

-- 定期的なデータ整合性チェック
CHECK TABLE users, companies, user_companies, events, tasks;
```

## 8. パフォーマンス最適化

### 8.1 クエリ最適化例
```sql
-- 効率的なカレンダーデータ取得
SELECT 
    e.id, e.title, e.start_datetime, e.type,
    c.name as company_name,
    uc.rank, uc.status
FROM events e
LEFT JOIN companies c ON e.company_id = c.id
LEFT JOIN user_companies uc ON e.user_company_id = uc.id
WHERE e.user_id = :user_id
  AND e.start_datetime BETWEEN :start_date AND :end_date
ORDER BY e.start_datetime;
```

### 8.2 パーティショニング（将来的な拡張）
```sql
-- イベントテーブルの月別パーティショニング
ALTER TABLE events PARTITION BY RANGE (YEAR(start_datetime) * 100 + MONTH(start_datetime)) (
    PARTITION p202501 VALUES LESS THAN (202502),
    PARTITION p202502 VALUES LESS THAN (202503),
    -- ...
);
```
---

## まとめ

この DB設計は以下の特徴があります：

✅ **正規化されたスキーマ設計**で データ整合性を保証
✅ **適切なインデックス戦略**で 高速なデータアクセス
✅ **JSON型の活用**で 柔軟なデータ構造
✅ **セキュリティ対策**を考慮した 個人情報の適切な管理
✅ **将来の拡張性**を考慮した テーブル設計

フェーズ1の全機能をサポートしつつ、フェーズ2以降の機能追加にも対応できる設計となっています。