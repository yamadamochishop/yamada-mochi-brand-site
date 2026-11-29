import type { NewsItem } from '../data/news.ts';

export const winterShippingNewsId = '2026-winter-shipping';

export function homeNewsItems(items: NewsItem[]): NewsItem[] {
  return items.filter((item) => item.id !== winterShippingNewsId).slice(0, 2);
}
