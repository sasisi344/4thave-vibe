# 4thave 各カテゴリのヘッダーカバー

- チャットの指示に基づき、6カテゴリのヘッダーに個別の店舗イラストを追加した。
- PC幅は右側、スマホ幅は下側に絵を見せ、見出しとパンくずの背後にはカテゴリ色を敷いた。

## 確認

- 6画像の主題・配色・寸法を確認。開発サーバーから各カテゴリ固有の画像が取得できることを確認した。
- 一時ディレクトリでAstro静的ビルドに成功（77ページ）。各カテゴリのHTMLが固有のWebPを参照し、出力先に画像が存在することを確認した。
- Chromeでの見た目の確認は操作中断のため未実施。

## 画像

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| blog-seo | `src/assets/images/category-covers/blog-seo.webp` | 1280×720 WebP | image_gen | 0回 | 生成・組み込み済み |
| ai | `src/assets/images/category-covers/ai.webp` | 1280×720 WebP | image_gen | 0回 | 生成・組み込み済み |
| social-media | `src/assets/images/category-covers/social-media.webp` | 1280×720 WebP | image_gen | 0回 | 生成・組み込み済み |
| life | `src/assets/images/category-covers/life.webp` | 1280×720 WebP | image_gen | 0回 | 生成・組み込み済み |
| science-tech | `src/assets/images/category-covers/science-tech.webp` | 1280×720 WebP | image_gen | 0回 | 生成・組み込み済み |
| culture-language | `src/assets/images/category-covers/culture-language.webp` | 1280×720 WebP | image_gen | 0回 | 生成・組み込み済み |

## 生成プロンプト

### blog-seo

Use case: illustration-story. Asset type: 16:9 landscape header background for one category in the 4thave illustrated Japanese neighborhood series. Subject: a small independent publishing and blog analytics office, through a street-level window see bound folders, a stack of printed reports with abstract bar charts, and a brass desk lamp. Palette: terracotta #91442F awning and warm cream #F4E6DB plaster, tinted cream paper, restrained coordinating colors. Composition: a straight-on close view of one storefront, with the main window and objects clustered between 55% and 84% of the frame width. A quiet continuation of the façade and street on the left. Leave some clear margins at top and bottom. Keep the objects easy to recognize in a short horizontal crop through the middle of the frame. The website will place real text in the left area. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of a six-shop Japanese watercolor street elevation. Text: none, including signage, on-screen content and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.

### ai

Use case: illustration-story. Asset type: 16:9 landscape header background for one category in the 4thave illustrated Japanese neighborhood series. Subject: a compact workshop for trying AI tools, street-level window displaying an open laptop with a simple node diagram, a desk lamp, little circuit boards, and carefully arranged electronic tools. Palette: olive #52603D awning and pale olive #EBEEDF plaster, tinted cream paper, restrained coordinating colors. Composition: a straight-on close view of one storefront, with the main window and objects clustered between 55% and 84% of the frame width. A quiet continuation of the façade and street on the left. Leave some clear margins at top and bottom. Keep the objects easy to recognize in a short horizontal crop through the middle of the frame. The website will place real text in the left area. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of a six-shop Japanese watercolor street elevation. Text: none, including signage, on-screen content and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.

### social-media

Use case: illustration-story. Asset type: 16:9 landscape header background for one category in the 4thave illustrated Japanese neighborhood series. Subject: a little neighborhood newsstand, street-level display full of neatly folded newspapers, illustrated magazines, and a small vintage radio. Palette: ochre #795824 awning and warm ivory #F6EAD2 plaster, tinted cream paper, restrained coordinating colors. Composition: a straight-on close view of one storefront, with the main window and objects clustered between 55% and 84% of the frame width. A quiet continuation of the façade and street on the left. Leave some clear margins at top and bottom. Keep the objects easy to recognize in a short horizontal crop through the middle of the frame. The website will place real text in the left area. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of a six-shop Japanese watercolor street elevation. Text: none, including signage, on-screen content and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.

### life

Use case: illustration-story. Asset type: 16:9 landscape header background for one category in the 4thave illustrated Japanese neighborhood series. Subject: a welcoming small Japanese neighborhood café, warm window light and a café table with two chairs and two cups, flowers in a small vase. Palette: dusty rose #785954 trim and warm pink-beige #F1E7E0 plaster, tinted cream paper, restrained coordinating colors. Composition: a straight-on close view of one storefront, with the main window and objects clustered between 55% and 84% of the frame width. A quiet continuation of the façade and street on the left. Leave some clear margins at top and bottom. Keep the objects easy to recognize in a short horizontal crop through the middle of the frame. The website will place real text in the left area. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of a six-shop Japanese watercolor street elevation. Text: none, including signage, on-screen content and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.

### science-tech

Use case: illustration-story. Asset type: 16:9 landscape header background for one category in the 4thave illustrated Japanese neighborhood series. Subject: a small science exhibit storefront displaying a brass orrery with clearly visible orbit rings, a small microscope, and geometric models on the sill. Palette: slate blue #456473 trim and pale blue #E8EFF1 plaster, tinted cream paper, restrained coordinating colors. Composition: a straight-on close view of one storefront, with the main window and objects clustered between 55% and 84% of the frame width. A quiet continuation of the façade and street on the left. Leave some clear margins at top and bottom. Keep the objects easy to recognize in a short horizontal crop through the middle of the frame. The website will place real text in the left area. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of a six-shop Japanese watercolor street elevation. Text: none, including signage, on-screen content and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.

### culture-language

Use case: illustration-story. Asset type: 16:9 landscape header background for one category in the 4thave illustrated Japanese neighborhood series. Subject: a secondhand Japanese bookshop, carved wooden frames and glazed windows filled with old hardback books, a few handbound volumes and a weathered blank signboard. Palette: walnut #73563C awning and cream #F1E9DB plaster, tinted cream paper, restrained coordinating colors. Composition: a straight-on close view of one storefront, with the main window and objects clustered between 55% and 84% of the frame width. A quiet continuation of the façade and street on the left. Leave some clear margins at top and bottom. Keep the objects easy to recognize in a short horizontal crop through the middle of the frame. The website will place real text in the left area. Style: hand-drawn indie editorial watercolor on warm paper, faint pencil grain, fine delicate graphite contours, muted pigment washes, soft afternoon light. Match the cozy, tidy mood of a six-shop Japanese watercolor street elevation. Text: none, including signage, on-screen content and publications; geometric marks only. No people, logos, watermark, photorealism or thick cartoon outlines.
