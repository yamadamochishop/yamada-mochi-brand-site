import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { currentIndexablePaths } from '@/lib/current-urls';

export default function sitemap(): MetadataRoute.Sitemap {
  // ページ単位の実質更新日がないため、ビルド日時を lastmod に使わない。

  return currentIndexablePaths.map((path) => ({
    url: `${site.siteUrl}${path === '/' ? '' : path}`,
    changeFrequency: path.startsWith('/products') ? 'monthly' : 'weekly',
    priority: path === '/' ? 1 : path.startsWith('/products') ? 0.8 : 0.7,
  }));
}
