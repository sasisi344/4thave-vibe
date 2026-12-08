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

## 記録

| 記事 | 主題 | 手段 |
|---|---|---|
| facebook-restriction-restart-2026-12-01 | 売店のカウンターに、開いた木の小箱（手書きの原稿・小さな写真・真鍮の鍵）と、画面の消えたスマホ | Gemini API（Antigravity-nanobana） |
| remote-onboarding-first-week-2026-12-08 | 喫茶店のカウンターに、ノートPC・リボンを掛けた封筒と紙の束・真鍮の鍵・コーヒー | Codex 組み込み image_gen |
