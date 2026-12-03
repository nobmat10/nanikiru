# HAI LAB 全国ランキング（Cloudflare Workers + D1）

タイムアタックの記録を集めるサーバー。問題は日付から決まるので、サーバーは同じ問題を作り直して打牌を採点する（正解数は送られてきた値を使わない）。各端末その日1回目の記録だけ保存する。

- `./sync-core.sh` … アプリ本体から出題・判定のコードを `src/core.js` に書き出す（src/app.html の出題を変えたら必ず実行してデプロイし直す）
- 手元で動かす: `npm run db:local` → `npm run dev`（http://localhost:8790、localhost:8771 のアプリが自動でこちらを使う）
- 本番: `npx wrangler login` → `npx wrangler d1 create hailab` → 出てきた database_id を wrangler.toml に入れる → `npm run db:remote` → `npm run deploy` → 出てきた URL を src/app.html の `API` に入れる
