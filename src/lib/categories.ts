export const categories = [
  { name: 'ブログSEO', slug: 'blog-seo', summary: 'ブログ運営と検索改善', accent: '#91442f', tint: '#f4e6db' },
  { name: 'AI活用', slug: 'ai', summary: '日常や仕事で試したこと', accent: '#52603d', tint: '#ebeedf' },
  { name: 'SNS・メディア', slug: 'social-media', summary: '情報の届け方、受け取り方', accent: '#795824', tint: '#f6ead2' },
  { name: '暮らしと人間関係', slug: 'life', summary: '住まいと身近な人とのこと', accent: '#785954', tint: '#f1e7e0' },
  { name: '科学・技術のしくみ', slug: 'science-tech', summary: '身近な科学と技術の仕組み', accent: '#456473', tint: '#e8eff1' },
  { name: '文化・ことば', slug: 'culture-language', summary: '言葉や習慣の背景をたずねる', accent: '#73563c', tint: '#f1e9db' },
  { name: 'お金のしくみ', slug: 'money-systems', summary: '銀行・金利・景気と、社会のお金のしくみ', accent: '#314c3b', tint: '#e7eddf' },
] as const;

export type Category = (typeof categories)[number];

export function findCategory(name: string) {
  return categories.find(category => category.name === name);
}

export function categoryUrl(category: Category) {
  return `/categories/${category.slug}/`;
}
