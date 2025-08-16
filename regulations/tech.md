# 就活企業管理アプリ 技術スタック提案書

## 1. 技術スタック概要

### アーキテクチャ
```
Frontend (React.ts) ←→ API Gateway ←→ Backend (PHP) ←→ Database (MySQL)
                             ↓
                      External Services
                      (Mail, Storage, etc.)
```

### 開発フロー
```
Local Development → Staging → Production
     ↓              ↓          ↓
   Docker        Docker     Docker
```

## 2. フロントエンド技術スタック

### コア技術
```typescript
// Base Framework
React: ^18.2.0
TypeScript: ^5.0.0
Vite: ^4.4.0 (ビルドツール)

// UI Framework
Tailwind CSS: ^3.3.0
Headless UI: ^1.7.0 (アクセシブルなコンポーネント)
```

### 状態管理・データフェッチ
```typescript
// State Management
Zustand: ^4.4.0 (軽量で直感的)

// Data Fetching
React Query (TanStack Query): ^4.29.0
Axios: ^1.4.0

// Form Management
React Hook Form: ^7.45.0
Zod: ^3.21.0 (バリデーション)
```

### UI/UXライブラリ
```typescript
// Date/Calendar
React Big Calendar: ^1.8.0
date-fns: ^2.30.0

// Icons
Lucide React: ^0.263.0

// Animation
Framer Motion: ^10.12.0

// Rich Text Editor (ES管理用)
@tiptap/react: ^2.0.3
@tiptap/pm: ^2.0.3
```

### 開発・品質管理ツール
```typescript
// Linting & Formatting
ESLint: ^8.44.0
Prettier: ^2.8.8
Husky: ^8.0.3 (Git hooks)

// Testing
Vitest: ^0.33.0
React Testing Library: ^13.4.0
Playwright: ^1.36.0 (E2E テスト)

// Type Safety
TypeScript Strict Mode: enabled
```

## 3. バックエンド技術スタック

### コア技術
```php
// PHP Framework
PHP: ^8.2
Laravel: ^10.0 (最新LTS)

// API
Laravel API Resources
Laravel Sanctum (認証)
```

### データベース・ORM
```php
// Database
MySQL: ^8.0
Redis: ^7.0 (キャッシュ・セッション)

// ORM
Eloquent ORM (Laravel標準)
Laravel Migrations
Laravel Seeders
```

### API・認証
```php
// API Design
RESTful API
Laravel API Resources
Rate Limiting

// Authentication
Laravel Sanctum (SPA認証)
JWT Token (Optional)

// Validation
Laravel Form Requests
Custom Validation Rules
```

### 外部サービス連携
```php
// Mail Service
Laravel Mail + Queue
Mailtrap (開発環境)
SendGrid / AWS SES (本番環境)

// File Storage
Laravel Storage
AWS S3 (本番環境)
Local Storage (開発環境)

// Logging & Monitoring
Laravel Log
Sentry (エラートラッキング)
```

### 開発・品質管理ツール
```php
// Code Quality
PHP-CS-Fixer (コードフォーマット)
PHPStan: ^1.10 (静的解析)
Psalm: ^5.0 (型チェック)

// Testing
PHPUnit: ^10.0
Laravel Dusk (ブラウザテスト)
Pest PHP (モダンなテスト記述)

// Performance
Laravel Octane (高速化)
Laravel Horizon (キュー管理)
```

## 4. インフラ・DevOps

### 開発環境
```yaml
# Docker Compose
services:
  frontend:
    image: node:18-alpine
    ports: ["3000:3000"]
  
  backend:
    image: php:8.2-fpm-alpine
    ports: ["8000:8000"]
  
  database:
    image: mysql:8.0
    ports: ["3306:3306"]
  
  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
  
  mailhog:
    image: mailhog/mailhog
    ports: ["8025:8025"]
```

### 本番環境（推奨）
```yaml
# クラウドプロバイダー
AWS / Vercel + PlanetScale

# Frontend
Vercel (または Netlify)
- 自動デプロイ
- CDN配信
- Branch Preview

# Backend
AWS EC2 / Elastic Beanstalk
- PHP 8.2 + Nginx
- Auto Scaling
- Load Balancer

# Database
PlanetScale (MySQL互換)
- Serverless
- 自動スケーリング
- Branch Database

# Cache
AWS ElastiCache (Redis)

# Storage
AWS S3 + CloudFront
```

### CI/CD
```yaml
# GitHub Actions
name: CI/CD Pipeline

on: [push, pull_request]

jobs:
  frontend-test:
    - Setup Node.js
    - Install dependencies
    - Run tests (Vitest)
    - Build application
    - E2E tests (Playwright)
  
  backend-test:
    - Setup PHP
    - Install dependencies
    - Run tests (PHPUnit)
    - Static analysis (PHPStan)
    - Code style check
  
  deploy:
    if: branch == 'main'
    - Deploy frontend to Vercel
    - Deploy backend to AWS
    - Run database migrations
```

## 5. データベース設計

### 主要テーブル構成
```sql
-- ユーザー管理
users (id, name, email, password, created_at, updated_at)
user_profiles (user_id, university, graduation_year, ...)

-- 企業管理
companies (id, name, industry, website, logo_url, ...)
user_companies (id, user_id, company_id, rank, status, tags, ...)

-- スケジュール管理
events (id, user_id, company_id, type, title, date, ...)
tasks (id, user_id, company_id, title, priority, due_date, ...)

-- ES管理
es_templates (id, user_id, type, title, content, ...)
es_submissions (id, user_id, company_id, template_id, ...)

-- メール機能
newsletters (id, title, content, sent_at, ...)
user_newsletters (user_id, newsletter_id, sent_at, ...)
```

### インデックス設計
```sql
-- パフォーマンス最適化
INDEX idx_user_companies_user_id ON user_companies(user_id)
INDEX idx_events_user_date ON events(user_id, date)
INDEX idx_tasks_user_priority ON tasks(user_id, priority, due_date)
```

## 6. API設計

### RESTful API エンドポイント
```typescript
// 認証
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/user

// 企業管理
GET    /api/companies
POST   /api/companies
GET    /api/companies/{id}
PUT    /api/companies/{id}
DELETE /api/companies/{id}

// スケジュール
GET    /api/events
POST   /api/events
PUT    /api/events/{id}
DELETE /api/events/{id}

// タスク管理
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/{id}
DELETE /api/tasks/{id}

// ES管理
GET    /api/es-templates
POST   /api/es-templates
GET    /api/es-submissions
POST   /api/es-submissions
```

### レスポンス形式
```typescript
// 成功レスポンス
interface ApiResponse<T> {
  success: true
  data: T
  message?: string
}

// エラーレスポンス
interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: any
  }
}

// ページネーション
interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}
```

## 7. セキュリティ対策

### フロントエンド
```typescript
// CSRF対策
axios.defaults.withCredentials = true

// XSS対策
DOMPurify.sanitize(userInput)

// 入力バリデーション
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})
```

### バックエンド
```php
// CORS設定
'cors' => [
    'allowed_origins' => ['https://your-domain.com'],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE'],
    'allowed_headers' => ['Content-Type', 'Authorization'],
]

// Rate Limiting
Route::middleware('throttle:60,1')->group(function () {
    // API routes
});

// SQL Injection対策
// Eloquent ORM使用（自動エスケープ）

// 認証・認可
Route::middleware('auth:sanctum')->group(function () {
    // Protected routes
});
```

## 8. パフォーマンス最適化

### フロントエンド最適化
```typescript
// Code Splitting
const CompanyDetail = lazy(() => import('./CompanyDetail'))

// Bundle Analysis
npm install --save-dev @bundle-analyzer/webpack-plugin

// Image Optimization
import { Image } from 'next/image' // Next.js使用時
// または
import { LazyLoadImage } from 'react-lazy-load-image-component'

// Memoization
const ExpensiveComponent = memo(({ data }) => {
  const processedData = useMemo(() => 
    heavyCalculation(data), [data]
  )
  return <div>{processedData}</div>
})
```

### バックエンド最適化
```php
// Database Query Optimization
$companies = Company::with('events', 'tasks')
    ->where('user_id', $userId)
    ->paginate(20);

// Caching
Cache::remember('user.companies.' . $userId, 3600, function () {
    return Company::where('user_id', $userId)->get();
});

// Queue Jobs
Mail::to($user)->queue(new WelcomeEmail());
```

## 9. 監視・ログ

### アプリケーション監視
```typescript
// Frontend Error Tracking
import * as Sentry from '@sentry/react'

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV,
})
```

```php
// Backend Monitoring
// config/logging.php
'channels' => [
    'stack' => [
        'driver' => 'stack',
        'channels' => ['single', 'sentry'],
    ],
    'sentry' => [
        'driver' => 'sentry',
    ],
]
```

### パフォーマンス監視
```typescript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
getFCP(console.log)
getLCP(console.log)
getTTFB(console.log)
```

## 10. 開発環境セットアップ

### 必要なツール
```bash
# Frontend
Node.js: ^18.16.0
npm: ^9.6.0

# Backend
PHP: ^8.2
Composer: ^2.5.0
MySQL: ^8.0

# Tools
Docker & Docker Compose
Git
```

### セットアップ手順
```bash
# 1. リポジトリクローン
git clone <repository-url>
cd job-hunting-app

# 2. 環境構築
docker-compose up -d

# 3. フロントエンド
cd frontend
npm install
npm run dev

# 4. バックエンド
cd backend
composer install
php artisan migrate
php artisan db:seed
php artisan serve

# 5. 開発開始
# Frontend: http://localhost:3000
# Backend: http://localhost:8000
# MailHog: http://localhost:8025
```

## 11. プロジェクト構成

### ディレクトリ構造
```
job-hunting-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── stores/
│   │   ├── types/
│   │   └── utils/
│   ├── public/
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   ├── Requests/
│   │   └── Resources/
│   ├── database/
│   ├── routes/
│   └── composer.json
├── docker/
├── docs/
└── README.md
```

## 12. 開発スケジュール（推奨）

### フェーズ1開発期間：8-10週間
```
Week 1-2: 環境構築・基盤実装
- Docker環境構築
- Laravel API基盤
- React基本セットアップ
- 認証機能

Week 3-4: コア機能実装
- 企業管理CRUD
- カレンダー機能
- 基本UI実装

Week 5-6: 詳細機能実装
- タスク管理
- ES管理基本機能
- フィルター・検索

Week 7-8: 統合・最適化
- API統合
- UI/UX改善
- パフォーマンス最適化

Week 9-10: テスト・デプロイ
- E2Eテスト
- 本番環境デプロイ
- ドキュメント整備
```

---

## まとめ

この技術スタックは以下の利点があります：

✅ **モダンで実績のある技術の組み合わせ**
✅ **開発効率とメンテナンス性のバランス**
✅ **スケーラビリティを考慮した設計**
✅ **セキュリティとパフォーマンスの最適化**
✅ **チーム開発に適した構成**

フェーズ1の要件を満たしつつ、将来的な機能拡張にも対応できる柔軟な構成となっています。