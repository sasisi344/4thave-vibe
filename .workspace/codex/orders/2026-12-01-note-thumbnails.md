# 指示書｜既存の notes 31本のサムネイル（画像だけ）

- 発行: 2026-12-01 CC ／ 担当: Codex ／ 画像: 許可（ユーザー指示 2026-11-06）。2026-12-01 ユーザー指示「既存記事のサムネを Codex に作成させて」
- 作業場所: **`C:\Users\sasis\344blog\.wt-4thave`（このフォルダだけ）**。`C:\Users\sasis\344blog\4thave-vibe` は触らない
- 読むもの（この順）: `hq/.workspace/task/org/codex-imagegen.md`（`C:\Users\sasis\344blog\hq\...`）→ `.workspace/codex/image-style.md`（**スタイルとプロンプトのひな形の正本**）→ `.workspace/_inbox/4thave-design-rationale.md` の店の表
- 見本: `public/images/notes/facebook-restriction-restart-2026-12-01.jpg`（今回の新しいデザインの1枚目）と、カテゴリの表紙 `src/assets/images/category-covers/*.webp`

## やること（1記事ずつ）

1. 記事を読み、要点を表す小物を1〜3点決める（本文にないものを主題にしない）
2. `image-style.md` のひな形に、カテゴリの店と色（下表）と小物を入れて、組み込みの `image_gen` で生成する（16:9）
3. `view_image` で `codex-imagegen.md` §6 を確かめる（文字・ロゴ・人物がない、店と色が合う、小さなカードでも主題がわかる）。外れたら直す点を1つにして作り直す（最大2回）
4. sharp で横1200×675 の JPG（品質82、mozjpeg）にして `public/images/notes/<スラッグ>.jpg` に保存する。16:9 でなければ中央で切り抜く（引き伸ばさない）。sharp は `node_modules`（このフォルダにある）を使う
5. 記事のフロントマターの `tags:` の次の行に `cover: "/images/notes/<スラッグ>.jpg"` を足す。ほかの行と本文は変えない

| カテゴリ | 店（英語でプロンプトに） | アクセント | 淡い色 |
|---|---|---|---|
| ブログSEO | a small independent publishing and blog analytics office | #91442F terracotta | #F4E6DB warm cream |
| AI活用 | a compact workshop for trying AI tools | #52603D olive | #EBEEDF pale olive |
| SNS・メディア | a little neighborhood newsstand | #795824 ochre | #F6EAD2 warm ivory |
| 暮らしと人間関係 | a welcoming small Japanese neighborhood café | #785954 dusty rose | #F1E7E0 warm pink-beige |
| 科学・技術のしくみ | a small science exhibit storefront | #456473 slate blue | #E8EFF1 pale blue |
| 文化・ことば | a secondhand Japanese bookshop | #73563C walnut | #F1E9DB cream |

## 注意

- 文字・ロゴ・人物は入れない。画面・紙・看板の中身も文字にしない（読めない線か幾何学の印だけ）。実在の製品（Gemini・Chromebook など）は、ロゴや特徴的な形を出さず一般的な道具として描く
- `romance-starts-in-doujin-2026-11-28` は成人向け作品の話。性的な表現・人物は一切描かず、古書店の棚の本と栞などの穏やかな小物にする
- 既存の画像は上書きしない。ルール・スキル・タスクのファイルは書き換えない。commit・push・ビルドはしない
- 組み込みの `image_gen` が使えない・上限に達したときは、そこで止めて、終わった記事と残りを報告する（CC が API で続ける）

## 報告

`.workspace/codex/reports/2026-12-01-note-thumbnails.md` に、`codex-imagegen.md` §8 の表（ID＝スラッグ／保存先／寸法・形式／手段／作り直し／状態）と、ID ごとの小物（日本語1行）と最終のプロンプト（英語）を書く。改善の提案があれば末尾に。

## 対象（31本）

| 記事 | カテゴリ | タイトル | スラッグ |
|---|---|---|---|
| `src/content/notes/2026/03/W14/2026-03-25.mdx` | SNS・メディア | SNSの投稿にURLを入れると表示されない？それ、実はユーザーを守るためのアルゴリズムかも。 | `2026-03-25` |
| `src/content/notes/2026/03/W14/2026-03-26.mdx` | 科学・技術のしくみ | 4次元って何？「次元を超えた」不思議な世界を徹底解説 | `2026-03-26` |
| `src/content/notes/2026/03/W14/2026-03-29.mdx` | AI活用 | 「◯◯をしないと出られない部屋」を現実のビジネスとして考えてみる | `2026-03-29` |
| `src/content/notes/2026/03/W14/airplane-streaming-2026-03-28.mdx` | 科学・技術のしくみ | 飛行機のWi-Fiで200人が同時にNetflixを見ても「落ちない」理由 | `airplane-streaming-2026-03-28` |
| `src/content/notes/2026/03/W14/ai-scheduling-2026-03-26.mdx` | AI活用 | 朝の「雨雲レーダー」はAIに任せると人生が捗る話 | `ai-scheduling-2026-03-26` |
| `src/content/notes/2026/03/W14/data-analysis-2026-03-30.mdx` | ブログSEO | データ分析は『心拍数』を聴くことから始まる | `data-analysis-2026-03-30` |
| `src/content/notes/2026/03/W14/listening-strategy-2026-03-27.mdx` | 暮らしと人間関係 | 「聞いてもらう」ための、当たり前すぎて見落とすコツ | `listening-strategy-2026-03-27` |
| `src/content/notes/2026/04/W14/ai-influencer-2026-04-04.mdx` | SNS・メディア | SNSが苦手な人ほど「感情のないAI」を参謀にすべき理由 | `ai-influencer-2026-04-04` |
| `src/content/notes/2026/04/W14/chrome-gemini-2026-04-01.mdx` | AI活用 | ChromebookでGemini（AI）はどうなの？ | `chrome-gemini-2026-04-01` |
| `src/content/notes/2026/04/W15/ai-survival-2026-04-08.mdx` | AI活用 | 2027年に効くのは「AIを使う力」より「組み合わせる力」 | `ai-survival-2026-04-08` |
| `src/content/notes/2026/04/W15/why-tabacco-2026-04-11.mdx` | 文化・ことば | 古い看板が『TOBACCO』ではなく『TABACCO』と綴る理由 | `why-tabacco-2026-04-11` |
| `src/content/notes/2026/04/W16/2026-04-15.mdx` | AI活用 | ある日、反重力は空中分解した――Antigravity混雑とCursorへの回帰 | `2026-04-15` |
| `src/content/notes/2026/04/W16/fiction-vs-fact-2026-04-12.mdx` | SNS・メディア | 事実よりも「嘘」が愛される理由。情報の虚構性が持つ引力 | `fiction-vs-fact-2026-04-12` |
| `src/content/notes/2026/04/W16/mansion-fire-evacuation-2026-04-19.mdx` | 暮らしと人間関係 | 「火事だから逃げて」が罠だった話と、上階へ知らせないままのジレンマ | `mansion-fire-evacuation-2026-04-19` |
| `src/content/notes/2026/04/W18/streaming-noisy-home-2026-04-27.mdx` | 暮らしと人間関係 | 配信できない理由が「うるさい」だったときに考えたこと | `streaming-noisy-home-2026-04-27` |
| `src/content/notes/2026/11/W46/blog-agent-workflow-2026-11-14.mdx` | AI活用 | ブログ記事をAIに任せるとき、どこで人が確認するか | `blog-agent-workflow-2026-11-14` |
| `src/content/notes/2026/11/W46/seo-from-reader-queries-2026-11-15.mdx` | ブログSEO | 書きたい記事を先に決めていた私が、SEOの順番を見直した話 | `seo-from-reader-queries-2026-11-15` |
| `src/content/notes/2026/11/W47/cookbook-title-lessons-2026-11-17.mdx` | ブログSEO | 料理本の棚で気づいた、記事タイトルに残す一つの要素 | `cookbook-title-lessons-2026-11-17` |
| `src/content/notes/2026/11/W47/forecasting-local-mobility-2026-11-19.mdx` | 科学・技術のしくみ | 自動運転で買い物は楽になる？ 未来の需要を考える順番 | `forecasting-local-mobility-2026-11-19` |
| `src/content/notes/2026/11/W47/landslide-risk-work-parking-2026-11-22.mdx` | 暮らしと人間関係 | 会社の駐車場が崖下にある。大雨の前に決めておきたいこと | `landslide-risk-work-parking-2026-11-22` |
| `src/content/notes/2026/11/W47/namagomi-techo-affiliate-2026-11-20.mdx` | ブログSEO | AIで作った「生ごみ手帖」が収益を出すまでに、つまずいたところ | `namagomi-techo-affiliate-2026-11-20` |
| `src/content/notes/2026/11/W47/what-people-pay-for-2026-11-16.mdx` | SNS・メディア | 億万長者が身分を隠して稼ぐ番組で、私が見ているところ | `what-people-pay-for-2026-11-16` |
| `src/content/notes/2026/11/W47/what-to-call-your-partner-2026-11-18.mdx` | 文化・ことば | 「妻」「嫁」「家内」。パートナーをどう呼ぶか | `what-to-call-your-partner-2026-11-18` |
| `src/content/notes/2026/11/W47/who-decides-in-meetings-2026-11-21.mdx` | 暮らしと人間関係 | 決定権のある人が集まっても、会議が進まないのはなぜか | `who-decides-in-meetings-2026-11-21` |
| `src/content/notes/2026/11/W48/ai-web-design-reference-2026-11-25.mdx` | AI活用 | AIで作ったサイトを見直すとき、参考にしたい二つのもの | `ai-web-design-reference-2026-11-25` |
| `src/content/notes/2026/11/W48/business-culture-as-needed-2026-11-26.mdx` | 文化・ことば | ビジネス教養は、必要になったときに学んでもいい | `business-culture-as-needed-2026-11-26` |
| `src/content/notes/2026/11/W48/maslow-why-people-buy-2026-11-23.mdx` | 科学・技術のしくみ | マズローの欲求階層説で「なぜ買ったか」を考える | `maslow-why-people-buy-2026-11-23` |
| `src/content/notes/2026/11/W48/outdoor-event-food-prep-2026-11-27.mdx` | 暮らしと人間関係 | 屋外イベントで食事を出す前に、主催者と出店者で確認したいこと | `outdoor-event-food-prep-2026-11-27` |
| `src/content/notes/2026/11/W48/rice-cooking-search-intent-2026-11-29.mdx` | ブログSEO | 「米の炊き方」で検索した人は、何を知りたいのか | `rice-cooking-search-intent-2026-11-29` |
| `src/content/notes/2026/11/W48/romance-starts-in-doujin-2026-11-28.mdx` | SNS・メディア | 成人向け同人作品で、恋が始まる場面の違いを考えた | `romance-starts-in-doujin-2026-11-28` |
| `src/content/notes/2026/11/W48/ten-ai-seo-prompts-2026-11-24.mdx` | ブログSEO | AIにSEOを頼むときに使える10の質問 | `ten-ai-seo-prompts-2026-11-24` |
