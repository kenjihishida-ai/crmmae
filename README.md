# Corporate Targeting Hub (MVP)

社内向けの企業ターゲティング / グループ会社調査 / メールアポリスト作成ツールです。

## 技術スタック
- Next.js (App Router) / TypeScript
- PostgreSQL / Prisma
- Tailwind CSS
- TanStack Table

## 主要機能
- 企業一覧（左フィルタ + 右テーブル）
- 企業詳細（企業情報 / 連絡先 / 関係会社 / 営業管理 / 更新履歴）
- リスト作成 + CSVエクスポート
- 設定 / 更新履歴ページ
- 取り込み拡張のための `ingestion/` + `jobs/` 雛形

## npm 403 対策（公開レジストリ前提）
このリポジトリには `.npmrc` を同梱し、`registry=https://registry.npmjs.org/` を固定しています。

企業ネットワークで `npm install` が失敗する場合は、以下を確認してください。
- VPN / プロキシの影響で `registry.npmjs.org` へ到達できること
- `npm config get registry` が `https://registry.npmjs.org/` であること
- 必要に応じて `npm config delete proxy` / `npm config delete https-proxy` を実行

---

## セットアップ（macOS / Linux）
```bash
cp .env.example .env
docker compose up -d
npm install
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

## セットアップ（Windows 11 + PowerShell）
前提: Docker Desktop と Node.js 20 LTS をインストール済み

```powershell
Copy-Item .env.example .env
docker compose up -d
npm install
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

起動後: `http://localhost:3000/companies`

## ディレクトリ構成
```text
app/                 # 画面とAPI
components/          # UIコンポーネント
lib/                 # DB・検索・CSV
prisma/              # schemaとseed
ingestion/           # 取り込みインターフェース
jobs/                # 更新ジョブ
scripts/             # 手動実行スクリプト
docs/                # 運用/設計メモ
```

## CSV出力
`/api/export` で営業対象企業をCSV出力します（除外フラグ企業は対象外）。

## 今後の拡張ポイント
- `IngestionAdapter` 実装を追加し、CSV/API/適法なサイト収集を差し替え可能にする
- `jobs/` を queue worker / cron から実行
- `ingestion_jobs` と `update_logs` を使って再実行・差分更新を管理
- 検索高速化のために PostgreSQL インデックス追加と全文検索導入

---

## ローカル確認手順（要約）
1. **何をインストール**
   - Node.js 20 LTS
   - Docker Desktop（または Docker Engine + Compose）
2. **何を起動**
   - `docker compose up -d`
   - `npm install`
   - `npx prisma migrate dev --name init`
   - `npm run prisma:seed`
   - `npm run dev`
3. **どこを見る**
   - `http://localhost:3000/companies`（企業一覧）
   - `http://localhost:3000/lists`（CSV出力導線）
   - `http://localhost:3000/settings`（更新履歴）
