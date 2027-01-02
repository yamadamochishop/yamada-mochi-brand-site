import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/AppLink';
import { ArticlePurchaseCTA } from '@/components/ArticlePurchaseCTA';
import { site } from '@/data/site';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageOpenGraph } from '@/lib/seo';

const marketDescription = `飛騨高山・陣屋前朝市で山田もち店の切り餅をお求めいただけます。営業時間は${site.market.hours}。${site.market.access}天候・都合により休業する場合があります。`;

export const metadata: Metadata = {
  title: '飛騨高山・陣屋前朝市の営業時間とアクセス',
  description: marketDescription,
  openGraph: pageOpenGraph({
    title: '飛騨高山・陣屋前朝市の営業時間とアクセス｜山田もち店',
    description: marketDescription,
    path: '/market',
    image: '/images/latest-morning-market.webp',
    imageAlt: '人々が行き交う飛騨高山の陣屋前朝市',
  }),
  alternates: {
    canonical: '/market',
  },
};

export default function MarketPage() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.market.mapQuery)}`;
  return (
    <main className="ym-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'ホーム', path: '/' },
          { name: '陣屋前朝市', path: '/market' },
        ])}
      />
      <section className="ym-container py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src="/images/latest-morning-market.webp"
              alt="人々が行き交う飛騨高山の陣屋前朝市"
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div>
            <p className="mb-6 text-xs tracking-brand text-brown/85">MORNING MARKET</p>
            <h1 className="font-serifjp text-4xl leading-relaxed tracking-[0.14em] md:text-6xl">
              飛騨高山を感じる、
              <br />
              朝の場所。
            </h1>
            <p className="mt-8 leading-9 text-sumi/70">
              山田もち店の原点は、飛騨高山・陣屋前朝市です。約50年、旅の途中に立ち寄る方や地域の方を迎えながら、お餅を届けてきました。同じ朝市のりんご農家さんとの出会いから、
              <Link
                href="/honoka#apple-pie"
                prefetch={false}
                className="text-brown underline underline-offset-4"
              >
                穂ノ菓の紅玉アップルパイ
              </Link>
              が生まれました。
            </p>
          </div>
        </div>
        <dl className="mt-16 grid gap-4 border-y border-sumi/10 py-8 md:grid-cols-2">
          {[
            ['営業時間', site.market.hours],
            ['営業期間', site.market.season],
            ['アクセス', site.market.access],
            ['駐車場', site.market.parking],
          ].map(([label, value]) => (
            <div key={label} className="border-b border-sumi/10 py-5 md:border-b-0">
              <dt className="text-xs tracking-brand text-sumi/65">{label}</dt>
              <dd className="mt-3 leading-8 text-sumi/70">{value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center underline underline-offset-8 transition hover:text-brown"
        >
          Google Mapで見る
        </a>
        <div className="relative mt-16 aspect-[4/3] overflow-hidden md:aspect-[16/7]">
          <Image
            src="/images/latest-hida-street.webp"
            alt="夕暮れの飛騨高山の古い町並み"
            fill
            sizes="(min-width: 768px) 1200px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </section>
      <ArticlePurchaseCTA message="朝市でお届けしているお餅を、全国へお届けしています。" />
    </main>
  );
}
