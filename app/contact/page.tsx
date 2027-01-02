import type { Metadata } from 'next';
import Link from '@/components/AppLink';
import { SectionHeading } from '@/components/SectionHeading';
import { site } from '@/data/site';
import { pageOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description:
    '山田もち店へのお問い合わせページです。商品、ギフト、朝市での販売についてお気軽にご連絡ください。',
  openGraph: pageOpenGraph({
    title: 'お問い合わせ｜山田もち店',
    description:
      '山田もち店へのお問い合わせページです。商品、ギフト、朝市での販売についてお気軽にご連絡ください。',
    path: '/contact',
  }),
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="ym-page">
      <section className="ym-container py-20 md:py-28">
        <SectionHeading eyebrow="CONTACT" title="お問い合わせ" as="h1" />
        <div className="mx-auto mt-14 max-w-3xl border border-sumi/10 bg-white/35 p-8 md:p-12">
          <p className="leading-9 text-sumi/65">
            商品やご注文に関するご質問は、お問い合わせ窓口またはオンラインショップをご利用ください。
            配送・返品・お支払いなどのご注文に関する詳細は、オンラインショップの商品ページおよび特定商取引法に基づく表記をご確認ください。
          </p>
          <dl className="mt-10 divide-y divide-sumi/10 border-y border-sumi/10">
            <div className="grid gap-2 py-5 md:grid-cols-[9rem_1fr]">
              <dt className="text-sm tracking-[0.12em] text-sumi/65">TEL</dt>
              <dd>
                <a
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline md:min-h-0"
                  href={`tel:${site.tel.replace(/-/g, '')}`}
                >
                  {site.tel}
                </a>
              </dd>
            </div>
            <div className="grid gap-2 py-5 md:grid-cols-[9rem_1fr]">
              <dt className="text-sm tracking-[0.12em] text-sumi/65">MAIL</dt>
              <dd>
                <a className="underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-2 py-5 md:grid-cols-[9rem_1fr]">
              <dt className="text-sm tracking-[0.12em] text-sumi/65">ADDRESS</dt>
              <dd>{site.address}</dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {site.googleFormUrl && (
              <a
                className="ym-btn ym-btn-primary min-h-14 px-8 tracking-[0.12em]"
                href={site.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                お問い合わせフォームへ
              </a>
            )}
            <Link className="ym-btn ym-btn-quiet min-h-14 px-8 tracking-[0.12em]" href="/faq">
              よくある質問を見る
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
