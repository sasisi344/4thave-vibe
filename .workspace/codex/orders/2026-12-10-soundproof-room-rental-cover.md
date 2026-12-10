# 指示書｜soundproof-room-rental-2026-12-10 のサムネイル（画像だけ）

- 発行: 2026-12-10 CC ／ 画像: 許可（ユーザー指示 2026-11-06）。2026-12-10 ユーザー指示「専用サムネを作成して公開」
- 作業場所: **`C:\Users\sasis\344blog\.wt-4thave\soundproof-cover`（このフォルダだけ）**。`C:\Users\sasis\344blog\4thave-vibe` は触らない
- 読むもの（この順）: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md` → `.workspace/codex/image-style.md`（スタイルとプロンプトのひな形の正本）
- 記事: `src/content/notes/2026/12/W50/soundproof-room-rental-2026-12-10.mdx`（公開済み。空き部屋や自分が使わない時間を、配信・収録の場所として「間借り」で時間貸しする話）
- 見本: `public/images/notes/remote-onboarding-first-week-2026-12-08.jpg`（同じ喫茶店のシリーズ）

## やること

1. `image-style.md` のひな形で、組み込みの `image_gen` で 16:9 を1枚生成する
   - 店: `a welcoming small Japanese neighborhood café`（暮らしと人間関係）
   - 色: `dusty rose #785954` のアクセント、`warm pink-beige #F1E7E0`
   - 小物（3点。中央に大きく）: 卓上のマイク（ポップガード付き、ブランドの形なし）、無地の木札の付いた真鍮の部屋の鍵、小さな砂時計（時間で貸すことを表す）
2. `view_image` で `codex-imagegen.md` §6 を確かめる（文字・ロゴ・人物がない、喫茶店と色が合う、250px幅でもマイク・鍵・砂時計がわかる）。外れたら直す点を1つにして作り直す（最大2回）
3. 採用した画像を、加工せずに `public/images/notes/soundproof-room-rental-2026-12-10.png` にコピーする。JPG への変換・寸法合わせ・フロントマターの変更は CC がやる

## 注意

- 文字・ロゴ・人物は入れない。木札・機材の表面も文字にしない
- ルール・スキル・タスク・記事のファイルは書き換えない。commit・push・ビルドはしない
- 組み込みの `image_gen` が使えないときは、そこで止めて報告する（CC が API で作る）

## 報告

`.workspace/codex/reports/2026-12-10-soundproof-room-rental-cover.md` に、`codex-imagegen.md` §8 の表（ID＝スラッグ／保存先／寸法・形式／手段／作り直し／状態）と、小物（日本語1行）と最終のプロンプト（英語）を書く。
