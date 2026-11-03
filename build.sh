#!/bin/sh
# src/app.html（Claude の Artifact 用の本文）から、GitHub Pages 用の完全な index.html を作る
set -e
cd "$(dirname "$0")"
python3 - <<'PY'
src = open("src/app.html", encoding="utf-8").read()
cut = src.index('<div class="wrap">')
head_part, body_part = src[:cut], src[cut:]
url = "https://nobmat10.github.io/nanikiru/"
desc = "麻雀牌のビジュアルで解く何切る問題。打牌ごとに向聴数・受け入れ・二手先の受け入れを比較できます。"
icon = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 84'%3E"
        "%3Crect x='.5' y='6' width='59' height='77.5' rx='7' fill='%232f7a5f'/%3E"
        "%3Crect x='.5' y='.5' width='59' height='77' rx='7' fill='%23f8f4e9'/%3E"
        "%3Ctext x='30' y='54' text-anchor='middle' font-size='40' font-weight='800' fill='%23c23b2a' font-family='serif'%3E%E4%B8%AD%3C/text%3E%3C/svg%3E")
out = f"""<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="何切る道場">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary">
<link rel="icon" href="{icon}">
<style>
:root {{ color-scheme: light; padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px); }}
body {{ margin: 0; font: 14px system-ui, sans-serif; }}
img {{ max-width: 100%; }}
[hidden] {{ display: none !important; }}
</style>
{head_part.strip()}
</head>
<body>
{body_part.strip()}
</body>
</html>
"""
open("index.html", "w", encoding="utf-8").write(out)
print("index.html を作成しました")
PY
