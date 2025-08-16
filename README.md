# 就活企業管理アプリ

無印良品風のシンプルで機能的な就活企業管理アプリケーション

## 📋 機能概要（フェーズ1）

### 基本情報管理
- 企業名、業界
- 採用マイページのURL、ID・パスワード管理
- 志望度ランキング（S/A/B/Cランクなど）
- 企業タグ機能（第一志望群、練習企業、滑り止めなど）

### 選考進捗管理
- 選考ステータス（エントリー済み→書類選考→一次面接→最終面接→内定など）
- 各選考フェーズの日程と結果記録
- 次のアクション項目とTODOリスト

### 統合カレンダー機能
- 説明会、面接、エントリー締切の一元管理
- 企業別、選考フェーズ別の色分け表示
- リマインダー機能（1週間前、3日前、当日など複数設定可能）

### タスク管理
- エントリーシート作成
- 優先度設定（高・中・低）
- 締切日の自動ソート

### ES管理
- 企業別エントリーシート下書き
- 志望動機、自己PRのテンプレート管理
- 提出済みESの履歴保存
- 文字数カウント機能
- 使いまわし可能な汎用回答集

### メール機能
- ユーザーへのメールマガジンを送信

## 🏗️ 技術スタック

### フロントエンド
- **React** 18.2.0 + **TypeScript** 5.0.0
- **Vite** 4.4.0（ビルドツール）
- **Tailwind CSS** 3.3.0（スタイリング）
- **Zustand**（状態管理）
- **React Query**（データフェッチ）
- **React Hook Form** + **Zod**（フォーム・バリデーション）

### バックエンド
- **PHP** 8.2 + **Laravel** 10.0
- **MySQL** 8.0
- **Redis** 7.0（キャッシュ・セッション）
- **Laravel Sanctum**（認証）

### インフラ・開発環境
- **Docker** + **Docker Compose**
- **GitHub Actions**（CI/CD）
- **AWS** / **Vercel**（本番環境）

## 🚀 セットアップ手順

### 前提条件
- Docker & Docker Compose
- Git
- Node.js 18.16.0+
- PHP 8.2+
- Composer 2.5.0+

### 環境構築

1. **リポジトリクローン**
```bash
git clone <repository-url>
cd syukatsu
```

2. **Docker環境起動**
```bash
docker-compose up -d
```

3. **バックエンドセットアップ**
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
```

4. **フロントエンドセットアップ**
```bash
cd frontend
npm install
npm run dev
```

### アクセスURL
- **フロントエンド**: http://localhost:3000
- **バックエンド**: http://localhost:8000
- **MailHog**: http://localhost:8025
- **phpMyAdmin**: http://localhost:8080

## 📁 プロジェクト構造

```
syukatsu/
├── frontend/                 # React + TypeScript
│   ├── src/
│   │   ├── components/      # 再利用可能なコンポーネント
│   │   ├── pages/          # ページコンポーネント
│   │   ├── hooks/          # カスタムフック
│   │   ├── stores/         # Zustand状態管理
│   │   ├── types/          # TypeScript型定義
│   │   └── utils/          # ユーティリティ関数
│   ├── public/
│   └── package.json
├── backend/                  # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   ├── Models/
│   │   ├── Requests/
│   │   └── Resources/
│   ├── database/
│   │   ├── migrations/     # データベースマイグレーション
│   │   └── seeders/        # シードデータ
│   ├── routes/
│   └── composer.json
├── docker/                   # Docker設定
├── docs/                     # ドキュメント
├── regulations/              # 開発ルール・仕様
│   ├── phase1.md            # フェーズ1機能要件
│   ├── tech.md              # 技術仕様
│   ├── database.md          # データベース設計
│   ├── design.md            # デザインガイド
│   └── git-rule.md          # Git運用ルール
└── docker-compose.yml
```

## 📋 開発ルール

### Git運用
- **Git Flow**準拠
- **Pull Request**必須
- **Conventional Commits**準拠のコミットメッセージ
- 詳細は [regulations/git-rule.md](regulations/git-rule.md) を参照

### コード品質
- **ESLint** + **Prettier**（フロントエンド）
- **PHP-CS-Fixer** + **PHPStan**（バックエンド）
- **テストカバレッジ 80%以上**

### デザイン
- **無印良品風**のミニマルデザイン
- 詳細は [regulations/design.md](regulations/design.md) を参照

## 🗄️ データベース設計

詳細は [regulations/database.md](regulations/database.md) を参照

### 主要テーブル
- `users` - ユーザー管理
- `companies` - 企業マスタ
- `user_companies` - ユーザー企業関連
- `events` - イベント・スケジュール
- `tasks` - タスク管理
- `es_templates` - ESテンプレート
- `es_submissions` - ES提出管理

## 🔄 開発フロー

1. **Issue作成** - GitHub Issues
2. **ブランチ作成** - `feature/機能名`
3. **開発・テスト**
4. **Pull Request作成**
5. **コードレビュー**
6. **マージ** - Squash and merge

## 📈 開発スケジュール

### フェーズ1（8-10週間）
- **Week 1-2**: 環境構築・基盤実装
- **Week 3-4**: コア機能実装
- **Week 5-6**: 詳細機能実装
- **Week 7-8**: 統合・最適化
- **Week 9-10**: テスト・デプロイ

## 🧪 テスト

### フロントエンド
```bash
cd frontend
npm run test              # ユニットテスト
npm run test:coverage     # カバレッジ付きテスト
npm run test:e2e          # E2Eテスト
```

### バックエンド
```bash
cd backend
./vendor/bin/phpunit                    # ユニットテスト
./vendor/bin/phpunit --coverage-html    # カバレッジ
./vendor/bin/phpstan analyse            # 静的解析
```

## 📚 ドキュメント

- [フェーズ1機能要件](regulations/phase1.md)
- [技術仕様書](regulations/tech.md)
- [データベース設計](regulations/database.md)
- [デザインガイド](regulations/design.md)
- [Git運用ルール](regulations/git-rule.md)

## 📞 サポート

問題や質問がある場合は、GitHubのIssuesを使用してください。

---

**就活を効率的に管理し、成功に導くシンプルで美しいアプリケーション**