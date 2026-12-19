import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FEATURED_RECIPE_COUNT,
  filterRecipeList,
  getComparablePopularitySnapshot,
  getFeaturedRecipes,
  getRecipeFilterProducts,
  getRecipeFilterTags,
  getRecipeGuides,
  getRecipeInventory,
  getRecipeMethodLinks,
  getRelatedRecipes,
  getVariationAnchorId,
  showBaseTechniqueStepsFooter,
  getRecipeProductLabels,
  getRecipesForProduct,
  linksToBaseTechnique,
  publishedRecipes,
  recipeIndexPaths,
  recipeImageNotice,
  recipeSortOptions,
  sortRecipes,
  splitRecipeVariations,
  toRecipeListItem,
} from '../lib/recipe-page.ts';
import { products } from '../data/catalog.ts';
import { recipes } from '../data/recipes.ts';
import { recipeItemListJsonLd, recipeJsonLd } from '../lib/seo.ts';
import type { RecipeRecord } from '../types/content-model.ts';
import { frozenCookingNote } from '../data/catalog.ts';
import { readFileSync } from 'node:fs';

function fixture(overrides: Partial<RecipeRecord>): RecipeRecord {
  return {
    id: 'sample',
    slug: 'sample',
    title: '検証用',
    description: '検証用の説明',
    category: 'mochi',
    ingredients: [{ name: 'プレーン', amount: '1枚' }],
    steps: [{ position: 1, instruction: '焼きます。' }],
    relatedProductIds: ['plain'],
    status: 'published',
    ...overrides,
  };
}

const popularitySnapshot = {
  method: 'search_console_clicks' as const,
  version: 'v1',
  periodStart: '2026-08-18',
  periodEnd: '2026-09-14',
  measuredAt: '2026-09-15',
};

test('sortRecipes: popular sorts only a comparable complete snapshot', () => {
  const a = fixture({
    id: 'a',
    slug: 'a',
    popularity: { ...popularitySnapshot, searchConsoleClicks: 2 },
  });
  const b = fixture({
    id: 'b',
    slug: 'b',
    popularity: { ...popularitySnapshot, searchConsoleClicks: 5 },
  });
  const c = fixture({
    id: 'c',
    slug: 'c',
    popularity: { ...popularitySnapshot, searchConsoleClicks: 20 },
  });

  assert.deepEqual(
    sortRecipes([a, b, c], 'popular').map((r) => r.slug),
    ['c', 'b', 'a'],
  );
  assert.deepEqual(
    sortRecipes([a, b, c], 'default').map((r) => r.slug),
    ['a', 'b', 'c'],
  );

  const mixedSnapshot = [
    a,
    {
      ...b,
      popularity: { ...popularitySnapshot, periodEnd: '2026-09-15', searchConsoleClicks: 5 },
    },
  ];
  assert.equal(getComparablePopularitySnapshot(mixedSnapshot), null);
  assert.deepEqual(
    sortRecipes(mixedSnapshot, 'popular').map((recipe) => recipe.slug),
    ['a', 'b'],
  );

  const mixedMeasuredAt = [
    a,
    {
      ...b,
      popularity: { ...popularitySnapshot, measuredAt: '2026-09-16', searchConsoleClicks: 5 },
    },
  ];
  assert.equal(getComparablePopularitySnapshot(mixedMeasuredAt), null);

  const mixedBasis = [a, { ...b, popularity: { ...popularitySnapshot, score: 8 } }];
  assert.equal(getComparablePopularitySnapshot(mixedBasis), null);
});

test('sortRecipes: newest sorts by publishedAt descending with unset dates last', () => {
  const old = fixture({ id: 'old', slug: 'old', publishedAt: '2026-08-28' });
  const fresh = fixture({ id: 'fresh', slug: 'fresh', publishedAt: '2026-09-11' });
  const undated = fixture({ id: 'undated', slug: 'undated' });
  assert.deepEqual(
    sortRecipes([undated, old, fresh], 'newest').map((r) => r.slug),
    ['fresh', 'old', 'undated'],
  );
});

test('getFeaturedRecipes: returns only Human-selected featured recipes', () => {
  assert.deepEqual(getFeaturedRecipes(), []);

  const selected = [
    fixture({ id: 'first', slug: 'first', featured: true }),
    fixture({ id: 'second', slug: 'second' }),
    fixture({ id: 'third', slug: 'third', featured: true }),
  ];
  assert.deepEqual(
    getFeaturedRecipes(FEATURED_RECIPE_COUNT, selected).map((recipe) => recipe.slug),
    ['first', 'third'],
  );
});

test('toRecipeListItem: carries only card fields and a normalized search text', () => {
  const item = toRecipeListItem(publishedRecipes.find((r) => r.slug === 'isobeyaki')!);
  assert.equal(item.slug, 'isobeyaki');
  assert.deepEqual(item.productSlugs, ['plain']);
  assert.deepEqual(item.productLabels, ['プレーン']);
  assert.deepEqual(item.mainImage, {
    src: '/images/recipes/isobeyaki.webp',
    alt: '醤油を絡めて海苔を巻いた磯辺焼きの盛り付けイメージ',
    imageNotice: '盛り付けイメージ',
  });
  assert.match(item.searchText, /磯辺焼き/);
  assert.match(item.searchText, /焼き海苔/);
  assert.match(item.searchText, /プレーン/);
  assert.equal('steps' in item, false);

  const yakikata = toRecipeListItem(publishedRecipes.find((r) => r.slug === 'mochi-yakikata')!);
  assert.deepEqual(yakikata.productLabels, ['すべてのお餅']);
  assert.deepEqual(getRecipeProductLabels(publishedRecipes[0]), ['すべてのお餅']);
});

test('recipe image notice: generated images are marked and original photos are not', () => {
  const generated = {
    src: '/images/recipes/generated.webp',
    alt: '生成された盛り付けイメージ',
    role: 'primary' as const,
    sourceType: 'generated' as const,
  };
  const original = { ...generated, sourceType: 'original_photo' as const };
  assert.equal(recipeImageNotice(generated), '盛り付けイメージ');
  assert.equal(recipeImageNotice(original), undefined);
  assert.equal(
    toRecipeListItem(fixture({ mainImage: generated })).mainImage?.imageNotice,
    '盛り付けイメージ',
  );
});

test('filterRecipeList: query, product, and sort compose and normalize width/case', () => {
  const items = publishedRecipes.map(toRecipeListItem);

  assert.deepEqual(
    filterRecipeList(items, { query: 'チーズ' }).map((i) => i.slug),
    ['ebi-mochi-cheese-pizza', 'mochi-pizza', 'miso-cream-mochi-gratin'],
  );
  // 半角カナ・空白入りでも同じ結果。
  assert.deepEqual(
    filterRecipeList(items, { query: 'ﾁｰｽﾞ ' }).map((i) => i.slug),
    ['ebi-mochi-cheese-pizza', 'mochi-pizza', 'miso-cream-mochi-gratin'],
  );
  assert.deepEqual(
    filterRecipeList(items, { query: 'チーズ', productSlug: 'ebi' }).map((i) => i.slug),
    ['ebi-mochi-cheese-pizza'],
  );
  // 商品絞り込みは「使うお餅」に基づく。全商品共通の焼き方はどの商品でも出る。
  const kombu = filterRecipeList(items, { productSlug: 'kombu' }).map((i) => i.slug);
  assert.deepEqual(kombu, ['mochi-yakikata', 'kombu-mochi-ozoni-fu', 'kombu-mochi-kinchaku']);
  // タグでも引ける。
  assert.deepEqual(
    filterRecipeList(items, { tag: '電子レンジ' }).map((i) => i.slug),
    ['mochi-yakikata', 'dashi-butter-mochi', 'milk-butter-mochi'],
  );
  assert.deepEqual(filterRecipeList(items, { query: '存在しない語' }), []);
  // 並び替えは絞り込み後に効く。
  const newest = filterRecipeList(items, { sort: 'newest' });
  assert.equal(newest[0].publishedAt, '2026-12-19');
  assert.equal(newest[newest.length - 1].publishedAt, '2026-08-28');
  assert.equal(newest.length, items.length);
});

test('filter options: products with recipes and unique tags in appearance order', () => {
  assert.deepEqual(
    getRecipeFilterProducts().map((p) => p.slug),
    ['plain', 'yomogi', 'sansyokumame', 'kombu', 'tamari', 'ebi'],
  );
  const tags = getRecipeFilterTags();
  assert.equal(new Set(tags).size, tags.length);
  assert.equal(tags[0], 'トースター');
  assert.deepEqual(
    recipeSortOptions.map((option) => option.value),
    ['default', 'newest'],
  );
});

test('getRecipeInventory: one row per recipe with image and popularity status', () => {
  const rows = getRecipeInventory();
  assert.equal(rows.length, 18);
  assert.equal(rows.filter((row) => row.status === 'draft').length, 0);
  const imageRecipeIds = new Set([
    'mochi-yakikata',
    'isobeyaki',
    'garlic-butter-mochi',
    'mentaiko-mayo-mochi',
    'dashi-butter-mochi',
    'mochi-pizza',
    'mochi-ebi-ajillo',
  ]);
  for (const row of rows) {
    assert.equal(row.hasImage, imageRecipeIds.has(row.slug));
    assert.equal(row.featured, false);
    assert.equal(row.popularityScore, undefined);
    assert.ok(row.tags.length > 0);
  }
});

test('recipeItemListJsonLd: every list item carries an absolute recipe URL', () => {
  const list = recipeItemListJsonLd(publishedRecipes);
  assert.equal(list.itemListElement.length, publishedRecipes.length);
  for (const [index, entry] of list.itemListElement.entries()) {
    assert.equal(entry.position, index + 1);
    assert.match(entry.url, /^https:\/\/www\.yamadamochi\.com\/recipes\/[a-z0-9-]+$/);
  }
});

test('recipeJsonLd: optional Human-confirmed fields appear only when set', () => {
  const image = {
    src: '/images/recipes/sample.webp',
    alt: '検証用写真',
    role: 'primary' as const,
    sourceType: 'original_photo' as const,
  };
  const minimal = recipeJsonLd(
    fixture({ mainImage: image, tags: ['トースター'], publishedAt: '2026-09-15' }),
  );
  assert.ok(minimal);
  assert.equal(minimal.keywords, 'トースター');
  assert.equal(minimal.datePublished, '2026-09-15');
  assert.equal('totalTime' in minimal, false);
  assert.equal('recipeYield' in minimal, false);

  const confirmed = recipeJsonLd(
    fixture({ mainImage: image, cookingTimeMinutes: 75, servings: '2人分' }),
  );
  assert.ok(confirmed);
  assert.equal(confirmed.totalTime, 'PT1H15M');
  assert.equal(confirmed.recipeYield, '2人分');
  assert.equal(
    recipeJsonLd(fixture({ cookingTimeMinutes: 5, mainImage: image }))?.totalTime,
    'PT5M',
  );

  // 画像が無ければ従来どおり出力しない。
  assert.equal(recipeJsonLd(fixture({ cookingTimeMinutes: 5 })), null);
});

test('getRecipeGuides: isobeyaki first, then the base technique, with generated-image notices', () => {
  const guides = getRecipeGuides();
  assert.deepEqual(
    guides.map((guide) => [guide.href, guide.label]),
    [
      ['/recipes/isobeyaki', '磯辺焼きの作り方'],
      ['/recipes/mochi-yakikata', 'お餅のおいしい焼き方・解凍方法'],
    ],
  );
  for (const guide of guides) {
    assert.equal(guide.image?.imageNotice, '盛り付けイメージ', guide.slug);
  }
});

test('isobeyaki: flavor variations link products without displacing product-page recipes', () => {
  const isobeyaki = publishedRecipes.find((recipe) => recipe.id === 'isobeyaki')!;
  const { general, byProduct } = splitRecipeVariations(isobeyaki);
  assert.deepEqual(
    general.map((variation) => variation.title),
    ['九州地方の甘い醤油で'],
  );
  assert.equal(
    general[0].text,
    '砂糖を入れずに、九州地方の甘い醤油で絡めて食べるのもおすすめです。',
  );
  assert.deepEqual(
    byProduct.map(({ product }) => product.slug),
    ['sansyokumame', 'kombu', 'tamari', 'ebi'],
  );
  // 草餅は海苔・醤油の食べ方がHuman未確定。
  assert.equal(
    byProduct.some(({ product }) => product.slug === 'yomogi'),
    false,
  );
  // 各アレンジは、商品正本の「おすすめの食べ方」に海苔を使う食べ方がある商品だけ。
  for (const { product } of byProduct) {
    assert.ok(
      product.ways.some((way) => way.title.includes('海苔')),
      product.slug,
    );
  }
  // 商品ページのレシピ枠は従来どおり（relatedProductIdsは白餅のまま）。
  assert.deepEqual(isobeyaki.relatedProductIds, ['plain']);
  const expectedSpecific = new Map([
    ['plain', 'isobeyaki'],
    ['yomogi', 'yomogi-mochi-zenzai'],
    ['sansyokumame', 'age-mame-mochi'],
    ['kombu', 'kombu-mochi-ozoni-fu'],
    ['tamari', 'tamari-mochi-butter-pepper'],
    ['ebi', 'ebi-mochi-cheese-pizza'],
  ]);
  for (const product of products) {
    assert.deepEqual(
      getRecipesForProduct(product.slug).map((recipe) => recipe.id),
      [expectedSpecific.get(product.slug), 'mochi-yakikata'],
      product.slug,
    );
  }
  // 未確認の値を足していない。
  assert.equal(isobeyaki.cookingTimeMinutes, undefined);
  assert.equal(isobeyaki.servings, undefined);
  assert.equal(isobeyaki.difficulty, undefined);
  assert.doesNotMatch(JSON.stringify(isobeyaki), /水で濡ら/u);
});

test('mochi-yakikata: method links cover the toaster steps and every alternative method', () => {
  const yakikata = publishedRecipes.find((recipe) => recipe.id === 'mochi-yakikata')!;
  assert.deepEqual(getRecipeMethodLinks(yakikata), [
    { id: 'recipe-steps', label: 'トースターで焼く（基本）' },
    { id: 'toaster-microwave', label: '電子レンジで温めてからトースターで焼く' },
    { id: 'frying-pan-oil', label: 'フライパンで焼く（油あり）' },
    { id: 'frying-pan-no-oil', label: 'フライパンで焼く（油なし）' },
    { id: 'microwave-soft', label: '電子レンジでやわらかく' },
    { id: 'product-variations', label: 'お餅の種類で変える' },
    { id: 'frozen', label: '冷凍したお餅の解凍・焼き方' },
  ]);
  const isobeyaki = publishedRecipes.find((recipe) => recipe.id === 'isobeyaki')!;
  assert.deepEqual(getRecipeMethodLinks(isobeyaki), []);
  assert.equal(linksToBaseTechnique(isobeyaki), true);
  assert.equal(linksToBaseTechnique(yakikata), false);
});

test('YM-012: the eleven original recipes retain their outputs except for new related links', () => {
  const baseline = JSON.parse(
    readFileSync(new URL('./fixtures/ym012-legacy-recipes.json', import.meta.url), 'utf8'),
  );
  // 同じお餅の新着レシピが、別の味で補っていた枠に入る。
  const updatedLinks: Record<string, string[]> = {
    'kombu-mochi-ozoni-fu': ['mochi-yakikata', 'kombu-mochi-kinchaku', 'isobeyaki'],
    'yomogi-mochi-zenzai': ['mochi-yakikata', 'yomogi-an-butter', 'yomogi-mochi-kinako'],
    'tamari-mochi-butter-pepper': ['mochi-yakikata', 'tamari-mochi-okaki', 'isobeyaki'],
    'yomogi-an-butter': ['mochi-yakikata', 'yomogi-mochi-zenzai', 'yomogi-mochi-kinako'],
  };
  assert.equal(Object.keys(baseline).length, 11);
  for (const id of Object.keys(baseline)) {
    const recipe = publishedRecipes.find((item) => item.id === id);
    assert.ok(recipe, id);
    assert.deepEqual(
      {
        methodLinks: getRecipeMethodLinks(recipe),
        relatedRecipeIds: getRelatedRecipes(recipe).map((item) => item.id),
        variationAnchors: splitRecipeVariations(recipe).general.map((variation, index) =>
          getVariationAnchorId(variation, index),
        ),
        recipeJsonLd: recipeJsonLd(recipe),
      },
      { ...baseline[id], relatedRecipeIds: updatedLinks[id] ?? baseline[id].relatedRecipeIds },
      recipe.id,
    );
  }
});

test('YM-012: named and legacy anchors lead to the same variations', () => {
  const recipe = publishedRecipes.find((item) => item.id === 'mochi-yakikata')!;
  const general = splitRecipeVariations(recipe).general;
  assert.deepEqual(
    general.map((variation, index) => getVariationAnchorId(variation, index)),
    ['toaster-microwave', 'frying-pan-oil', 'frying-pan-no-oil', 'microwave-soft', 'frozen'],
  );
  assert.deepEqual(
    general.flatMap((variation) =>
      (variation.legacyAnchorIds ?? []).map((legacy) => [legacy, variation.anchorId]),
    ),
    [
      ['variation-1', 'frying-pan-oil'],
      ['variation-2', 'microwave-soft'],
      ['variation-3', 'frozen'],
    ],
  );
  assert.equal(general[4].text, frozenCookingNote);
  assert.doesNotMatch(JSON.stringify(general[2]), /4〜5分/);
  assert.deepEqual(
    recipeJsonLd(recipe)?.recipeInstructions.map((step) => step.text),
    recipe.steps.map((step) => step.instruction),
  );
  assert.equal(recipe.steps.length, 3);
});

test('YM-012: isobeyaki has four exact instructions, four related recipes and no old footer', () => {
  const recipe = publishedRecipes.find((item) => item.id === 'isobeyaki')!;
  assert.deepEqual(
    recipeJsonLd(recipe)?.recipeInstructions.map((step) => step.text),
    [
      '砂糖と醤油を1：2の割合で混ぜ合わせます。',
      'お餅をトースターまたはフライパンで、中までやわらかく焼きます。',
      '焼きたてのお餅に砂糖醤油を絡めます。',
      '焼き海苔を巻いたら完成です。',
    ],
  );
  assert.deepEqual(
    getRelatedRecipes(recipe).map((item) => item.id),
    ['garlic-butter-mochi', 'mentaiko-mayo-mochi', 'dashi-butter-mochi', 'mochi-pizza'],
  );
  assert.equal(showBaseTechniqueStepsFooter(recipe), false);
});

test('YM-012: isobeyaki arrangement data follows the approved draft and stays out of Recipe JSON-LD', () => {
  const recipe = publishedRecipes.find((item) => item.id === 'isobeyaki')!;
  const arrangements = recipe.arrangementSection?.items ?? [];
  assert.deepEqual(
    arrangements.map((item) => [
      item.anchorId,
      item.title,
      item.ingredients.length,
      item.steps.length,
      item.pairings.map((pairing) => pairing.productId),
    ]),
    [
      ['arrange-shoyu', 'シンプルな醤油磯辺焼き', 3, 3, ['plain', 'kombu']],
      ['arrange-butter', 'コクと香りのバター醤油磯辺焼き', 4, 4, ['plain', 'sansyokumame']],
      ['arrange-sesame', '香ばしいごま油醤油の磯辺焼き', 5, 4, ['ebi', 'plain']],
      ['arrange-shichimi', 'ピリ辛七味醤油の磯辺焼き', 4, 4, ['plain', 'kombu', 'tamari']],
    ],
  );
  assert.deepEqual(
    arrangements.map((item) => item.servings),
    Array(4).fill('切り餅2枚分'),
  );
  assert.deepEqual(
    arrangements.map((item) => item.relatedRecipe?.id),
    [undefined, 'tamari-mochi-butter-pepper', undefined, undefined],
  );
  const jsonLd = recipeJsonLd(recipe)!;
  assert.doesNotMatch(
    JSON.stringify([jsonLd.recipeIngredient, jsonLd.recipeInstructions]),
    /バター|七味|ごま油/,
  );
  assert.doesNotMatch(toRecipeListItem(recipe).searchText, /バター|七味|ごま油/);
  assert.ok(
    recipe.arrangementSection?.outro.includes(
      '※味付きのお餅を使用する場合は、お餅自体の塩気に合わせて調味料の量を調整してください。',
    ),
  );
});

test('Recipe proposals: published copy is complete and draft records stay private', () => {
  const placeholder = '試作後に記入';
  for (const recipe of publishedRecipes) {
    assert.ok(
      !JSON.stringify(recipe).includes(placeholder),
      `${recipe.id} is published with an unfilled trial placeholder`,
    );
  }

  for (const draft of recipes.filter((recipe) => recipe.status === 'draft')) {
    assert.ok(!publishedRecipes.some((recipe) => recipe.id === draft.id));
    assert.ok(!recipeIndexPaths.includes(`/recipes/${draft.slug}`));
    for (const productId of draft.relatedProductIds) {
      assert.ok(!getRecipesForProduct(productId).some((recipe) => recipe.id === draft.id));
    }
  }
});
