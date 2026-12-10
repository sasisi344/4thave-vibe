# 4thave の画像スタイル（正本）

2026-12-01 決定。記事のサムネイル（`cover`）は、カテゴリの表紙（`src/assets/images/category-covers/`、作り方は `reports/2026-11-28-4thave-category-covers.md`）と同じ「手描きの商店街」のシリーズとして作る。写真風にはしない。

## サムネイルの役割

- 見せる場所は **SNS の共有カード（og:image）と、ほかの記事の関連記事カード** だけ。記事本文には出さない（本文の最後は文だけの「この記事のまとめ」＝ `takeaway`）。
- 関連記事カードは PC で横3枚（1枚あたり約250px幅）、スマホで画面幅の85%。**小さく表示しても主題がひと目でわかる**ことを最優先にする。

## 仕様

- 比率 16:9。生成後、横1200px（1200×675）の JPG（品質82前後）にして `public/images/notes/<記事のスラッグ>.jpg` に置き、フロントマターの `cover` にそのパスを書く。`public/` は gitignore されているので `git add -f` で足す
- 文字・ロゴ・人物は入れない。画面・紙面・看板の中身も文字にしない
- 主題は記事の要点を表す小物を1〜3点にしぼり、画面の中央に大きく置く（表紙と違い、左側に文字の余白はいらない）
- 色はその記事のカテゴリの店の色（`src/lib/categories.ts` のアクセントと淡い色）

## プロンプトのひな形

`{ }` を記事ごとに埋める。カテゴリの店は `.workspace/_inbox/4thave-design-rationale.md` の表（例: SNS・メディア＝新聞や雑誌が並ぶ売店）。

```
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: {記事の要点を表す小物 1〜3点}, set on the counter of {カテゴリの店（英語）}. Palette: {アクセント色の名前} {アクセントの HEX} accents and {淡い色の名前} {淡い色の HEX}, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

## 駅前のビジネス街（2026-12-10 ユーザー決定）

- 商店街の6店とは別に、商店街を抜けた先の「駅前のビジネス街」をもう1本の通りとして足す。お金の話（カテゴリ「お金のしくみ」）は、その通りの建物の1つ（金融＝石造りとガラスの銀行の建物）。今後、ほかの社会・経済の話も同じ通りの別の建物として足せる
- トップページの構想（ユーザー）: 住宅街と密接な商店街＝日常に関わる話、新しく足す駅前の華やかなビジネス街＝社会の仕組みの話。イラストのタッチ（筆・紙・線・にじみ）は大きく変えず、区画は建物・光・色だけで分ける
- 画風は商店街と同じ手描き水彩（同じシリーズに見せる）。違いは建物と色: 白い石・ガラス・真鍮・時計台・高い窓。昼の澄んだ光で、商店街の温かい午後より華やかで近代的
- 色（仮。サイトの改修で `categories.ts` に入れるまで）: アクセント deep navy `#1f3a5f`、淡い色 warm limestone `#efe7d4`、差し色 brass `#b08d57`
- サムネイルのひな形は上と同じで、`{カテゴリの店}` を `the marble-and-glass lobby counter of a modern bank building on the station-front business street`、`soft afternoon light` を `clear bright daylight through tall windows` に替える。看板・掲示板・紙・画面に文字を入れない

## 記録

| 記事 | 主題 | 手段 |
|---|---|---|
| facebook-restriction-restart-2026-12-01 | 売店のカウンターに、開いた木の小箱（手書きの原稿・小さな写真・真鍮の鍵）と、画面の消えたスマホ | Gemini API（Antigravity-nanobana） |
| remote-onboarding-first-week-2026-12-08 | 喫茶店のカウンターに、ノートPC・リボンを掛けた封筒と紙の束・真鍮の鍵・コーヒー | Codex 組み込み image_gen |
| soundproof-room-rental-2026-12-10 | 喫茶店のカウンターに、ポップガード付きの卓上マイク・無地の木札の付いた真鍮の鍵・砂時計 | Codex 組み込み image_gen |
| why-deposit-grows | 駅前の銀行ロビーに、通帳・小さな硬貨の山・芽の出た鉢 | Codex 組み込み image_gen |
| why-banks-fail | 駅前の銀行ロビーに、扉の開いたほぼ空の木の金庫・崩れた硬貨の山 | Codex 組み込み image_gen |
| deposit-insurance | 駅前の銀行ロビーに、ガラスドームで守られた通帳・小さな傘 | Codex 組み込み image_gen |
| bank-types | 駅前の銀行ロビーに、大きさと色の異なる4つの貯金箱 | Codex 組み込み image_gen |
| what-is-boj | 駅前の銀行ロビーに、幾何学模様のお札の束・真鍮の鍵・小さな地球儀 | Codex 組み込み image_gen |
| boj-rate-hike | 駅前の銀行ロビーに、真鍮の元栓と蛇口・硬貨になるしずく | Codex 組み込み image_gen |
| why-recession | 駅前の銀行ロビーに、しぼんだ風船・片側が下がった天秤 | Codex 組み込み image_gen |
| inflation-deflation | 駅前の銀行ロビーに、段々に下がる値札付きのパン・中央より下を指す目盛り | Codex 組み込み image_gen |
| sovereign-default | 駅前の銀行ロビーに、ひもが切れた借用書の束・結び直したひも | Codex 組み込み image_gen |
