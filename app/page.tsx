import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/AppLink';
import { ScrollHero } from '@/components/ScrollHero';
import { honokaName, honokaNotice } from '@/data/honoka';
import styles from './home.module.css';
import { SectionHeading } from '@/components/SectionHeading';
import { TrackedLink } from '@/components/TrackedLink';
import { RecipeGuideLinks } from '@/components/recipe/RecipeGuideLinks';
import { OnlineShopLinks } from '@/components/OnlineShopLinks';
import { WinterNotice } from '@/components/WinterNotice';
import { sixFlavorGift, setLineup } from '@/data/catalog';
import { news } from '@/data/news';
import { voices } from '@/data/voices';
import { getRecipeGuides } from '@/lib/recipe-page';
import { homeNewsItems, winterShippingNewsId } from '@/lib/home-news';

// layoutのtitle templateを通すと「｜山田もち店」が二重になるため、absoluteで指定する。
export const metadata: Metadata = {
  title: { absolute: '山田もち店｜飛騨高山・陣屋前朝市の切り餅と通販' },
  description:
    '飛騨高山で自家栽培したもち米「たかやまもち」100％の切り餅。陣屋前朝市と通販でお届けしています。お餅のおいしい焼き方や磯辺焼きなどのレシピもご紹介します。',
  alternates: { canonical: '/' },
};

const primaryCta = 'ym-btn ym-btn-primary';
const quietCta = 'ym-btn ym-btn-quiet';

export default function HomePage() {
  const recipeGuides = getRecipeGuides();

  return (
    <main className="ym-page ym-home">
      <ScrollHero
        variant="mochi"
        next="#selection"
        slides={[
          { src: '/images/latest-sixset-hero.webp', alt: '六種の切り餅の贈答箱' },
          { src: '/images/latest-sixset-hands.webp', alt: '両手で手渡す切り餅' },
          { src: '/images/latest-sixset-table.webp', alt: '木の板に並ぶ六種の切り餅' },
        ]}
      >
        <div className={styles.intro}>
          <div className={styles.poem}>
            <p>飛騨高山　陣屋前朝市</p>
            <h1>
              飛騨の実りを、
              <br />
              大切な人へ。<span className="sr-only">山田もち店の切り餅</span>
            </h1>
          </div>
          <nav className={styles.destinations} aria-label="切り餅の通販と朝市">
            <TrackedLink
              href="/products"
              event="hero_products_click"
              className={styles.destination}
            >
              お餅を取り寄せる
            </TrackedLink>
            <TrackedLink href="/gift" event="hero_gift_click" className={styles.destination}>
              贈り物を選ぶ
            </TrackedLink>
            <TrackedLink href="/market" event="hero_market_click" className={styles.destination}>
              陣屋前朝市へ行く
            </TrackedLink>
          </nav>
        </div>
      </ScrollHero>
      <section id="selection" aria-label="お餅とお菓子" className={styles.selection}>
        <Link href="/products" prefetch={false}>
          <span className={styles.thumbnail}>
            <Image
              src="/images/latest-six-flavors-dark.webp"
              fill
              alt=""
              sizes="(min-width:961px) 19vw, 37vw"
            />
          </span>
          <div>
            <small>KIRIMOCHI</small>
            <h2>六種の切り餅</h2>
            <p>
              飛騨高山で育てたもち米を、
              <br />
              家族で六つの味に仕立てました。
            </p>
            <span className={styles.arrow}>お餅を選ぶ</span>
          </div>
        </Link>
        <Link href="/honoka" prefetch={false}>
          <span className={styles.thumbnail}>
            <Image
              src="/images/shop-applepie-daifuku-set.jpg"
              fill
              alt=""
              sizes="(min-width:961px) 19vw, 37vw"
            />
          </span>
          <div>
            <small>HONOKA</small>
            <h2>{honokaName}のお菓子</h2>
            <p>アップルパイと、季節の大福。</p>
            <strong>{honokaNotice}</strong>
            <span className={styles.arrow}>お菓子を見る</span>
          </div>
        </Link>
      </section>
      <section
        aria-labelledby="home-news-title"
        className="border-y border-sumi/10 bg-[#f6f2ea] py-10 md:py-12"
      >
        <div className="ym-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-brand text-brown/85">LATEST NEWS</p>
              <h2 id="home-news-title" className="mt-2 font-serifjp text-2xl tracking-[0.1em]">
                山田もち店からのお知らせ
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex min-h-11 items-center text-sm text-green underline underline-offset-8 transition-colors hover:text-sumi focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sumi"
            >
              お知らせ一覧を見る →
            </Link>
          </div>
          <WinterNotice
            headingLevel={3}
            detailHref={`/news#${winterShippingNewsId}`}
            spacingClassName="mt-6"
          />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {homeNewsItems(news).map((item) => (
              <article
                key={item.id}
                className="border-t border-sumi/20 px-1 py-5 transition-colors hover:border-brown/40 md:px-6"
              >
                <time
                  dateTime={item.date.replaceAll('.', '-')}
                  className="text-xs tracking-[0.12em] text-sumi/60"
                >
                  {item.date}
                </time>
                <h3 className="mt-3 font-serifjp text-base leading-7 tracking-[0.04em]">
                  <Link
                    href={`/news#${item.id}`}
                    className="group inline-flex min-h-11 items-center gap-3 text-sumi transition-colors hover:text-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sumi"
                  >
                    {item.title}
                    <span
                      aria-hidden="true"
                      className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="popular" className="bg-[#efe9dc] py-20 md:py-28">
        <div className="ym-container grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/latest-six-flavors-light.webp"
              alt="山田もち店の切り餅6種類"
              fill
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-brand text-brown/85">SIX FLAVORS</p>
            <h2 className="mt-4 font-serifjp text-3xl leading-relaxed tracking-[0.1em] md:text-5xl">
              6種類食べ比べセット
            </h2>
            <p className="mt-6 leading-8 text-sumi/70">
              六つの味を一袋ずつ。飛騨高山で出会った味わいを、ご自宅や贈り物で楽しめるセットです。
            </p>
            <p className="mt-5 text-lg">
              ご自宅用6袋 {setLineup[0].homePrice}
              <br />
              贈りもの用6袋 {sixFlavorGift.price}
            </p>
            <p className="mt-3 text-sm leading-7 text-sumi/70">
              常温便・冷凍便をお選びいただけます（送料別）。ご自宅用は配送用段ボール、贈りもの用はギフト箱・熨斗対応。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products#set-6" className={quietCta}>
                常温便・冷凍便を選ぶ
              </Link>
              <TrackedLink
                href={sixFlavorGift.baseUrl}
                event="top_cta_click"
                external
                className={primaryCta}
              >
                常温6袋ギフトを購入
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      <section className="ym-container py-20 text-center md:py-28">
        <p className="text-xs tracking-brand text-brown/85">OUR STORY</p>
        <h2 className="mt-5 font-serifjp text-4xl tracking-[0.14em] md:text-6xl">
          <span className="ym-phrase">思い出に残る</span>
          <span className="ym-phrase">お餅を。</span>
        </h2>
        <p className="mx-auto mt-8 max-w-3xl leading-9 text-sumi/70">
          飛騨高山で自家栽培したもち米を使い、家族でつくる山田もち店。陣屋前朝市で生まれる出会いとともに、お餅を届けています。
        </p>
        <Link href="/brand-story" className={`${quietCta} mt-8`}>
          ブランドストーリー
        </Link>
      </section>

      <section aria-labelledby="home-recipes" className="bg-[#f1ece3] py-20 md:py-28">
        <div className="ym-container">
          <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs tracking-brand text-brown/85">HOW TO ENJOY</p>
              <h2
                id="home-recipes"
                className="mt-4 font-serifjp text-3xl leading-relaxed tracking-[0.12em] md:text-5xl"
              >
                お餅を、
                <br className="md:hidden" />
                もっとおいしく。
              </h2>
              <p className="mt-6 leading-8 text-sumi/70">
                焼き方を少し変えるだけで、お餅の香ばしさもやわらかさも変わります。まずは基本の焼き方と、定番の磯辺焼きから。
              </p>
            </div>
            <Link
              href="/recipes"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-sm tracking-[0.1em] text-green underline underline-offset-8 transition hover:text-sumi focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sumi md:self-auto"
            >
              レシピをすべて見る
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <RecipeGuideLinks guides={recipeGuides} />
          <div className="mt-4 flex flex-wrap gap-x-6 text-sm leading-7 text-green">
            <Link
              href="/new-year-mochi"
              prefetch={false}
              className="inline-flex min-h-11 items-center underline underline-offset-8"
            >
              お正月の切り餅の選び方と枚数の目安
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#2d241e] py-20 text-base md:py-28">
        <div className="ym-container grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src="/images/latest-morning-market.webp"
              alt="人々が行き交う飛騨高山の陣屋前朝市"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-brand text-base/70">MORNING MARKET</p>
            <h2 className="mt-4 font-serifjp text-3xl leading-relaxed tracking-[0.12em] md:text-5xl">
              朝市で出会う、
              <br />
              飛騨高山の味。
            </h2>
            <p className="mt-6 leading-8 text-base/80">
              旅の朝に交わす言葉や、手から手へ渡す時間。山田もち店の原点は、陣屋前朝市にあります。
            </p>
            <Link href="/market" className="ym-btn ym-btn-on-dark mt-8">
              営業時間と地図を見る
            </Link>
          </div>
        </div>
      </section>

      <section className="ym-container py-20 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-brand text-brown/85">GIFT</p>
            <h2 className="mt-4 font-serifjp text-3xl leading-relaxed tracking-[0.12em] md:text-5xl">
              大切な人にも、
              <br />
              旅の思い出を。
            </h2>
            <p className="mt-6 leading-8 text-sumi/70">
              贈り物、お中元、お歳暮、お祝いに。六種類の切り餅をギフト箱に詰めてお届けします。熨斗にも対応しています。
            </p>
            <TrackedLink href="/gift" event="gift_cta_click" className={`${primaryCta} mt-8`}>
              ギフトを見る
            </TrackedLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/web-sixset-gifting.webp"
              alt="飛騨高山の切り餅ギフトを贈る様子"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-kinari py-20 md:py-28">
        <div className="ym-container">
          <SectionHeading eyebrow="CUSTOMER VOICES" title="お客様からいただいた言葉" />
          <div className="grid gap-5 md:grid-cols-2">
            {voices.map((voice) => (
              <blockquote key={voice.title} className="border border-brown/15 bg-base p-7 md:p-9">
                <p className="font-serifjp text-xl leading-9 tracking-[0.06em]">
                  「{voice.title}」
                </p>
                <p className="mt-5 leading-8 text-sumi/70">{voice.body}</p>
                <footer className="mt-5 text-sm text-sumi/70">— {voice.source}</footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/voices" className={quietCta}>
              お客様の声を見る
            </Link>
          </div>
        </div>
      </section>

      <section data-purchase-area className="bg-[#221c18] px-5 py-24 text-base md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs tracking-brand text-base/70">ONLINE SHOP</p>
          <h2 className="mt-5 font-serifjp text-3xl leading-relaxed tracking-[0.12em] md:text-5xl">
            飛騨高山から、
            <br />
            思い出に残るお餅をお届けします。
          </h2>
          <OnlineShopLinks />
          <Link href="/products" className="ym-btn ym-btn-on-dark mt-6">
            商品一覧を見る
          </Link>
        </div>
      </section>
    </main>
  );
}
