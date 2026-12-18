import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { SeasonalPage } from '@/components/seasonal/SeasonalPage';
import { seasonalProducts } from '@/data/seasonal-products';
import { breadcrumbJsonLd, pageOpenGraph, simpleItemListJsonLd } from '@/lib/seo';

const title = '飛騨高山・陣屋前朝市の季節のお品書き｜大福・パイ・餅・漬物';
const seasonalPhoto = seasonalProducts.find((product) => product.slug === 'shine-muscat-daifuku')
  ?.images[0];
const description =
  '陣屋前朝市の山田もち店に、どの季節にどんなお菓子が並ぶのか。苺大福や飛騨リンゴのアップルパイ、新草餅、漬物など、販売時期の目安を月ごとにご紹介します。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/seasonal' },
  openGraph: pageOpenGraph({
    title: `${title}｜山田もち店`,
    description,
    path: '/seasonal',
    image: seasonalPhoto?.src,
    imageAlt: seasonalPhoto?.alt,
  }),
};

export default function SeasonalListPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'ホーム', path: '/' },
          { name: '季節の商品', path: '/seasonal' },
        ])}
      />
      <JsonLd
        data={simpleItemListJsonLd(
          '山田もち店 季節の商品',
          seasonalProducts.map((product) => product.name),
        )}
      />
      <SeasonalPage />
    </>
  );
}
