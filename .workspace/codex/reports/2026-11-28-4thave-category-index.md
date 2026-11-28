# 4thave カテゴリ一覧とカバー

- 作業指示はチャットの「4番街を歩く」のカテゴリ導線・一覧・カバー。
- 状態は開発環境で完了。

## 変更

- トップの6枚のカテゴリカードを各カテゴリへのリンクに変更。カテゴリ一覧へのリンクも追加。
- カテゴリ一覧（`/categories/`）の上部に、6カテゴリを6軒の店に見立てたカバーを掲載。
- 一覧と各カテゴリに本番URLのcanonicalを指定。旧 `/blogs/` はブログSEOのcanonicalを維持。

## 確認

- 開発サーバーで6カテゴリへのリンクと、カバーのWebP 3サイズの応答を確認。
- 一時ディレクトリでAstro静的ビルドに成功（77ページ）。カテゴリ一覧と6カテゴリのサイトマップ掲載、canonical、robots.txtのサイトマップ参照を確認。
- 検索エンジンへの登録は本番公開後の作業。

## カバー画像

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| cover | `src/assets/images/category-street-cover.png` | 1280×720 PNG | image_gen | 0回 | 生成・組み込み済み |

Use case: illustration-story. Asset type: 16:9 editorial cover for the 4thave category directory. Create a hand-drawn illustrated shopfront plan that makes six topics feel like six adjoining shops on one cozy Japanese neighborhood street. Exactly six clearly distinct façades side by side in this order: a terracotta small office with files and report sheets in its window; an olive workshop with a desk lamp and electronic tools; an ochre newsstand with newspapers and magazines; a dusty rose café with a coffee cup and a little table; a slate-blue science exhibit with an orbit model and a display window; a brown secondhand bookshop with stacks of books. Use the color of each shop on its awning or trim (#91442F, #52603D, #795824, #785954, #456473, #73563C). Warm cream paper, delicate pencil outlines and soft muted watercolor washes, an inviting Japanese indie editorial feel. A straight-on street elevation with a subtle sense of depth, unobstructed windows and a continuous sidewalk connecting the six storefronts. Place all shop silhouettes well inside the middle horizontal band with a little breathing room on each side, so the artwork can be center-cropped to 16:9 without losing a shop. Distinct and legible even at mobile width. Text: none, including all signage and newspapers, use abstract marks only. No people, brand marks, logos, watermark, collage borders, photorealism, or exaggerated cartoon outlines.
