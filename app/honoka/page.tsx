import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, ShoppingBag, Wheat } from 'lucide-react';
import { TrackedBaseLink } from '@/components/TrackedBaseLink';
import { ScrollHero } from '@/components/ScrollHero';
import { honokaName, honokaNotice, honokaSweets } from '@/data/honoka';
import { site } from '@/data/site';
import { pageOpenGraph } from '@/lib/seo';

import styles from './honoka.module.css';

const title = `${honokaName}のお菓子`;
const description = `山田もち店のお菓子ブランド「${honokaName}」。アップルパイと求肥入りレアチーズクリームのクッキーサンド、陣屋前朝市限定の大福をご案内します。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/honoka' },
  openGraph: pageOpenGraph({
    title,
    description,
    path: '/honoka',
    image: '/images/honoka-logo.webp',
    imageAlt: `${honokaName}の稲穂のロゴ`,
  }),
  twitter: { card: 'summary', title, description, images: ['/images/honoka-logo.webp'] },
};

export default function HonokaPage() {
  const sweets = honokaSweets.map((sweet) => {
    const photo = `/images/honoka-${sweet.slug}.jpg`;
    const hasPhoto = existsSync(join(process.cwd(), 'public', photo));
    return {
      ...sweet,
      image: hasPhoto ? photo : `/images/honoka-${sweet.slug}-concept.webp`,
      isConcept: !hasPhoto,
    };
  });
  const cookie = sweets.find((sweet) => sweet.slug === 'cookie-sandwich')!;
  const applePie = sweets.find((sweet) => sweet.slug === 'apple-pie')!;

  return (
    <main className={styles.page}>
      <ScrollHero
        variant="honoka"
        next="#sweets"
        slides={[
          { src: applePie.image, alt: '焼き色のついたアップルパイ', concept: applePie.isConcept },
          { src: '/images/shop-strawberry-daifuku-cut.jpg', alt: '苺大福の断面' },
          { src: cookie.image, alt: '求肥入りのクッキーサンド', concept: cookie.isConcept },
        ]}
      >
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
          <a className={styles.more} href="#sweets">
            お菓子を見る <ArrowDown size={17} strokeWidth={1.25} aria-hidden="true" />
          </a>
        </div>
      </ScrollHero>
      <section id="sweets" className={styles.products} aria-labelledby="sweets-heading">
        <h2 id="sweets-heading" className={styles.sectionTitle}>
          お菓子のご紹介
        </h2>
        <div>
          {sweets.map((sweet) => (
            <article key={sweet.slug} className={styles.product}>
              <figure className={styles.productPhoto}>
                <Image
                  src={sweet.image}
                  alt={sweet.isConcept ? `${sweet.name}の断面のイメージ` : sweet.name}
                  fill
                  sizes="(min-width: 768px) 55vw, 90vw"
                  className="object-cover"
                />
                {sweet.isConcept && (
                  <figcaption className={styles.photoLabel}>商品イメージ（AI生成）</figcaption>
                )}
              </figure>
              <div>
                <h3 className={styles.productName}>{sweet.name}</h3>
                <p className={styles.description}>{sweet.description}</p>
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
      <section id="story" className={styles.story} aria-labelledby="story-heading">
        <div className={styles.storyInner}>
          <div>
            <Wheat size={27} strokeWidth={1.25} aria-hidden="true" className={styles.wheat} />
            <h2 id="story-heading" className={styles.heading}>
              家族の田んぼから、
              <br />
              穂ノ菓へ。
            </h2>
          </div>
          <div className={styles.storyText}>
            <p>
              飛騨高山で米を育て、餅をつき、陣屋前朝市に立つ。1975年創業の山田もち店が、家族で続けてきた仕事です。
            </p>
            <p>
              名古屋で料理を学んだ三代目が、その餅づくりの技をお菓子に生かしたいと始めたのが、穂ノ菓（ほのか）です。
            </p>
          </div>
          <dl className={styles.nameStory}>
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
