export const districtSlugs = ['office', 'shopping', 'residential'] as const;

export type DistrictSlug = (typeof districtSlugs)[number];
export type District = {
  slug: DistrictSlug;
  name: string;
  summary: string;
  description: string;
  accent: string;
  tint: string;
  featuredUrls: readonly string[];
};

export const districts: readonly District[] = [
  {
    slug: 'office',
    name: '駅前オフィス街',
    summary: '企業の稼ぎ方、経済のしくみ、仕事の工夫',
    description: '企業はどうやって稼ぐのか。経済の数字はなぜ注目されるのか。会社の仕事や事業、金融のしくみを身近な問いからたどります。',
    accent: '#314c3b',
    tint: '#e7eddf',
    featuredUrls: [
      '/notes/2026/12/w50/soundproof-room-rental-2026-12-10/',
      '/notes/2026/11/w48/business-culture-as-needed-2026-11-26/',
    ],
  },
  {
    slug: 'shopping',
    name: '商店街',
    summary: '買いもの、食、商品やサービスの選び方',
    description: 'なぜ買いたくなるのか、どう選ぶと納得できるのか。売り場や身近なサービスから、買いものの背景を見ていきます。',
    accent: '#84452d',
    tint: '#f4e5d6',
    featuredUrls: [
      '/notes/2026/12/w49/free-shipping-cart-2026-12-05/',
      '/notes/2026/11/w48/maslow-why-people-buy-2026-11-23/',
    ],
  },
  {
    slug: 'residential',
    name: '住宅街',
    summary: '住まい、家計、人との付き合い方',
    description: '家の中の音や、身近な人との会話。住まいと人間関係を中心に、日々の暮らしを整えるヒントを集めます。',
    accent: '#47566a',
    tint: '#e8ebee',
    featuredUrls: ['/notes/2026/04/w18/streaming-noisy-home-2026-04-27/'],
  },
];

export function districtUrl(slug: DistrictSlug) {
  return `/districts/${slug}/`;
}
