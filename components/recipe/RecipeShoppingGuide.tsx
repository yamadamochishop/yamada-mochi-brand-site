import Image from 'next/image';
import type { Product } from '@/data/catalog';
import { RecipeProductLink } from './RecipeProductLink';
import { TrackedRecipeLink } from './TrackedRecipeLink';

const linkClass =
  'flex min-h-12 items-center justify-between gap-2 border-t border-brown/25 text-sm text-green transition-colors hover:text-brown hover:underline underline-offset-4';

export function RecipeShoppingGuide({
  recipeSlug,
  products,
}: {
  recipeSlug: string;
  products: Product[];
}) {
  const allFlavors = recipeSlug === 'mochi-yakikata';
  if (!allFlavors && recipeSlug !== 'isobeyaki') return null;
  const plain = products.find((product) => product.slug === 'plain');
  if (!plain) return null;

  return (
    <aside
      aria-labelledby="recipe-shopping"
      data-purchase-area
      className="mt-12 grid items-center gap-5 bg-[#efe9dc] p-5 sm:grid-cols-[2fr_3fr] sm:gap-8 sm:p-8"
    >
      <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[4/3]">
        <Image
          src={
            allFlavors
              ? '/images/latest-six-flavors-light.webp'
              : '/images/web-plain-yakimochi.webp'
          }
          alt={allFlavors ? '山田もち店の切り餅6種類' : '小皿の醤油を添えた焼きたての白もち'}
          fill
          sizes="(min-width: 640px) 260px, 90vw"
          className={allFlavors ? 'object-cover' : 'object-cover object-bottom'}
        />
      </div>
      <div>
        <h2 id="recipe-shopping" className="font-serifjp text-xl leading-relaxed tracking-[0.06em]">
          {allFlavors ? '飛騨高山から、六つの味' : '磯辺焼きに合う白もち'}
        </h2>
        <p className="mb-4 mt-2 text-sm leading-7 text-sumi/80">
          {allFlavors
            ? '焼くと香ばしい三色豆餅に、よもぎが香る草餅。飛騨高山で育てたもち米を、家族で六つの味に仕立てました。'
            : '甘辛い砂糖醤油を絡める前に、まずは焼きたてをひと口。自家栽培のもち米「たかやまもち」の甘みが広がります。'}
        </p>
        {allFlavors ? (
          <TrackedRecipeLink
            href="/products#singles"
            tracking={{ recipeSlug, linkType: 'products_list', placement: 'shopping_guide' }}
            className={linkClass}
          >
            通販で六種の切り餅を選ぶ <span aria-hidden="true">→</span>
          </TrackedRecipeLink>
        ) : (
          <RecipeProductLink
            recipeSlug={recipeSlug}
            productSlug={plain.slug}
            placement="recipe_shopping_guide"
            className={linkClass}
          >
            白もちの通販を見る <span aria-hidden="true">→</span>
          </RecipeProductLink>
        )}
        <TrackedRecipeLink
          href="/market"
          tracking={{ recipeSlug, linkType: 'market', placement: 'shopping_guide' }}
          className={linkClass}
        >
          陣屋前朝市の営業時間と地図 <span aria-hidden="true">→</span>
        </TrackedRecipeLink>
      </div>
    </aside>
  );
}
