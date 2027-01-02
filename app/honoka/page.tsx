import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/AppLink';
import { ArrowDown, ArrowRight, ArrowUpRight, ShoppingBag, Wheat } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { TrackedBaseLink } from '@/components/TrackedBaseLink';
import { ScrollHero } from '@/components/ScrollHero';
import { honokaName, honokaNotice, honokaSlides, honokaSweets } from '@/data/honoka';
import { site } from '@/data/site';
import { breadcrumbJsonLd, pageOpenGraph } from '@/lib/seo';

import styles from './honoka.module.css';

const title = `${honokaName}｜飛騨高山の紅玉アップルパイと試作中のクッキーサンド`;
const shareImage = honokaSlides[0];
const description = `飛騨高山・山田もち店の「${honokaName}（ほのか）」。${honokaNotice}陣屋前朝市のりんご農家さんとの会話から生まれた、紅玉を皮ごと煮込んだアップルパイと、試作中の玄米粉のクッキーサンド、朝市限定のフルーツ大福をご紹介します。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/honoka' },
  openGraph: pageOpenGraph({
    title,
    description,
    path: '/honoka',
    image: shareImage.src,
    imageAlt: shareImage.alt,
  }),
  twitter: {
    card: 'summary',
    title,
    description,
    images: [{ url: shareImage.src, alt: shareImage.alt }],
  },
};

export default function HonokaPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'ホーム', path: '/' },
          { name: honokaName, path: '/honoka' },
        ])}
      />
      <ScrollHero variant="honoka" next="#story" slides={honokaSlides}>
        <div className={styles.heroCopy}>
          <h1 className={styles.brand}>
            {honokaName} <span>HONOKA</span>
          </h1>
          <p className={styles.headline}>
            おいしさの先に、
            <br />
            誰かがいる。
          </p>
          <p className={styles.intro}>
            飛騨高山、山田もち店から。
            <br />
            餅屋がつくる、季節のお菓子です。
          </p>
          <p className={styles.notice}>{honokaNotice}</p>
          <a className={styles.more} href="#story">
            穂ノ菓のはじまりを読む <ArrowDown size={17} strokeWidth={1.25} aria-hidden="true" />
          </a>
        </div>
      </ScrollHero>

      <section id="story" className={styles.story} aria-labelledby="story-heading">
        <div className={styles.storyInner}>
          <div className={styles.storyOpening}>
            <p className={styles.kicker}>
              <Wheat size={22} strokeWidth={1.25} aria-hidden="true" />
              穂ノ菓のはじまり
            </p>
            <h2 id="story-heading" className={styles.heading}>
              家族がくれた、
              <br />
              「おいしい」のひと言。
            </h2>
            <p className={styles.storyText}>
              山田もち店の三代目・山田裕紀が、初めてチャーハンを作ったのは小学二年生のころ。田んぼと朝市の仕事から帰ってきた家族が、「おいしい」と喜んでくれた。そのうれしさが、料理人を目指すきっかけになりました。
            </p>
          </div>
          <figure className={styles.portraits}>
            <Image
              src="/images/chef-era-yamada-yuki.jpg"
              alt="料理人時代の山田裕紀"
              width={568}
              height={918}
              sizes="(min-width: 768px) 23vw, 49vw"
            />
            <Image
              src="/images/yamada-yuki-working-applepie.jpg"
              alt="山田もち店で焼き上がったアップルパイを手にする三代目"
              width={700}
              height={230}
              sizes="(min-width: 768px) 44vw, 92vw"
            />
            <figcaption>料理人時代と、飛騨高山でパイを焼く三代目</figcaption>
          </figure>
          <div className={styles.storyReturn}>
            <h3>名古屋から、飛騨高山へ。</h3>
            <p className={styles.storyText}>
              名古屋で料理を学び、ビストロの料理長も務めた十二年間。2020年に高山へ戻り、家族と一緒に田んぼに入り、餅をつき、陣屋前朝市に立つようになりました。
            </p>
            <p className={styles.storyText}>
              {site.founded}
              の山田もち店で、祖父と父が守ってきた餅づくり。その手仕事を、今度はお菓子に生かしたい。そうして三代目が始めたのが、穂ノ菓（ほのか）です。
            </p>
          </div>
          <dl className={styles.nameStory} aria-label="穂ノ菓の名前に込めたもの">
            <div>
              <dt>穂</dt>
              <dd>家族の田んぼ</dd>
            </div>
            <div>
              <dt>ノ</dt>
              <dd>人と人とのつながり</dd>
            </div>
            <div>
              <dt>菓</dt>
              <dd>新しいお菓子への挑戦</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="sweets" className={styles.products} aria-labelledby="sweets-heading">
        <h2 id="sweets-heading" className={styles.sectionTitle}>
          穂ノ菓のお菓子
        </h2>
        <div>
          {honokaSweets.map((sweet) => (
            <article id={sweet.slug} key={sweet.slug} className={styles.product}>
              <figure className={styles.productPhoto}>
                <div className={styles.whole}>
                  <Image
                    src={sweet.photo.src}
                    alt={sweet.photo.alt}
                    fill
                    sizes="(min-width: 768px) 55vw, 90vw"
                    className="object-cover"
                  />
                </div>
                {sweet.detailPhoto && (
                  <div className={styles.detail}>
                    <Image
                      src={sweet.detailPhoto.src}
                      alt={sweet.detailPhoto.alt}
                      fill
                      sizes="(min-width: 768px) 24vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                )}
                {sweet.photo.caption && (
                  <figcaption className={styles.photoLabel}>{sweet.photo.caption}</figcaption>
                )}
              </figure>
              <div>
                <h3 className={styles.productName}>{sweet.name}</h3>
                <p className={styles.productHeadline}>{sweet.headline}</p>
                {sweet.story.map((paragraph) => (
                  <p className={styles.description} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {sweet.purchaseUrl ? (
                  <TrackedBaseLink
                    href={sweet.purchaseUrl}
                    placement="product_card"
                    className={styles.button}
                  >
                    {sweet.name}を注文する <ArrowUpRight size={17} aria-hidden="true" />
                  </TrackedBaseLink>
                ) : (
                  <p className={styles.status}>
                    {sweet.slug === 'cookie-sandwich'
                      ? '商品化に向けて準備中です。'
                      : 'オンライン販売は、現在準備中です。'}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <aside id="market" className={styles.market}>
          <div>
            <small>JINYA MORNING MARKET</small>
            <h2>季節のフルーツ大福</h2>
            <p>
              苺やシャインマスカットを、やわらかな餅で包んで。季節ごとに果物が変わる、陣屋前朝市限定のお菓子です。
            </p>
            <Link href="/seasonal#annual-flow-title" className={styles.more}>
              季節のお品書き <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/market" className={styles.more}>
              朝市の場所・営業時間 <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <Image
            src="/images/shop-strawberry-daifuku-cut.jpg"
            width={700}
            height={466}
            sizes="(min-width:768px) 46vw, 90vw"
            alt="苺を包んだ大福の断面"
          />
        </aside>
      </section>
      <section className={styles.shop} data-purchase-area>
        <div>
          <ShoppingBag size={23} strokeWidth={1.3} aria-hidden="true" />
          <h2 className={styles.shopTitle}>
            山田もち店の
            <br />
            オンラインショップ
          </h2>
        </div>
        <TrackedBaseLink href={site.baseUrl} placement="online_shop" className={styles.shopButton}>
          切り餅のお店を見る <ArrowUpRight size={18} aria-hidden="true" />
        </TrackedBaseLink>
      </section>
    </main>
  );
}
