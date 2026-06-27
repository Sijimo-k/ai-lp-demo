# AI Workflow Studio — 企業向けLPデモ

架空のAI業務改善サービス「**AI Workflow Studio**」のランディングページ（LP）デモです。
Web制作能力および提案力を示すためのポートフォリオ作品です。

> ⚠️ 本ページはポートフォリオ用のデモサイトです。記載のサービス・数値・お問い合わせフォームはすべてデモであり、実在しません。

## 🎯 制作意図

発注者に「課題提起 → 解決策 → 導入効果 → CTA」という、**成果につながるLPの型**を理解して構成できることを示す。
デザインだけでなく、訴求の流れ（コピーライティング）まで含めて提案できる点をアピールする。

## 📄 ページ構成

| セクション | 役割 |
| --- | --- |
| ファーストビュー | キャッチコピー「定型業務をAIで自動化」＋ CTA、Before/Afterの可視化 |
| 課題提起（Problems） | 手入力・転記ミス・属人化という現場のペインを言語化 |
| 解決策（Solutions） | 導入〜運用を3ステップで提示 |
| 導入効果（Effects） | 作業時間90%削減・ミス削減・コスト圧縮を数値で訴求 |
| お問い合わせ（Contact） | 入力バリデーション付きフォーム（デモ動作） |

## 🛠 技術スタック

- **Next.js 15**（App Router）
- **TypeScript**
- **Tailwind CSS v4**
- 静的エクスポート（`output: 'export'`）— Vercel / GitHub Pages どちらでも公開可能

## 🤖 Claude Code 活用工程

| 工程 | 内容 |
| --- | --- |
| 要件整理 | LPの目的・ターゲット・訴求構成の整理 |
| コピー作成 | 各セクションの見出し・本文コピーの草案作成 |
| 実装 | Next.js + Tailwind によるコンポーネント実装 |
| 検証 | `next build` による型チェック・静的エクスポート確認 |
| ドキュメント | README 作成 |

## 🚀 ローカルでの実行

```bash
npm install
npm run dev      # http://localhost:3000 で開発サーバー起動
```

### 静的サイトのビルド

```bash
npm run build    # out/ に静的ファイルを出力
```

## 📁 ディレクトリ構成

```
ai-lp-demo/
├── app/
│   ├── layout.tsx      # 共通レイアウト・メタデータ
│   ├── page.tsx        # トップページ（各セクションを構成）
│   └── globals.css     # Tailwind 読み込み・ベーススタイル
├── components/
│   ├── Header.tsx      # 追従ヘッダー・ナビ
│   ├── Hero.tsx        # ファーストビュー
│   ├── Problems.tsx    # 課題提起
│   ├── Solutions.tsx   # 解決策
│   ├── Effects.tsx     # 導入効果
│   ├── Contact.tsx     # お問い合わせフォーム（クライアントコンポーネント）
│   └── Footer.tsx      # フッター
└── next.config.mjs     # 静的エクスポート設定
```
