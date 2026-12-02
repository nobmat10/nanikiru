# 海外の何切る・牌効率トレーナー 競合調査（伊能）

- 確認日: 2026-12-01（特記ない限り全項目この日に確認）
- 目的: 「何切る道場」（https://nobmat10.github.io/nanikiru/ 、英語名 Nanikiru Dojo）が海外で勝てる所を探す
- 確かさの記号: **確定**＝一次情報（公式ページ・ストア・GitHub）で確認／**有力**＝二次情報が複数、または第三者の推計サイト／**未確認**＝取れなかった、または1つの二次情報だけ
- 判断（やる・やらない）は含めない（快慶の担当）

## 0. 問いの立て直し

依頼をそのまま「全部の一覧」にすると広すぎるので、判断に効く問いを3つにした。

1. 海外（英・中・韓）で、何切る道場と同じ「無料・ブラウザ・ランダム生成・牌効率の判定」の競合は誰で、どこまでの機能を持っているか（特に二手先・復習・多言語）
2. 海外のリーチ麻雀プレイヤーはどのくらいいて、増えているか。どこで情報を集めているか
3. 既存の競合が手を付けていない所（空き所）はどこか

---

## 1. 競合一覧（重要な順）

### 1-A. 何切る道場と同じ種類（無料のWeb牌効率トレーナー）

| # | 名前 | 提供者 | 形態 | 料金・収益 | 問題の作り方 | 判定基準 | 特徴的な機能 | 人気の目安 | 言語 | 確かさ・出典 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Mahjong Efficiency Trainer（Riichi-Trainer） | Euophrys（個人、OSS） | Web（itch.io HTML5）＋GitHub | 無料（寄付・課金の記載なし） | ランダム。色の数・三麻・赤ドラ・他家の捨て牌シミュレーション等を設定可。手牌の入力も可 | 受け入れ枚数（ukeire）のみ。**「二手先は見ない（no look-ahead）」と明記** | 牌譜解析（天鳳）、ベタオリ練習、オーラス練習、七対子・国士の考慮 | itch.io 評価38件・平均4.9。GitHub 160 star／43 fork。2019年2月公開。itch.io の最新開発ログ 2025-11-10。GitHub 最終push 2023-01-04（ecosyste.ms 調べ） | 英・仏・韓・ポーランド・露・中（繁・簡） | 確定：https://euophrys.itch.io/mahjong-efficiency-trainer 、https://github.com/Euophrys/Riichi-Trainer ／最終pushは有力：https://awesome.ecosyste.ms/projects/github.com%2FEuophrys%2FRiichi-Trainer |
| 2 | NPMahjong（Efficiency trainer／Daily 何切る／Hand analyzer ほか15種） | Nicolas Pro（日本プロ麻雀協会所属、大阪在住のアルゼンチン出身プロ、天鳳7段） | Web | ツールは無料・登録不要。収益は Patreon（$1/$5/$149）、1対1コーチング・牌譜レビュー $89、翻訳、メール登録で「何切る20問PDF」 | ランダム（136枚の山から14枚。指定向聴・孤立牌なし・同向聴の候補3つ以上などの条件で選別）。日替わり何切る1日1問 | 受け入れ枚数のみ。同点は全部正解。打点・ドラ・安全度は見ない。二手先の記載なし | スコア・連続正解・最高記録（ブラウザ保存）。手牌解析は見えている牌を引いて計算・共有リンク | Discord 5,124人。ブログ117本、2026-11-30・12-01にも更新（活発） | 英（日本語版は nikorasu.pro）。レビューは英・日・西 | 確定：https://npmahjong.com/ 、https://npmahjong.com/tools/efficiency-trainer 、https://npmahjong.com/blog/riichi-mahjong-tools |
| 3 | RiichiMahjong.com Trainer | RiichiMahjong.com（フッターに Xland Studio） | Web（対局サイトの一部） | 無料・登録不要。サイト全体は見た目アイテムのショップ（ガチャなし・課金で強くならないと明記） | ゲームエンジンが生成・採点。**日替わり10問（世界共通、スコア共有）** | 受け入れ枚数順。守備は現物→スジ→壁…の順で評価 | 牌効率・待ち当て・点数計算・守備の4ドリル、連続記録、リーダーボード | 数値なし | 「In your language」とあるが一覧なし | 確定：https://riichimahjong.com/trainer 、https://riichimahjong.com/ |
| 4 | LearnRiichi Efficiency Trainer | Zach（米アラバマ州の Magic City Mahjong 主宰、本人いわく「まだ学習中」） | Web | 無料。Amazon アフィリエイト | 配牌して打牌を問う（ランダムか固定かの記載なし） | 向聴数＋受け入れ枚数。見えている牌で補正。役・ドラ・リーチ状況は見ない | 全打牌候補の向聴・受け入れを答えの後に表示。点数・役トレーナーもあり | 数値なし。ブログは2026年8〜10月に更新 | 英 | 確定：https://learnriichi.com/efficiency-trainer/ 、https://learnriichi.com/ |
| 5 | Malinguo WWYD Trainer | Malinguo（NanMing。多ルールのゲームAIエンジンを開発） | Web | 不明 | 不明 | 「数学的に最適な打牌」に対してAIで即時採点（検索結果の要約のみ） | リーチ麻雀＋他12ルール | 不明 | 不明 | **未確認**：本体 https://malinguo.com/en/wwyd/ は接続拒否で読めず。検索結果の要約と https://dev.to/malinguo のみ |
| 6 | ツモロン（mahjong-media） Shanten Calculator／Tile Efficiency Calculator | ツモロン（日本、運営者名なし） | Web | 無料と記載 | 手入力（問題出題ではなく計算機） | 向聴・待ち・受け入れ。14枚なら打牌ごとの向聴 | URLで手牌共有、待ち当てクイズ、記事194本 | 数値なし | 英・日 | 確定：https://mahjong-media.pages.dev/en/tools/shanten/ |

### 1-B. スマホアプリ（何切る・牌効率）

| # | 名前 | 提供者 | 料金 | 問題の作り方 | 判定基準 | 特徴 | 人気の目安 | 言語 | 確かさ・出典 |
|---|---|---|---|---|---|---|---|---|---|
| 7 | 麻雀何切る牌効率 | Naoki Nakamichi（日本） | 無料＋プレミアム（月¥300／年¥1,800／買い切り¥5,000。米国 $1.99/$9.99/$29.99） | **固定の問題集 8,000問以上**＋ユーザー投稿問題 | 有効牌の数と期待値。最善から3%以内も正解 | 3D何切る（ドラ・巡目・他家の河あり、リーチ判断）、公式解説、**間違い・お気に入りの復習**、向聴別・日別正答率、他ユーザーの回答割合（有料） | 日本ストア 4.8（332件）、**米国ストア 5.0（2件）**。2025-07-08公開、v2.13.0（確認日の前日更新）。DL 25k+（mwm.ai 推計） | UIは英・日・韓・繁中。**解説・投稿は日本語のみ** | 確定：https://apps.apple.com/jp/app/id6748280970 、https://apps.apple.com/us/app/id6748280970 ／DL数は有力：https://mwm.ai/apps/ma-que-he-qie-rupai-xiao-lu/6748280970 |
| 8 | Mahjong Solo Issou | Hiroshi Oda（日本） | 無料＋Premium $3.99（学習コンテンツ・履歴・分析・広告除去） | ランダムな配牌と山で一人打ち（練習モード）。特定形・14枚指定の学習モード | 向聴・受け入れを追跡し、**和了率と期待点にもとづく推奨打牌**と比較 | 局後に最善手と分岐点を振り返り、リプレイ、聴牌率・平均聴牌巡目・思考時間の分析、制限時間 | 評価1件。初版 v0.2.1 2025-12-25、確認時 v0.4.7 | 英・日・簡中 | 確定：https://apps.apple.com/us/app/mahjong-solo-issou/id6755676628 |
| 9 | 日麻点数计算器 | Haikou Starlight Technology（中国） | 不明 | 無限に引いて切る「牌效练习」 | 不明 | 点数計算、待ち練習、役・点数練習 | 評価8件・4.9、1k+（推計）。2023-11-17公開 | 2言語 | 有力：https://mwm.ai/ko/apps/ri-ma-dian-shu-ji-suan-qi/6471891444 、https://apps.apple.com/hk/app/%E6%97%A5%E9%BA%BB%E7%82%B9%E6%95%B0%E8%AE%A1%E7%AE%97%E5%99%A8/id6471891444 （ストア本体は未読） |
| 10 | 麻雀 何切るマスター | TAKESHI KAKU（日本） | 不明 | 初級→上級で難易度が上がる問題 | 不明 | 1問10〜30秒、オフライン、片手操作 | 評価41件・4.2、1k+（推計）、2025-04-18公開、v1.0.3 | 1言語（日本語と見られる） | 有力：https://mwm.ai/apps/app/6744729484 |

※ 英語ネイティブ向けの iOS 何切る専用アプリは見つからなかった。近いものは Tsumo（待ち当て中心、何切るなし。https://apps.apple.com/ca/app/tsumo/id6758530679 ）、Mahjong Skill Builder（点数・待ち中心、6言語、https://apps.apple.com/app/id6759558674 ）、Hairi（牌効率をうたうが詳細不明、評価1件、https://apps.apple.com/us/app/-/id1627992983 ）。いずれも確定。Android の専用アプリは Google Play で確認できず（未確認）。

### 1-C. AIによる牌譜検討（何切る練習ではないが、上級者の学習先として競合）

| 名前 | 提供者 | 料金 | 中身 | 人気・状況 | 言語 | 確かさ・出典 |
|---|---|---|---|---|---|---|
| Mortal（mjai.ekyu.moe） | Equim-chan（OSS） | サイトに料金の記載なし（無料と見られる） | 天鳳・雀魂（日服・国服）・Riichi City の牌譜を AI で検討。10秒以内 | GitHub 1.6k star／236 fork。最新履歴 Mortal 4.1（2024-08-31） | 英・簡中・日・韓（露リンクあり） | 確定：https://mjai.ekyu.moe/ 、https://github.com/Equim-chan/Mortal |
| NAGA | ドワンゴ | ニコニコの月額 ¥550〜¥2,200 に付くポイント制（牌譜解析 30NP〜） | 天鳳十段到達のAIが1打ずつ評価 | 利用者数の記載なし | 日本語ページのみ確認 | 確定：https://naga.dmv.nico/naga_report/top/ |
| mahjong-helper | EndlessCheng（中国、OSS） | 無料 | 雀魂・天鳳の対局中に何切る・守備を表示する補助ツール（練習用ではない） | GitHub 2.4k star／294 fork | 中国語 | 確定：https://github.com/EndlessCheng/mahjong-helper |

### 1-D. 教材・コミュニティ（何切る練習の入口）

| 名前 | 形 | 中身 | 確かさ・出典 |
|---|---|---|---|
| Riichi Book I（Daina Chiba） | 無料PDF | 英語圏で最も推される入門戦略書。牌効率は基礎のみ | 有力：https://mjg-repo.neocities.org/books/rb1 、https://semiriichi.github.io/resources |
| The Riichi Mahjong Times | Substack 隔週ニュースレター | 毎号パズル（待ち当てなど） | 有力：https://riichimahjong.substack.com |
| World Riichi | 国際団体 | WRC 主催、オンライン団体リーグ（WROTL 2026）、プロ認定、2026年米国ツアー | 確定：https://www.worldriichi.org |
| 中国語圏 | bilibili | 日本の何切る本（『何切問答200問』等）の有志訳を連載。Web の何切る出題サイトは見つからず | 有力：https://www.bilibili.com/read/cv13789531 、https://www.bilibili.com/opus/249605696606522584 |
| 韓国 | Discord「마작교실」 | 「国内最大の韓国麻雀Discord」を自称、1,311人。雀魂の親善戦と攻略・問題 | 確定：https://discord.com/servers/310317047932256257 。dcinside 마작 갤러리も活発（有力：https://gall.dcinside.com/majak/1439304 ） |

---

## 2. 市場の目安

| 指標 | 値 | 確かさ・出典 |
|---|---|---|
| 雀魂の地域別比率 | 日本51%・中国45%・**英語圏は3%強**（MajSoul Stats 調べ、2025-04-28記事） | 有力：https://cogconnected.com/2025/04/mahjong-soul-how-an-anime-mahjong-game-climbed-into-steams-top-charts/ |
| 雀魂 Steam 同時接続ピーク | 英語版 889人（記事時点）／SteamDB では 1,187人（2025-04-23）。中国の国際版は2024年に3.9万人超 | 有力：同上、https://steamdb.info/app/2739990/charts |
| 雀魂 英語版 Android | インストール約88万（AppGoblin 推計、2019年11月公開） | 有力：https://appgoblin.info/apps/com.YoStarEN.MahjongSoul |
| Riichi City Android | インストール85.4万、評価2.1万件、月+1.1万（AppGoblin、2026-11-28取得） | 有力：https://appgoblin.info/apps/com.riichicity.happywoods |
| 世界リーチ選手権（WRC）参加者・国数 | 2014パリ 120人/23か国 → 2017ラスベガス 224/25 → 2022ウィーン 152/34 → **2025東京 256/38**。次回2028ニューヨーク | 有力（Wikipedia）：https://en.wikipedia.org/wiki/World_Riichi_Championship |
| 米国の伸び | 2024年の予選13大会に400人超。WRC2025の米国枠16（2022年の3倍超） | 確定：https://narma.squarespace.com/news/2024/11/8/wrc-2025-allotment |
| Discord 規模 | 雀魂公式 54,752人、NPMahjong 5,124人、Atlanta Riichi Club 1,000人、韓国「마작교실」1,311人（いずれも取得時点の表示） | 確定（表示値）：https://discord.com/servers/mahjongsoulque-hun-548440972997033996 ほか |
| Reddit r/Mahjong・r/riichi 購読者数と推移 | **取れず**（reddit.com はツールから取得不可、subredditstats も数値が出ず） | 未確認 |

読み取り（推測）: 英語圏のリーチ人口は、アプリでは数十万DL規模、大会層は数百人規模で増加中。ただし雀魂の利用者の大半は日中で、英語圏は小さい。**数で大きいのは中国語圏**。

### 海外プレイヤーの情報源（有力）
- 英語圏: Reddit r/Mahjong（初心者のルール質問が中心）、Discord（ゲーム公式・地域クラブ・NPMahjong）、YouTube（World Riichi と日本プロ麻雀連盟の英語実況、Light Grunty・DdRDan の入門動画。出典は2019年のReddit FAQで古い）、Riichi Book I、riichi.wiki。出典：https://libreddit.winscloud.net/r/Mahjong/comments/cdg75k/riichi_japanese_mahjong_faq （ミラー、2019年）、https://semiriichi.github.io/resources
- 中国語圏: bilibili の翻訳・解説記事、mahjong-helper などの OSS
- 韓国: Discord（마작교실）、dcinside 마작 갤러리

---

## 3. 海外市場で空いている所

| # | 空き所 | 根拠 | 確かさ |
|---|---|---|---|
| 1 | **無料ブラウザで「二手先（改良・次の受け入れ）」まで表で見せる英語トレーナー** | 英語の無料Web勢（Euophrys・NPMahjong・LearnRiichi・RiichiMahjong.com）はすべて受け入れ枚数のみ。Euophrys は「no look-ahead」と明記。二手先や期待値を出すのは日本製の iOS アプリ（麻雀何切る牌効率、Mahjong Solo Issou）だけ | 有力（探した範囲で見つからず。反証検索でも出ず） |
| 2 | **英語Webで「間違えた問題の復習リスト」** | NPMahjong はスコア・連続記録のみ、RiichiMahjong.com は連続記録、LearnRiichi は記載なし。復習リストを持つのは麻雀何切る牌効率（iOS・日本語解説） | 有力 |
| 3 | **中国語（簡体）・韓国語の Web 何切るトレーナー** | 雀魂の利用者の45%が中国。中国語圏の牌効率ツールは対局補助（mahjong-helper）か小さな iOS アプリ（1k+）、学習は bilibili の訳本が中心。韓国は Discord・掲示板が中心で専用ツールが見当たらない。多言語対応の Euophrys は2019年製で GitHub の更新は2023年が最後 | 有力（中国の WeChat ミニプログラムは検索で拾えず未確認） |
| 4 | **日本の何切る強者の知見を英語で届ける所** | 日本製アプリは解説が日本語のみで、米国ストアの評価は2件（日本は332件）。英語で解説を出しているのは NPMahjong（日本のプロ、有料レビュー・Patreon）くらい | 有力 |
| 5 | （空いていない所の注意）日替わり問題・連続記録・登録不要 | RiichiMahjong.com（世界共通の日替わり10問、スコア共有）と NPMahjong（日替わり何切る、連続記録）が既にやっている。2025〜26年に新しい競合が続けて出ており、基本の牌効率ドリルだけでは差がつかない | 確定 |

---

## 4. 分からなかったこと
- Reddit の購読者数と推移、Reddit で紹介されたツールの言及数：reddit.com はツールから取得できず、統計サイトも数値が出なかった
- Malinguo の中身：サイトが接続拒否
- Google Play の何切る専用アプリ：検索で Play ストアの掲載が出てこなかった
- 中国の WeChat ミニプログラム、小红书：検索で拾えなかった（ログインが要るため取りに行っていない）
- 各Webツールの利用者数：公開されていない
- EMA の大会数：公式サイトの証明書エラーで読めず

## 5. 次に調べるなら
1. 新人：Reddit r/Mahjong・r/riichi の購読者数と、過去1年で「trainer / efficiency / WWYD」を含むスレッドの一覧（ブラウザで目で見て数える作業。手順が決まっているので新人に回せる）
2. 伊能：中国語圏（bilibili・雀魂国服コミュニティ）で何切る練習がどう行われているかの深掘り。空き所3の裏付け
