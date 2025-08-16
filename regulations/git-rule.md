# Git・GitHub運用ルール

## 1. 運用方針

### 基本方針
- **Git Flow**をベースとした運用
- **Pull Request**による必須レビュー
- **自動テスト**による品質担保
- **明確なコミットメッセージ**による変更履歴管理

### チーム構成想定
```
プロジェクトメンバー: 3-5名
- Tech Lead: 1名（レビュー必須）
- Frontend Developer: 1-2名
- Backend Developer: 1-2名
- Designer/UI: 1名（必要に応じて）
```

## 2. ブランチ戦略

### 2.1 ブランチ構成（Git Flow準拠）

```mermaid
gitgraph:
    options:
        showBranches: true
        showCommitLabel: true
    commit id: "Initial"
    branch develop
    checkout develop
    commit id: "Base setup"
    branch feature/auth
    checkout feature/auth
    commit id: "Add login"
    commit id: "Add register"
    checkout develop
    merge feature/auth
    branch feature/company-crud
    checkout feature/company-crud
    commit id: "Add company API"
    commit id: "Add company UI"
    checkout develop
    merge feature/company-crud
    branch release/v1.0.0
    checkout release/v1.0.0
    commit id: "Version bump"
    checkout main
    merge release/v1.0.0
    tag: "v1.0.0"
    checkout develop
    merge release/v1.0.0
```

### 2.2 ブランチ詳細

#### main（本番ブランチ）
```bash
# 用途: 本番環境にデプロイされるコード
# 保護: Direct push禁止、PR必須
# 自動デプロイ: main pushで本番環境自動デプロイ
```

#### develop（開発統合ブランチ）
```bash
# 用途: 開発中の機能統合
# 保護: Direct push禁止、PR必須
# 自動デプロイ: develop pushでステージング環境自動デプロイ
```

#### feature/機能名（機能開発ブランチ）
```bash
# 命名規則:
feature/user-auth           # ユーザー認証
feature/company-management  # 企業管理
feature/calendar-ui         # カレンダーUI
feature/es-templates       # ESテンプレート

# 作成方法:
git checkout develop
git pull origin develop
git checkout -b feature/company-management
```

#### release/バージョン（リリースブランチ）
```bash
# 命名規則:
release/v1.0.0    # フェーズ1リリース
release/v1.1.0    # 機能追加リリース
release/v1.0.1    # バグ修正リリース

# 作成方法:
git checkout develop
git checkout -b release/v1.0.0
```

#### hotfix/修正内容（緊急修正ブランチ）
```bash
# 命名規則:
hotfix/login-error     # ログイン不具合修正
hotfix/security-patch  # セキュリティパッチ

# 作成方法:
git checkout main
git checkout -b hotfix/login-error
```

## 3. コミットメッセージ規則

### 3.1 Conventional Commits準拠

```bash
# 基本フォーマット
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### 3.2 Type定義

```bash
feat:     新機能追加
fix:      バグ修正
docs:     ドキュメント変更
style:    コードフォーマット変更（動作に影響なし）
refactor: リファクタリング
perf:     パフォーマンス改善
test:     テスト追加・修正
chore:    ビルドプロセス・補助ツール変更
ci:       CI/CD関連変更
build:    ビルドシステム変更
revert:   変更の取り消し
```

### 3.3 Scope定義（任意）

```bash
auth:     認証関連
company:  企業管理
calendar: カレンダー
task:     タスク管理
es:       ES管理
ui:       UI/UX
api:      API
db:       データベース
config:   設定
```

### 3.4 コミットメッセージ例

```bash
# 良い例
feat(auth): ユーザー登録機能を追加

- メール・パスワードによる新規登録
- メール認証機能
- バリデーション追加

Closes #123

fix(company): 企業検索でのXSS脆弱性を修正

Security fix for XSS vulnerability in company search

CVE-2024-001

docs: README.mdにセットアップ手順を追加

style(ui): prettier設定に従ってコードフォーマット

test(calendar): カレンダーコンポーネントのユニットテスト追加

# 悪い例
fix: bug fix
update: some changes
wip: work in progress
```

## 4. Pull Request運用

### 4.1 PR作成ルール

#### PRタイトル
```bash
# フォーマット: [Type] 簡潔な説明
[Feature] 企業管理CRUD機能の実装
[Fix] ログイン時のセッション不具合修正
[Docs] API仕様書の更新
[Refactor] 認証処理の共通化
```

#### PRテンプレート
```markdown
## 概要
<!-- 何を変更したかを簡潔に記述 -->

## 変更内容
<!-- 具体的な変更点をリストアップ -->
- [ ] 企業一覧API実装
- [ ] 企業追加・編集UI実装
- [ ] バリデーション追加
- [ ] テスト追加

## 関連Issue
<!-- 関連するIssue番号 -->
Closes #123
Related to #456

## テスト内容
<!-- テスト方法・確認項目 -->
- [ ] ユニットテスト: 全てパス
- [ ] E2Eテスト: 主要フロー確認
- [ ] 手動テスト: UI操作確認

## スクリーンショット
<!-- UI変更がある場合は画像添付 -->

## レビューポイント
<!-- レビュアーに確認してもらいたいポイント -->
- セキュリティ面でのチェック
- パフォーマンスの影響
- コードの可読性

## デプロイ前確認事項
- [ ] マイグレーションファイル確認
- [ ] 環境変数設定確認
- [ ] 依存関係更新確認
```

### 4.2 レビュープロセス

#### レビュー必須条件
```bash
✅ 最低1名のApprove必須
✅ Tech LeadのApprove必須（主要機能の場合）
✅ 自動テスト全てパス
✅ コードカバレッジ80%以上
✅ Lint・フォーマットチェックパス
```

#### レビュー観点
```markdown
1. 機能性
   - 要件を満たしているか
   - エッジケースへの対応
   - エラーハンドリング

2. セキュリティ
   - 入力値検証
   - 認証・認可チェック
   - SQL Injection等の脆弱性

3. パフォーマンス
   - N+1問題の有無
   - 不要なAPIコール
   - メモリリーク

4. 可読性・保守性
   - コードの可読性
   - 適切なコメント
   - 命名規則遵守

5. テスト
   - テストカバレッジ
   - テストの品質
   - 境界値テスト
```

### 4.3 マージルール

```bash
# マージ方法: Squash and merge（推奨）
# 理由: 機能単位での履歴管理、commitログの整理

# マージ後の処理:
1. feature branchの削除
2. 関連Issueのクローズ
3. 次のタスクへの移行
```

## 5. Issue管理

### 5.1 Issueテンプレート

#### 機能追加 (Feature Request)
```markdown
## 機能概要
<!-- 実装したい機能の概要 -->

## 背景・目的
<!-- なぜこの機能が必要なのか -->

## 受け入れ条件
<!-- 完了の定義 -->
- [ ] 条件1
- [ ] 条件2
- [ ] 条件3

## 技術的考慮事項
<!-- 技術的な制約・注意点 -->

## 優先度
- [ ] High
- [ ] Medium
- [ ] Low

## 見積もり工数
<!-- 開発時間の見積もり -->

## 関連資料
<!-- 仕様書、デザイン等のリンク -->
```

#### バグレポート (Bug Report)
```markdown
## バグ概要
<!-- バグの簡潔な説明 -->

## 再現手順
1. ステップ1
2. ステップ2
3. ステップ3

## 期待する動作
<!-- 本来の正しい動作 -->

## 実際の動作
<!-- 実際に起こっている問題 -->

## 環境情報
- OS: 
- Browser: 
- Version: 

## スクリーンショット
<!-- 画像やログがあれば添付 -->

## 緊急度
- [ ] Critical（サービス停止）
- [ ] High（主要機能影響）
- [ ] Medium（一部機能影響）
- [ ] Low（軽微な問題）
```

### 5.2 ラベル体系

#### タイプ別
```bash
feat          # 新機能
bug           # バグ
docs          # ドキュメント
refactor      # リファクタリング
test          # テスト
chore         # その他作業
```

#### 優先度別
```bash
priority/high     # 高優先度
priority/medium   # 中優先度
priority/low      # 低優先度
```

#### コンポーネント別
```bash
component/frontend    # フロントエンド
component/backend     # バックエンド
component/database    # データベース
component/infra       # インフラ
```

#### ステータス別
```bash
status/in-progress    # 作業中
status/review         # レビュー待ち
status/blocked        # ブロック中
status/duplicate      # 重複
status/wontfix        # 修正しない
```

## 6. GitHub Actions設定

### 6.1 CI/CDワークフロー

#### Frontend CI
```yaml
# .github/workflows/frontend-ci.yml
name: Frontend CI

on:
  pull_request:
    paths:
      - 'frontend/**'
  push:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      
      - name: Install dependencies
        run: cd frontend && npm ci
      
      - name: Lint check
        run: cd frontend && npm run lint
      
      - name: Type check
        run: cd frontend && npm run type-check
      
      - name: Unit tests
        run: cd frontend && npm run test:coverage
      
      - name: Build
        run: cd frontend && npm run build
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          file: frontend/coverage/lcov.info
```

#### Backend CI
```yaml
# .github/workflows/backend-ci.yml
name: Backend CI

on:
  pull_request:
    paths:
      - 'backend/**'
  push:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: password
          MYSQL_DATABASE: test_db
        options: >-
          --health-cmd="mysqladmin ping"
          --health-interval=10s
          --health-timeout=5s
          --health-retries=3

    steps:
      - uses: actions/checkout@v4
      - uses: shivammathur/setup-php@v2
        with:
          php-version: '8.2'
          extensions: mbstring, pdo, pdo_mysql
      
      - name: Install dependencies
        run: cd backend && composer install
      
      - name: Code style check
        run: cd backend && ./vendor/bin/php-cs-fixer fix --dry-run
      
      - name: Static analysis
        run: cd backend && ./vendor/bin/phpstan analyse
      
      - name: Run tests
        run: cd backend && ./vendor/bin/phpunit --coverage-clover=coverage.xml
        env:
          DB_CONNECTION: mysql
          DB_HOST: 127.0.0.1
          DB_PORT: 3306
          DB_DATABASE: test_db
          DB_USERNAME: root
          DB_PASSWORD: password
```

#### E2E テスト
```yaml
# .github/workflows/e2e.yml
name: E2E Tests

on:
  pull_request:
    branches: [main, develop]

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup environment
        run: docker-compose -f docker-compose.test.yml up -d
      
      - name: Wait for services
        run: sleep 30
      
      - name: Run E2E tests
        run: cd frontend && npx playwright test
      
      - name: Upload test results
        uses: actions/upload-artifact@v3
        if: failure()
        with:
          name: playwright-report
          path: frontend/playwright-report/
```

### 6.2 自動デプロイ

#### Staging デプロイ
```yaml
# .github/workflows/deploy-staging.yml
name: Deploy to Staging

on:
  push:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Vercel (Frontend)
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./frontend
      
      - name: Deploy to AWS (Backend)
        # AWS deployment steps
```

## 7. セキュリティルール

### 7.1 Secret管理
```bash
# GitHub Secrets使用
DATABASE_URL: ${{ secrets.DATABASE_URL }}
API_KEY: ${{ secrets.API_KEY }}
JWT_SECRET: ${{ secrets.JWT_SECRET }}

# .env.example ファイル提供
# 実際の.envファイルは.gitignore
```

### 7.2 セキュリティチェック
```yaml
# 依存関係の脆弱性チェック
- name: Security audit
  run: |
    cd frontend && npm audit --audit-level moderate
    cd backend && composer audit
```

### 7.3 コード品質ゲート
```bash
# 必須チェック項目
✅ Lint エラー 0件
✅ Type エラー 0件  
✅ テストカバレッジ 80%以上
✅ セキュリティ脆弱性 0件
✅ コードレビュー 完了
```

## 8. 運用フロー例

### 8.1 新機能開発フロー
```bash
# 1. Issue作成
# GitHub上で機能要求Issueを作成

# 2. ブランチ作成
git checkout develop
git pull origin develop
git checkout -b feature/company-crud

# 3. 開発・コミット
git add .
git commit -m "feat(company): 企業CRUD API実装"

# 4. プッシュ・PR作成
git push origin feature/company-crud
# GitHub上でPR作成

# 5. レビュー・修正
# レビューコメントに対応

# 6. マージ
# Squash and merge

# 7. ブランチ削除
git branch -d feature/company-crud
git push origin --delete feature/company-crud
```

### 8.2 リリースフロー
```bash
# 1. リリースブランチ作成
git checkout develop
git checkout -b release/v1.0.0

# 2. バージョン更新
# package.json, composer.json等のバージョン更新

# 3. リリースノート作成
# CHANGELOG.mdの更新

# 4. mainにマージ
# PR作成・レビュー・マージ

# 5. タグ作成
git tag v1.0.0
git push origin v1.0.0

# 6. developにマージバック
# release/v1.0.0 → develop PR作成・マージ
```

## 9. トラブルシューティング

### 9.1 よくある問題と対処法

#### コンフリクト解決
```bash
# develop の最新を取得
git checkout develop
git pull origin develop

# feature ブランチで rebase
git checkout feature/your-feature
git rebase develop

# コンフリクト解決後
git add .
git rebase --continue
git push origin feature/your-feature --force-with-lease
```

#### 間違ったコミットの修正
```bash
# 直前のコミットメッセージ修正
git commit --amend -m "正しいメッセージ"

# 複数コミットの修正（interactive rebase）
git rebase -i HEAD~3

# 特定コミットの取り消し
git revert <commit-hash>
```

### 9.2 緊急時対応

#### 本番障害時
```bash
# 1. hotfix ブランチ作成
git checkout main
git checkout -b hotfix/critical-bug

# 2. 修正・テスト
# 最小限の修正を実施

# 3. 緊急マージ
# レビューを経て main にマージ

# 4. develop にもマージバック
# hotfix → develop PR作成
```

---

## まとめ

この運用ルールにより以下が実現できます：

✅ **品質の担保**: 自動テスト・レビュー必須
✅ **効率的な開発**: 明確なフロー・ツール活用  
✅ **安全なリリース**: 段階的デプロイ・ロールバック対応
✅ **チーム協調**: 統一されたルール・コミュニケーション
✅ **継続的改善**: メトリクス収集・振り返り