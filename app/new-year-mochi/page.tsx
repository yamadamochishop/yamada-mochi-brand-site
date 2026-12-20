import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { WinterNotice } from '@/components/WinterNotice';
import { frozenStorageNote, setLineup, slicesPerBag, products } from '@/data/catalog';
import { site } from '@/data/site';
import { winterShippingNewsId } from '@/lib/home-news';
import { absoluteUrl, breadcrumbJsonLd, pageOpenGraph } from '@/lib/seo';

const path = '/new-year-mochi';
const title = 'お正月のお餅の選び方｜お雑煮に合う切り餅・枚数の目安と冷凍保存';
const description =
  'お雑煮には白もちと昆布餅、どちらを選ぶ？ 飛騨高山の山田もち店が、三が日に必要な切り餅の枚数と袋数の計算例、常温便と冷凍便の選び方、余ったお餅の楽しみ方をご紹介します。';
const image = '/images/web-plain-yakimochi.webp';
const imageAlt = '小皿の醤油とともに器に盛った山田もち店の切り餅';
const heading = 'font-serifjp text-2xl leading-relaxed tracking-[0.06em] md:text-3xl';
const link = 'text-green underline decoration-green/50 underline-offset-[6px] hover:text-brown';
const examples = [2, 4, 6];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ title: title + '｜' + site.name, description, path, image, imageAlt }),
};

export default function NewYearMochiPage() {
  return (
    <main className="ym-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'ホーム', path: '/' },
          { name: 'お正月のお餅の選び方', path },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          description,
          url: absoluteUrl(path),
          inLanguage: 'ja',
          image: absoluteUrl(image),
          isPartOf: { '@id': absoluteUrl('/#website') },
          author: { '@id': absoluteUrl('/#organization') },
        }}
      />
      <article className="ym-container pb-24 pt-10 md:pt-16">
        <header className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <p className="mb-5 text-xs tracking-brand text-brown/85">飛騨高山　山田もち店</p>
            <h1 className="font-serifjp text-3xl leading-relaxed tracking-[0.1em] md:text-4xl xl:text-5xl">
              お正月のお餅の選び方
            </h1>
            <p className="mt-6 leading-8 text-sumi/80">
              いつものお雑煮には、だしの味を引き立てる白もちを。二日目の朝は、焼いた昆布餅に薄めの鰹だしを注いでみませんか。山田もち店の白もちは、飛騨高山で私たちが育てたもち米「たかやまもち」だけで作っています。
            </p>
            <nav aria-label="目次" className="mt-5 flex flex-wrap gap-x-5 text-sm">
              {[
                ['ozoni', '味を選ぶ'],
                ['amount', '枚数を計算する'],
                ['delivery', '保存と発送'],
              ].map(([id, label]) => (
                <a key={id} className={link + ' inline-flex min-h-11 items-center'} href={'#' + id}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden md:aspect-[5/4]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1280px) 560px, (min-width: 768px) 46vw, 100vw"
              priority
              className="object-cover"
            />
          </div>
        </header>
        <div className="mx-auto max-w-3xl leading-8 text-sumi/85">
          <section id="ozoni" className="mt-14 border-t border-sumi/20 pt-10 md:mt-20">
            <h2 className={heading}>お雑煮には、どんなお餅が合いますか？</h2>
            <dl className="mt-6 space-y-6">
              <div>
                <dt className="font-serifjp text-xl">
                  <Link className={link} href="/products/plain">
                    白もち（プレーン）
                  </Link>
                </dt>
                <dd className="mt-2">
                  原材料はもち米だけ。ご家庭のだしや具材の風味をそのまま楽しみたいときにおすすめです。表面を香ばしく焼いてからお椀へ。噛むほどにお米の甘みが広がります。
                </dd>
              </div>
              <div>
                <dt className="font-serifjp text-xl">
                  <Link className={link} href="/products/kombu">
                    昆布餅
                  </Link>
                </dt>
                <dd className="mt-2">
                  昆布と塩を練り込んだ切り餅です。昆布の旨みを楽しめるよう、鰹だしは薄めに。ひと椀で合わせだしのような味わいになります。
                </dd>
              </div>
            </dl>
            <Link className={link + ' mt-4 inline-block'} href="/recipes/kombu-mochi-ozoni-fu">
              昆布餅のお雑煮風の作り方を見る
            </Link>
          </section>
          <section id="amount" className="mt-12 border-t border-sumi/20 pt-10">
            <h2 className={heading}>三が日のお餅は何袋必要ですか？</h2>
            <p className="mt-5">
              人数に、ひとりが一度に食べる枚数と食べる回数を掛けます。たとえば4人で元日から3日まで毎朝1枚ずつ食べるなら、4人
              × 1枚 × 3回で12枚。山田もち店の{slicesPerBag}枚入りなら{Math.ceil(12 / slicesPerBag)}
              袋です。
            </p>
            <table className="my-6 w-full text-center text-sm tabular-nums md:text-base">
              <caption className="pb-3 text-left text-sm">
                三が日の朝にひとり1枚ずつ食べる場合（1袋200g・{slicesPerBag}枚入り）
              </caption>
              <thead className="bg-[#ede7dc]">
                <tr>
                  {['人数', '合計枚数', '用意する袋数'].map((t) => (
                    <th key={t} scope="col" className="py-3 font-medium">
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {examples.map((n) => (
                  <tr key={n} className="border-b border-sumi/15">
                    <th className="py-3 font-medium" scope="row">
                      {n}人
                    </th>
                    <td>{n * 3}枚</td>
                    <td>{Math.ceil((n * 3) / slicesPerBag)}袋</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              お雑煮の分だけなら、
              <Link className={link} href="/products#singles">
                好きな味の単品
              </Link>
              を必要な袋数だけ。朝はお雑煮、おやつには草餅のぜんざいと、食べ方を変えて楽しむなら、6種類の食べ比べセットもあります。
            </p>
            <div className="mt-6 bg-[#f1ece3] px-5 py-6 md:px-8">
              <h3 className="font-serifjp text-xl">切り餅6種類の食べ比べセット</h3>
              <p className="mt-3 text-sm">
                {products.map((product) => product.name).join('、')}
                を各1袋または各2袋ずつ詰め合わせます。
              </p>
              <ul className="my-4 space-y-2 border-y border-sumi/15 py-4 text-sm">
                {setLineup.map((s) => (
                  <li key={s.bags}>
                    <strong>
                      {s.bags}袋・計{s.bags * slicesPerBag}枚
                    </strong>
                    　ご自宅用 {s.homePrice} ／ 贈りもの用 {s.gift.price}
                  </li>
                ))}
              </ul>
              <p className="text-sm">送料別。贈りもの用はギフト箱入りで、熨斗に対応しています。</p>
              <Link className={link + ' mt-2 inline-flex min-h-11 items-center text-sm'} href="#delivery">
                常温便・冷凍便と年末年始の発送案内を確認
              </Link>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link className="ym-btn ym-btn-primary" href="/products#sets">
                  食べ比べセットを見る
                </Link>
                <Link className="ym-btn ym-btn-quiet" href="/gift">
                  贈りものを選ぶ
                </Link>
              </div>
            </div>
          </section>
          <section id="delivery" className="mt-12 border-t border-sumi/20 pt-10">
            <h2 className={heading}>早めに用意するなら、常温便と冷凍便のどちら？</h2>
            <p className="mt-5">
              山田もち店の常温の切り餅は、製造日から8日が賞味期限です。お正月まで日数があるときは、冷凍便の食べ比べセットがおすすめです。
            </p>
            <p className="mt-3">冷凍便で届いた食べ比べセットは、{frozenStorageNote}</p>
            <p className="my-5">
              年末年始は通常と発送日程が異なります。年内発送分の受付締切は、年内の到着を保証するものではありません。
              <Link className={link} href="/news">
                お知らせ一覧で該当する年の発送予定をご確認ください。
              </Link>
            </p>
            <WinterNotice detailHref={`/news#${winterShippingNewsId}`} />
          </section>
          <section className="mt-12 border-t border-sumi/20 pt-10">
            <h2 className={heading}>お正月に余ったお餅の楽しみ方</h2>
            <p className="mt-5">
              白もちには甘辛い砂糖醤油を絡めて、焼き海苔をひと巻き。草餅は、よもぎの香りを生かして温かいぜんざいにどうぞ。
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link className={link} href="/recipes/mochi-yakikata#frozen">
                  冷凍したお餅の解凍と焼き方
                </Link>
              </li>
              <li>
                <Link className={link} href="/recipes/isobeyaki">
                  砂糖醤油で作る磯辺焼き
                </Link>
              </li>
              <li>
                <Link className={link} href="/recipes/yomogi-mochi-zenzai">
                  草餅のぜんざい
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
