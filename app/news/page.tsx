import type { Metadata } from 'next';
import Link from '@/components/AppLink';
import { SectionHeading } from '@/components/SectionHeading';
import { news } from '@/data/news';
import { WinterNewsArticle } from '@/components/WinterNotice';
import { winterCampaign } from '@/data/winter-campaign';
import { isCampaignActive } from '@/lib/campaign';
import { winterShippingNewsId } from '@/lib/home-news';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageOpenGraph } from '@/lib/seo';

// ビルドが年末でも、掲載終了後の初期HTMLに発送日程を残さない。
export const dynamic = 'force-dynamic';

const title = '切り餅・ギフト・季節の商品のお知らせ';
const description =
  '飛騨高山の山田もち店から、切り餅セットやギフトセット、季節の商品の販売に関するお知らせをお届けします。';

export const metadata: Metadata = {
  title,
  description,
  openGraph: pageOpenGraph({
    title: title + '｜山田もち店',
    description,
    path: '/news',
  }),
  alternates: {
    canonical: '/news',
  },
};

export default function NewsPage() {
  const showWinterNews = isCampaignActive(winterCampaign, new Date());
  return (
    <main className="ym-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'ホーム', path: '/' },
          { name: 'お知らせ', path: '/news' },
        ])}
      />
      <section className="ym-container py-20 md:py-28">
        <SectionHeading eyebrow="NEWS" title="お知らせ" as="h1" />
        <div className="mx-auto mt-16 max-w-3xl divide-y divide-sumi/10 border-y border-sumi/10">
          {news.map((item) => {
            const isWinter = item.id === winterShippingNewsId;
            if (isWinter && !showWinterNews) return null;
            const article = (
              <article
                id={item.id}
                key={item.id}
                className="grid scroll-mt-28 gap-3 py-7 md:grid-cols-[8rem_1fr]"
              >
                <time
                  dateTime={item.date.replaceAll('.', '-')}
                  className="text-sm tracking-[0.12em] text-sumi/65"
                >
                  {item.date}
                </time>
                <div>
                  <h2 className="font-serifjp text-xl tracking-[0.08em]">{item.title}</h2>
                  <p className="mt-3 leading-8 text-sumi/65">{item.body}</p>
                  {item.details?.length ? (
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-8 text-sumi/65">
                      {item.details.map((detail) => (
                        <li key={detail}>
                          {detail
                            .split(
                              /(\d{4}年\d{1,2}月\d{1,2}日（[日月火水木金土]）|\d{2}:\d{2}（日本時間）)/u,
                            )
                            .map((part, index) => (
                              <span
                                key={index}
                                className={
                                  index % 2 === 1 ? 'inline-block whitespace-nowrap' : undefined
                                }
                              >
                                {part}
                              </span>
                            ))}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.links?.length ? (
                    <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                      {item.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="inline-flex min-h-11 items-center gap-2 text-sm text-green underline underline-offset-8 transition-colors hover:text-sumi focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sumi"
                        >
                          {link.label}
                          <span aria-hidden="true">→</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
            return isWinter ? (
              <WinterNewsArticle key={item.id}>{article}</WinterNewsArticle>
            ) : (
              article
            );
          })}
        </div>
      </section>
    </main>
  );
}
