# 何切る道場

麻雀の何切る問題を解くブラウザアプリです。打牌ごとに向聴数・受け入れ枚数・二手先の受け入れを比較できます。

公開URL: https://nobmat10.github.io/nanikiru/

## 構成

- `src/app.html` … アプリ本体（編集するのはこのファイル）
- `build.sh` … `src/app.html` から公開用の `index.html` を作る
- `index.html` … GitHub Pages で配信されるファイル（`build.sh` で生成）

## 更新手順

```sh
./build.sh
git add -A && git commit -m "更新内容" && git push
```
