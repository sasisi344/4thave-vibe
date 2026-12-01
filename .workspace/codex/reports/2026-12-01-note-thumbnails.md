# 4thave 既存 notes のサムネイル制作報告

対象31本のサムネイルを Codex 組み込みの `image_gen` で生成し、各記事の `tags:` の直後に `cover:` を追記した。生成画像は `view_image` で主題、店と配色、文字・ロゴ・人物の混入を確認した。納品画像は sharp で中央を基準に切り抜き、1200×675 の JPG（品質82、mozjpeg）に変換した。

指定された作業ツリー直下の `AGENTS.md` は見つからなかった。作業指示書、共通の画像制作ルール、4thave の画像スタイル、デザイン資料の店の表に従った。`romance-starts-in-doujin-2026-11-28` は指定どおり古書店の棚を描き、配色には記事カテゴリの黄土色とアイボリーを使った。

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| `2026-03-25` | `public/images/notes/2026-03-25.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `2026-03-26` | `public/images/notes/2026-03-26.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `2026-03-29` | `public/images/notes/2026-03-29.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `airplane-streaming-2026-03-28` | `public/images/notes/airplane-streaming-2026-03-28.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `ai-scheduling-2026-03-26` | `public/images/notes/ai-scheduling-2026-03-26.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `data-analysis-2026-03-30` | `public/images/notes/data-analysis-2026-03-30.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `listening-strategy-2026-03-27` | `public/images/notes/listening-strategy-2026-03-27.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `ai-influencer-2026-04-04` | `public/images/notes/ai-influencer-2026-04-04.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `chrome-gemini-2026-04-01` | `public/images/notes/chrome-gemini-2026-04-01.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `ai-survival-2026-04-08` | `public/images/notes/ai-survival-2026-04-08.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `why-tabacco-2026-04-11` | `public/images/notes/why-tabacco-2026-04-11.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `2026-04-15` | `public/images/notes/2026-04-15.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `fiction-vs-fact-2026-04-12` | `public/images/notes/fiction-vs-fact-2026-04-12.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `mansion-fire-evacuation-2026-04-19` | `public/images/notes/mansion-fire-evacuation-2026-04-19.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `streaming-noisy-home-2026-04-27` | `public/images/notes/streaming-noisy-home-2026-04-27.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `blog-agent-workflow-2026-11-14` | `public/images/notes/blog-agent-workflow-2026-11-14.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `seo-from-reader-queries-2026-11-15` | `public/images/notes/seo-from-reader-queries-2026-11-15.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `cookbook-title-lessons-2026-11-17` | `public/images/notes/cookbook-title-lessons-2026-11-17.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `forecasting-local-mobility-2026-11-19` | `public/images/notes/forecasting-local-mobility-2026-11-19.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `landslide-risk-work-parking-2026-11-22` | `public/images/notes/landslide-risk-work-parking-2026-11-22.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `namagomi-techo-affiliate-2026-11-20` | `public/images/notes/namagomi-techo-affiliate-2026-11-20.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `what-people-pay-for-2026-11-16` | `public/images/notes/what-people-pay-for-2026-11-16.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `what-to-call-your-partner-2026-11-18` | `public/images/notes/what-to-call-your-partner-2026-11-18.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `who-decides-in-meetings-2026-11-21` | `public/images/notes/who-decides-in-meetings-2026-11-21.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `ai-web-design-reference-2026-11-25` | `public/images/notes/ai-web-design-reference-2026-11-25.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `business-culture-as-needed-2026-11-26` | `public/images/notes/business-culture-as-needed-2026-11-26.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `maslow-why-people-buy-2026-11-23` | `public/images/notes/maslow-why-people-buy-2026-11-23.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `outdoor-event-food-prep-2026-11-27` | `public/images/notes/outdoor-event-food-prep-2026-11-27.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `rice-cooking-search-intent-2026-11-29` | `public/images/notes/rice-cooking-search-intent-2026-11-29.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `romance-starts-in-doujin-2026-11-28` | `public/images/notes/romance-starts-in-doujin-2026-11-28.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |
| `ten-ai-seo-prompts-2026-11-24` | `public/images/notes/ten-ai-seo-prompts-2026-11-24.jpg` | 1200×675 JPG | `image_gen` | 0回 | 生成済み |

## 記事ごとの小物と最終プロンプト

### `2026-03-25`

小物　リンクの記号を表示したスマートフォンと真鍮の南京錠。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a generic smartphone with a single simple chain-link pictogram on its screen and a small brass padlock beside it, set on the counter of a little neighborhood newsstand. Palette: ochre #795824 accents and warm ivory #F6EAD2, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `2026-03-26`

小物　入れ子になった立方体を頂点で結んだワイヤー模型。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a single wireframe tesseract model built from two nested cubes joined at corresponding corners and mounted on a small unmarked display plinth, set on the counter of a small science exhibit storefront. Palette: slate blue #456473 accents and pale blue #E8EFF1, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `2026-03-29`

小物　施錠された脱出ゲームの扉の模型と判定パネル。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a tabletop escape-room door model with a conspicuous locked latch and a plain electronic rule-checking panel displaying only a green circle, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `airplane-streaming-2026-03-28`

小物　旅客機の模型と、動画の再生記号とバッファを表示したスマートフォン。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: an unbranded passenger jet scale model and a generic phone in landscape orientation showing a pale triangular play symbol above a row of discrete blue video-buffer blocks, set on the counter of a small science exhibit storefront. Palette: slate blue #456473 accents and pale blue #E8EFF1, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `ai-scheduling-2026-03-26`

小物　雨雲レーダーを表示したスマートフォンと折りたたみ傘。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a generic phone displaying broad rain-radar contour bands and one simple rain cloud pictogram, beside a folded olive umbrella, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `data-analysis-2026-03-30`

小物　心拍のような折れ線と棒グラフを重ねた解析用紙と鉛筆。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a single large analytics printout with simple terracotta bar shapes and a distinct pulse-like line as a visual metaphor for readers' engagement, weighted by a pencil, set on the counter of a small independent publishing and blog analytics office. Palette: terracotta #91442F accents and warm cream #F4E6DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `listening-strategy-2026-03-27`

小物　向かい合う二客のコーヒーカップと空の吹き出しを描いたカード。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: two differently shaped ceramic coffee cups angled toward one another and a single small paper conversation card with an empty speech bubble made from one simple outline, a visual metaphor for listening to someone else's interests, set on the counter of a welcoming small Japanese neighborhood café. Palette: dusty rose #785954 accents and warm pink-beige #F1E7E0, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `ai-influencer-2026-04-04`

小物　走り書きのメモと、投稿カードや処理のつながりを図で示したスマートフォン。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a small stack of handwritten draft notes represented by abstract short strokes and a generic phone showing outgoing post tiles made from clean geometric blocks, with a simple linked-node pattern connecting draft and post on the display, set on the counter of a little neighborhood newsstand. Palette: ochre #795824 accents and warm ivory #F6EAD2, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `chrome-gemini-2026-04-01`

小物　クラウドとコードエディターを図で示した薄型ノートPC。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a lightweight generic laptop with a simplified code-editor pane rendered as geometric bars and a distinct cloud pictogram above it on the screen, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `ai-survival-2026-04-08`

小物　異なる道具の図形をはめ込んだ、連結する三つの木製ブロック。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: three distinct small olive and cream wooden workshop blocks with different inlaid geometric tool motifs, interlocked edge to edge into one compact working assembly to represent combining AI tools, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `why-tabacco-2026-04-11`

小物　角が欠け、文字の位置に幾何学模様を配した古いホーロー看板。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a single weathered Japanese enamel tobacconist shop sign lying on its side, showing only a narrow walnut border and a centered band of balanced geometric inlays where lettering might normally be, with the creamy enamel worn at the corners, set on the counter of a secondhand Japanese bookshop. Palette: walnut #73563C accents and cream #F1E9DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `2026-04-15`

小物　警告の三角形と、稼働中のコードエディターを並べたノートPC。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a generic laptop screen with two simplified editor panes side by side, one muted and marked only by a hollow amber warning triangle, the other active with clean olive rows of abstract rectangular code bars, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `fiction-vs-fact-2026-04-12`

小物　地味な折り畳み新聞と、放射状の図形が目を引く雑誌。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a folded plain newspaper laid beneath a dramatic illustrated magazine cover with a large ochre burst made solely from sharp geometric rays, a still-life contrast between everyday facts and sensational stories, set on the counter of a little neighborhood newsstand. Palette: ochre #795824 accents and warm ivory #F6EAD2, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `mansion-fire-evacuation-2026-04-19`

小物　中階から上下に続く集合住宅の階段模型と丸い火災報知ベル。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a small architectural model of a three-level apartment stairwell with landings going both up and down from the middle, and a single round fire alarm bell beside the model, set on the counter of a welcoming small Japanese neighborhood café. Palette: dusty rose #785954 accents and warm pink-beige #F1E7E0, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `streaming-noisy-home-2026-04-27`

小物　配信用マイクと、目盛りだけのアナログ時計。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a generic tabletop streaming microphone and a small analog clock with simple hour ticks instead of digits, arranged together to evoke an agreed quiet time for broadcasting, set on the counter of a welcoming small Japanese neighborhood café. Palette: dusty rose #785954 accents and warm pink-beige #F1E7E0, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `blog-agent-workflow-2026-11-14`

小物　清書と重複照合を表す原稿用紙二枚と、人の確認を表すチェックカード。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: two overlapping draft manuscript sheets represented by horizontal bars and a third review card bearing one large hand-drawn check mark, arranged in a left-to-right sequence, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `seo-from-reader-queries-2026-11-15`

小物　検索候補の先頭に置いた虫眼鏡と、まだ書き込まれていない記事ノート。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a brass magnifying glass resting over the first of several simple rectangular search suggestion bars on one cream sheet, beside an unwritten terracotta article notebook, set on the counter of a small independent publishing and blog analytics office. Palette: terracotta #91442F accents and warm cream #F4E6DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `cookbook-title-lessons-2026-11-17`

小物　せいろの絵を一つだけ載せた料理本と、野菜を入れた小さなせいろ。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a standing terracotta clothbound cookbook with a single clear line illustration of a bamboo steamer on its cover, and a real small bamboo steamer with vegetables on the counter beside the book, set on the counter of a small independent publishing and blog analytics office. Palette: terracotta #91442F accents and warm cream #F4E6DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `forecasting-local-mobility-2026-11-19`

小物　無人の自動運転車の模型と、野菜を入れた買い物かご。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: an unbranded blue driverless shuttle scale model with a visibly empty clear cabin and a tiny roof sensor, beside a grocery basket with produce, set on the counter of a small science exhibit storefront. Palette: slate blue #456473 accents and pale blue #E8EFF1, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `landslide-risk-work-parking-2026-11-22`

小物　急斜面と川、崖下の駐車場を示す地形模型と車の模型。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a small topographic diorama of a steep wooded slope, a river and a parking bay at its foot with one unbranded model car, with the slope and vulnerable parking bay readable at a glance, set on the counter of a welcoming small Japanese neighborhood café. Palette: dusty rose #785954 accents and warm pink-beige #F1E7E0, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `namagomi-techo-affiliate-2026-11-20`

小物　生ごみ処理機、自治体の資料を整理した用紙、銅色の硬貨。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a small generic countertop food-waste processor with a blank control panel, a neatly aligned stack of municipal information sheets with four simple geometric blocks, and one plain copper coin, set on the counter of a small independent publishing and blog analytics office. Palette: terracotta #91442F accents and warm cream #F4E6DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `what-people-pay-for-2026-11-16`

小物　売り物のタイヤ、文字のない値札、銅色の硬貨。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: one upright unbranded small black tire with recognizable tread, a plain ochre paper price tag with a single blank geometric panel, and a simple copper coin next to it, evoking the documentary's first tire sale, set on the counter of a little neighborhood newsstand. Palette: ochre #795824 accents and warm ivory #F6EAD2, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `what-to-call-your-partner-2026-11-18`

小物　家の輪郭を一つ添えた二枚の吹き出しカードと、使い込まれた小辞典。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: two gently overlapping blank speech-bubble cards, one with a tiny simple house outline inside it, beside one worn plain Japanese pocket dictionary, evoking the different meanings people hear in a name for a partner, set on the counter of a secondhand Japanese bookshop. Palette: walnut #73563C accents and cream #F1E9DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `who-decides-in-meetings-2026-11-21`

小物　異なる意見を示すメモ二枚と、結論を示すチェックカード。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: two small meeting-note slips with different abstract bar arrangements placed side by side, pointing toward a larger dusty-rose decision card marked with a single check, viewed slightly from above, set on the counter of a welcoming small Japanese neighborhood café. Palette: dusty rose #785954 accents and warm pink-beige #F1E7E0, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `ai-web-design-reference-2026-11-25`

小物　ボタンを目立たせたスマートフォンの画面、参考レイアウトのカード、実装ガイドの冊子。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a mobile web layout mockup on a generic phone with one prominent olive call-to-action rectangle, a paper visual-reference layout card showing hierarchy through abstract bars, and a plain cream design-guide booklet, set on the counter of a compact workshop for trying AI tools. Palette: olive #52603D accents and pale olive #EBEEDF, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `business-culture-as-needed-2026-11-26`

小物　コーヒーカップと、焙煎の違いを豆の絵で示した開いた本。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a ceramic cup of coffee and an open, well-used coffee reference book displaying only three simple line drawings of coffee beans in different roast tones, suggesting a conversation that leads to looking something up, set on the counter of a secondhand Japanese bookshop. Palette: walnut #73563C accents and cream #F1E9DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `maslow-why-people-buy-2026-11-23`

小物　欲求の五段階を表す青いピラミッド模型と、料理教室の申込カード。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a five-tier wooden display pyramid made of exactly five clearly separated horizontal bands in shades of slate blue, next to a small cooking-class enrollment card bearing only a simple bowl-and-whisk pictogram, set on the counter of a small science exhibit storefront. Palette: slate blue #456473 accents and pale blue #E8EFF1, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `outdoor-event-food-prep-2026-11-27`

小物　電源コードをまとめたホットプレート、保冷箱、文字のない確認表。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a portable tabletop electric hot plate with its unplugged cord neatly coiled, a small dusty-rose insulated food cooler and a paper checklist consisting of three unlabeled boxes, grouped like equipment ready for a pop-up food stall, set on the counter of a welcoming small Japanese neighborhood café. Palette: dusty rose #785954 accents and warm pink-beige #F1E7E0, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `rice-cooking-search-intent-2026-11-29`

小物　家庭用炊飯器、キャンプ用の飯盒、水の入った計量カップ。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a generic household electric rice cooker with no letters, a dark metal Japanese camping mess tin with its lid ajar, and a small measuring cup of water with unlabeled level ticks, clearly distinguishing the two ways of cooking rice, set on the counter of a small independent publishing and blog analytics office. Palette: terracotta #91442F accents and warm cream #F4E6DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `romance-starts-in-doujin-2026-11-28`

小物　寄り添うように並んだ薄い本二冊と、片方に挟んだリボンの栞。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: two slim closed books with plain cloth covers leaning gently together and one simple ochre ribbon bookmark peeking from a book, a quiet still life about two pieces of fiction, set on a shelf in a secondhand Japanese bookshop. Palette: ochre #795824 accents and warm ivory #F6EAD2, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```

### `ten-ai-seo-prompts-2026-11-24`

小物　検索データの折れ線を表示したモニター、空の吹き出しを描いたカード、鉛筆。

```text
Use case: illustration-story. Asset type: 16:9 landscape article thumbnail in the 4thave illustrated Japanese neighborhood series. Subject: a generic cream desktop monitor displaying a minimalist search analytics line-and-dot chart, a terracotta index card with a single empty outlined chat bubble, and a short pencil, suggesting focused questions grounded in site data, set on the counter of a small independent publishing and blog analytics office. Palette: terracotta #91442F accents and warm cream #F4E6DB, tinted cream paper, restrained coordinating colors. Composition: a close, slightly elevated still-life view; the main objects large and centered, filling about 60% of the frame, with a softly suggested shop interior behind. Keep the subject easy to recognize when shown as a small 250px-wide card. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of the 4thave six-shop Japanese watercolor street. Text: none, including signage, screens, papers and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
```
