#!/bin/sh
# アプリ本体（src/app.html）の出題・判定コードを、そのままサーバー用に書き出す。
# サーバーは同じ日付の乱数で同じ問題を作り直し、送られた打牌を同じ基準で採点する。
cd "$(dirname "$0")"
{
  echo "// 自動生成：../src/app.html の出題・判定部分（sync-core.sh で更新。直接編集しない）"
  sed -n '/\/\/ ---------- 向聴数 ----------/,/\/\/ ---------- 言語 ----------/p' ../src/app.html | sed '$d'
  echo "export { shanten, evaluate, generate, seeded };"
  echo "export const setRNG = f => { RNG = f; };"
} > src/core.js
