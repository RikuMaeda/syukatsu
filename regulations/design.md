# 無印良品風 就活企業管理アプリ デザインガイド

## 1. デザインコンセプト

### テーマ
- **無印良品らしいミニマリズム**: 無駄を削ぎ落とした機能美
- **手帳の温かみ**: デジタルでも紙の手帳のような親しみやすさ
- **機能的な美しさ**: 装飾より機能性を重視した実用的なデザイン
- **落ち着いた雰囲気**: 就活という重要な時期にふさわしい品のあるデザイン

### デザインの哲学
> 「これでいい」ではなく「これがいい」と感じられる、シンプルで心地よいユーザー体験

## 2. カラーパレット

### プライマリカラー
```
ベース色系:
- ホワイト: #FFFFFF (純白)
- オフホワイト: #FEFEFE (わずかに温かみのある白)
- ライトグレー: #F8F8F8 (背景用の薄いグレー)
- ミディアムグレー: #F0F0F0 (区切り線用)

テキスト色系:
- ダークグレー: #333333 (メインテキスト)
- ミディアムグレー: #666666 (サブテキスト)
- ライトグレー: #999999 (キャプション)
- ボーダーグレー: #E5E5E5 (境界線)
```

### アクセントカラー
```
自然系アクセント:
- ディープブラウン: #8B4513 (重要度高・緊急)
- オレンジブラウン: #D2691E (重要度中・警告)
- フォレストグリーン: #228B22 (完了・成功)
- スチールブルー: #4682B4 (情報・中性)
- バイオレット: #9370DB (その他・特別)

背景色組み合わせ:
- 重要背景: #FFF8F0 (オレンジ系の薄い背景)
- 成功背景: #F0FFF0 (グリーン系の薄い背景)
- 情報背景: #F0F8FF (ブルー系の薄い背景)
- 特別背景: #F5F0FF (バイオレット系の薄い背景)
```

## 3. タイポグラフィ

### フォントファミリー
```css
font-family: "Hiragino Kaku Gothic ProN", "Hiragino Sans", Meiryo, sans-serif;
```

### フォントサイズとウェイト
```
大見出し: 18px / font-weight: 400 / letter-spacing: 0.5px
中見出し: 16px / font-weight: 400 / letter-spacing: 0.3px
小見出し: 14px / font-weight: 400 / letter-spacing: 0.3px
本文: 13px / font-weight: 400 / letter-spacing: 0.2px
キャプション: 12px / font-weight: 400 / letter-spacing: 0.2px
極小テキスト: 10px / font-weight: 400 / letter-spacing: 0.1px
```

### 行間
```
標準行間: line-height: 1.6
タイトル行間: line-height: 1.4
キャプション行間: line-height: 1.4
```

## 4. レイアウト原則

### グリッドシステム
```
最大幅: 1200px
サイドバー幅: 280px
基本余白: 16px, 24px, 32px
カラム間隔: 16px, 32px
```

### スペーシング
```
セクション間: 32px
パネル内余白: 20px〜32px
要素間余白: 8px, 12px, 16px
ライン間隔: 1px
```

### レスポンシブブレイクポイント
```
デスクトップ: 1200px以上
タブレット: 768px〜1199px
モバイル: 767px以下
```

## 5. コンポーネントデザイン

### ボタン
```css
/* プライマリボタン */
background-color: #333333
color: white
padding: 8px 16px
border-radius: 2px
font-size: 12px
font-weight: 400
border: none
transition: background-color 0.3s ease

/* セカンダリボタン */
background-color: #FEFEFE
color: #666666
border: 1px solid #E5E5E5
```

### バッジ
```css
/* 共通スタイル */
padding: 2px 8px
border-radius: 2px
font-size: 10px
font-weight: 400
border: 1px solid
letter-spacing: 0.1px

/* 志望度バッジ */
S: background: #FFF8F0, border: #8B4513, color: #8B4513
A: background: #FFF8F0, border: #D2691E, color: #D2691E
B: background: #F0FFF0, border: #228B22, color: #228B22
C: background: #F8F8F8, border: #999999, color: #999999
```

### タグ
```css
background-color: #F8F8F8
color: #666666
padding: 2px 6px
border: 1px solid #E5E5E5
border-radius: 2px
font-size: 10px
letter-spacing: 0.1px
```

### テーブル
```css
/* ヘッダー */
background-color: #FAFAFA
color: #666666
font-size: 12px
font-weight: 400
padding: 16px 24px

/* セル */
padding: 16px 24px
font-size: 13px
border-bottom: 1px solid #F5F5F5

/* ホバー効果 */
tr:hover { background-color: #FBFBFB }
```

## 6. カレンダーデザイン

### レイアウト
```css
/* グリッド */
display: grid
grid-template-columns: repeat(7, 1fr)
gap: 1px
background-color: #F0F0F0

/* 日付セル */
background-color: #FFFFFF
padding: 12px 8px
min-height: 60px
cursor: pointer
transition: background-color 0.2s ease
```

### 状態表現
```css
/* 通常状態 */
background-color: #FFFFFF

/* ホバー状態 */
background-color: #F9F9F9

/* 選択状態 */
background-color: #F5F5F5
border-top: 2px solid #D2691E

/* 他月日付 */
background-color: #FDFDFD
color: #BBBBBB
```

### イベントドット
```css
width: 4px
height: 4px
border-radius: 50%
margin: 0 1px

/* 種類別色分け */
面接: #8B4513
ES締切: #D2691E
説明会: #228B22
結果発表: #4682B4
その他: #9370DB
```

## 7. サイドバーデザイン

### パネル構造
```css
/* パネル全体 */
background-color: #FFFFFF
border: 1px solid #E5E5E5
border-radius: 2px

/* パネルヘッダー */
padding: 20px 24px 16px 24px
border-bottom: 1px solid #F0F0F0
font-size: 14px
color: #333333

/* パネルコンテンツ */
padding: 20px 24px
```

### タスクリスト
```css
/* タスクアイテム */
display: flex
align-items: flex-start
gap: 12px
padding: 12px 0
border-bottom: 1px solid #F5F5F5

/* チェックボックス */
width: 14px
height: 14px
border: 1px solid #CCCCCC
border-radius: 2px
background-color: #FEFEFE
```

### 統計カード
```css
/* カード */
text-align: center
padding: 20px 16px
background-color: #FAFAFA
border: 1px solid #F0F0F0
border-radius: 2px

/* 数値 */
font-size: 20px
font-weight: 400
color: #333333

/* ラベル */
font-size: 10px
color: #999999
letter-spacing: 0.2px
```

## 8. インタラクション

### ホバー効果
```css
/* 基本要素 */
transition: all 0.3s ease

/* テーブル行 */
background-color: #FBFBFB (ホバー時)

/* ボタン */
transform: none (控えめ)
background-color変更のみ

/* カレンダー日付 */
background-color: #F9F9F9 (ホバー時)
```

### フォーカス状態
```css
/* 入力フィールド */
border-color: #CCCCCC
box-shadow: none (シンプル)
background-color: #FFFFFF

/* ボタン */
outline: 1px solid #CCCCCC (控えめ)
```

### アニメーション
```css
/* 基本トランジション */
transition: all 0.2s ease-in-out (高速)

/* モーダル表示 */
opacity: 0→1 (フェード)
transform: scale(0.95)→scale(1) (微細)
```

## 9. アクセシビリティ

### カラーコントラスト
```
メインテキスト vs 背景: 最低4.5:1
サブテキスト vs 背景: 最低3:1
ボタンテキスト vs ボタン背景: 最低4.5:1
```

### キーボードナビゲーション
```css
/* フォーカス表示 */
outline: 1px solid #CCCCCC
outline-offset: 1px
```

### セマンティックHTML
```html
適切な見出しレベル (h1, h2, h3)
テーブルのcaption, th要素
フォームのlabel要素
aria-label, aria-labelledby の適切な使用
```

## 10. レスポンシブデザイン

### ブレイクポイント対応
```css
/* タブレット (768px〜1199px) */
.main-content {
  grid-template-columns: 1fr;
}
.sidebar {
  order: -1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

/* モバイル (767px以下) */
.calendar-day {
  min-height: 40px;
  padding: 8px 4px;
}
.company-table th,
.company-table td {
  padding: 12px 16px;
  font-size: 12px;
}
```

### タッチインターフェース
```css
/* タップ領域 */
最小44px×44px

/* スワイプジェスチャー */
カレンダーの月切り替え対応
テーブルの横スクロール対応
```

## 11. パフォーマンス

### ローディング状態
```css
/* スケルトンローディング */
background: linear-gradient(90deg, #F0F0F0 25%, #E0E0E0 50%, #F0F0F0 75%)
animation: loading 1.5s infinite
```

### 最適化指針
```
画像: WebP形式、適切なサイズ
CSS: 必要最小限の記述
フォント: システムフォント優先
アニメーション: transform/opacityのみ使用
```

## 12. 実装ガイドライン

### CSSの記述順序
```css
1. ポジション関連 (position, top, left, etc.)
2. ボックスモデル (display, width, height, margin, padding)
3. ボーダー関連 (border, border-radius)
4. 背景関連 (background, background-color)
5. テキスト関連 (font, color, text-align)
6. その他 (transition, transform, etc.)
```

### ネーミング規則
```css
/* BEM記法ベース */
.component-name
.component-name__element
.component-name--modifier

/* 例 */
.calendar-day
.calendar-day__number
.calendar-day--selected
```

---

## まとめ

この デザインガイドは無印良品の「シンプル・ナチュラル・ユニバーサル」の思想を基に、就活という重要な時期に使うツールとして適切な落ち着きと機能性を両立させています。

**重要なポイント:**
- 装飾より機能性を重視
- 自然な色合いで目に優しい
- 手帳のような親しみやすさ
- 一貫性のある体験設計
- アクセシビリティへの配慮