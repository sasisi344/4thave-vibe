# 高校選びのアウトライン作成

- ユーザーの直接依頼で「子どもの進学について」を選び、`.workspace/draft/2026-12-04-high-school-choice-outline.md` に保存。
- 筆者が自転車で通える範囲から選んだ経験を軸に、親子の質問例、理数系を選んだ決め手、費用の切り出し方を追加候補にした。質問例の採用を提案。
- 元の下書きと、`origin/main` のコンテンツのタイトルを確認。高校選びを主題にした記事は見当たらなかった。本文の清書と公開は編集案の決定後の工程。
- 筆者の補足を反映。「行けるところで最善」と、バスの通学費用を考えて自転車で通えるところを選んだ事情を記事の軸にした。別の例には、元の下書きにもある受験への不安を使った仮の場面を採用。
- ユーザー指示に沿って、`.claude/post-workflow.md` の固定字数を外し、`CLAUDE.md` の掲載先の説明を更新。アウトラインには学校を選ぶ材料が少ないケースと文部科学省の手引きを加え、事例ごとに親がどう手伝えるかを結論にした。
- 完成稿を `.workspace/draft/2026-12-04-清書/high-school-choice.md` に保存。親子の進路相談が主題なので、カテゴリは「暮らしと人間関係」。タグは「高校選び」「親子」。筆者の体験は元の下書きと本人の追記、進路探索の位置づけは文部科学省の手引きに照合した。掲載日は未定。

## 本番公開

- 2026-12-04 付で `src/content/notes/2026/12/W49/high-school-choice-2026-12-04.mdx` に配置。最終確認済みの原稿から本文をそのまま反映した。
- 本文の「【まとめ】最後に伝えたいこと」と締め段落の後にサイト共通のまとめが重ならないよう、公開用のこの記事では任意項目の `takeaway` を省いた。
- `npm ci` と `npm run build` が成功。ローカルの公開用ビルドは126ページを生成し、本文中の箇条書きがまとめの4項目だけであること、締め段落、OGP画像を確認した。
- 記事とカバー画像の2ファイルを [main に反映](https://github.com/sasisi344/4thave-vibe/commit/386b6720fe69e7b9df7c81a8834446d7e547e769)。[本番デプロイ](https://github.com/sasisi344/4thave-vibe/actions/runs/47315847606) が成功。
- [公開記事](https://4thavenue.info/notes/2026/12/w49/high-school-choice-2026-12-04/)、[記事一覧](https://4thavenue.info/notes/)、[OGP画像](https://4thavenue.info/images/notes/high-school-choice-2026-12-04.jpg) はHTTP 200。公開HTMLのまとめ4項目、締め段落、OGP画像の参照と、記事一覧からの掲載を確認。

## タイトルの表示調整

- 記事タイトルの文字サイズと行間を画面幅に合わせ、日本語の禁則処理を指定した。記事枠の左右の余白を使い、幅1,440pxと900pxのChromeで引用句までを1行目に収めた。幅390pxは3行で、横にはみ出さず左右22pxの内側余白があることを本番で確認した。
- Astroビルドは126ページ。CSSのみを [main に反映](https://github.com/sasisi344/4thave-vibe/commit/52b4f58649940c7e2c81b93880bf7388201b28b3) し、[本番デプロイ](https://github.com/sasisi344/4thave-vibe/actions/runs/47316734870) が成功。

## 公開後の原稿整理

- 本番の配信成功と対象記事の表示を再確認し、元の下書き、アウトライン、清書ファイルを `.workspace/archive/2026-12/high-school-choice/` に移した。アーカイブ一覧から掲載先と原稿をたどれるようにした。

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
| --- | --- | --- | --- | --- | --- |
| cover | `public/images/notes/high-school-choice-2026-12-04.jpg` | 1200×630 JPEG | 組み込みの `image_gen` | 0回 | 生成・目視確認済み |

```text
Use case: illustration-story. Asset type: 4thave editorial article thumbnail and social sharing card, wide landscape around 1.91:1. Subject: a Japanese parent and a young teenager, sitting side by side at a small dining table at home, quietly looking over one open school guide together, natural listening body language. Seen from a gentle three-quarter back angle, small figures and faces in profile or partly hidden, no posed smiles. Outside the window, a simple city bicycle resting by the entrance, slightly soft, a quiet secondary detail tied to a story about school commuting costs. Composition: medium-wide view with the parent, teenager and guide grouped near the center, recognizable at small thumbnail size, generous margins for center crop. Style: hand-drawn Japanese neighborhood editorial watercolor on warm cream paper, soft muted pigment washes, faint paper texture, fine graphite contours, quiet late-afternoon window light. Dusty rose #785954, pink-beige #F1E7E0, warm paper, restrained olive accents. Pages are illustrated with abstract shapes and blank space. Text: none anywhere. Avoid lettering, numbers, logos, watermarks, thick cartoon outlines, photorealism, stiff stock-photo staging, busy clutter or any specific school identity.
```
