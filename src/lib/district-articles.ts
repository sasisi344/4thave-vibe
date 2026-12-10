import { articleUrl, type Article } from './articles';
import { findCategory, type Category } from './categories';
import type { DistrictSlug } from './districts';

const defaultDistricts: Partial<Record<Category['slug'], DistrictSlug>> = {
  'blog-seo': 'office',
  ai: 'office',
  'social-media': 'office',
  'money-systems': 'office',
  life: 'residential',
};

// 公開済み記事で、既存カテゴリだけでは読者の目的に合う街区が決まらないもの。
const articleDistricts: Readonly<Record<string, DistrictSlug>> = {
  '/notes/2026/03/w14/ai-scheduling-2026-03-26/': 'residential',
  '/notes/2026/04/w15/why-tabacco-2026-04-11/': 'shopping',
  '/notes/2026/11/w47/forecasting-local-mobility-2026-11-19/': 'shopping',
  '/notes/2026/11/w47/what-people-pay-for-2026-11-16/': 'shopping',
  '/notes/2026/11/w47/what-to-call-your-partner-2026-11-18/': 'residential',
  '/notes/2026/11/w47/who-decides-in-meetings-2026-11-21/': 'office',
  '/notes/2026/11/w48/business-culture-as-needed-2026-11-26/': 'office',
  '/notes/2026/11/w48/maslow-why-people-buy-2026-11-23/': 'shopping',
  '/notes/2026/12/w49/free-shipping-cart-2026-12-05/': 'shopping',
  '/notes/2026/12/w50/remote-onboarding-first-week-2026-12-08/': 'office',
  '/notes/2026/12/w50/soundproof-room-rental-2026-12-10/': 'office',
};

export function districtForArticle(article: Article) {
  const category = findCategory(article.data.category);
  return article.data.district ?? articleDistricts[articleUrl(article)]
    ?? (category && defaultDistricts[category.slug]);
}
