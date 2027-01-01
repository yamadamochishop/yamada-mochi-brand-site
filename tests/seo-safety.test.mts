import assert from 'node:assert/strict';
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { after, before, test } from 'node:test';

import {
  APEX_HOST,
  getCanonicalRedirectUrl,
  isCanonicalProductionHost,
  PRODUCTION_DOMAIN_REDIRECT_OWNER,
  PRODUCTION_HOST,
  shouldApplyNoIndex,
} from '../lib/canonical-host.ts';
import { findLegacyRedirect, legacyRedirects } from '../lib/legacy-redirects.ts';
import { confirmedLegacyUrls, unverifiedLegacyUrls } from '../lib/legacy-url-inventory.ts';

const productionOrigin = 'https://www.yamadamochi.com';
// This independent contract catches accidental route, catalog, or sitemap loss.
const currentIndexablePaths = [
  '/',
  '/products',
  '/products/plain',
  '/products/yomogi',
  '/products/sansyokumame',
  '/products/kombu',
  '/products/tamari',
  '/products/ebi',
  '/seasonal',
  '/honoka',
  '/gift',
  '/new-year-mochi',
  '/recipes',
  '/recipes/mochi-yakikata',
  '/recipes/isobeyaki',
  '/recipes/ebi-mochi-cheese-pizza',
  '/recipes/kombu-mochi-ozoni-fu',
  '/recipes/age-mame-mochi',
  '/recipes/yomogi-mochi-zenzai',
  '/recipes/tamari-mochi-butter-pepper',
  '/recipes/garlic-butter-mochi',
  '/recipes/mentaiko-mayo-mochi',
  '/recipes/yomogi-an-butter',
  '/recipes/dashi-butter-mochi',
  '/recipes/mochi-pizza',
  '/recipes/mochi-ebi-ajillo',
  '/recipes/milk-butter-mochi',
  '/recipes/miso-cream-mochi-gratin',
  '/recipes/kombu-mochi-kinchaku',
  '/recipes/yomogi-mochi-kinako',
  '/recipes/tamari-mochi-okaki',
  '/brand-story',
  '/craft',
  '/third-generation',
  '/market',
  '/faq',
  '/contact',
  '/voices',
  '/news',
] as const;
const expectedLegacyRedirects = new Map([
  ['/商品紹介', '/products'],
  ['/お問い合わせ', '/contact'],
  ['/通販-https-yamadamochi-thebase-in', '/products'],
  ['/about', '/brand-story'],
  ['/アレンジレシピ', '/recipes'],
  ['/アレンジレシピ/餅のアレンジレシピ', '/recipes'],
  ['/2020/06/11/ピザ餅', '/recipes/mochi-pizza'],
  ['/2020/06/11/明太子マヨ餅', '/recipes/mentaiko-mayo-mochi'],
  ['/2020/06/11/草もちあんこバター', '/recipes/yomogi-an-butter'],
  ['/2020/06/11/餅アヒージョ', '/recipes/mochi-ebi-ajillo'],
  ['/2020/09/23/ガーリックバター餅', '/recipes/garlic-butter-mochi'],
  ['/2021/03/05/チーズゴマ海老餅', '/recipes/ebi-mochi-cheese-pizza'],
]);
// Human判断で今回 redirect に移さない旧URLは、すべて defer のまま残す。
const deferredLegacyPaths = [
  '/アレンジレシピ/漬物のアレンジレシピ',
  '/アレンジレシピ/お米-米粉のアレンジレシピ',
  '/2020/06/05/カプレーゼ餅',
  '/2020/06/05/ゴルゴンゾーラ餅',
  '/2020/09/23/漬物ステーキ',
  '/2020/10/09/たくあんクリームチーズ',
  '/2020/10/09/米粉どらやき',
  '/2021/01/05/もち玄米トマトリゾット風',
  '/2021/01/10/もち玄米の豆乳クリームリゾット風',
  '/2021/08/20/もち玄米チーズリゾット風',
  '/j/privacy',
  '/sitemap',
] as const;
let server: ChildProcess | undefined;
let localOrigin = '';
let localPort = 0;

function availablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const socket = createServer();
    socket.once('error', reject);
    socket.listen(0, '127.0.0.1', () => {
      const address = socket.address();
      if (!address || typeof address === 'string') {
        socket.close();
        reject(new Error('Unable to allocate an HTTP test port'));
        return;
      }
      socket.close(() => resolve(address.port));
    });
  });
}

async function waitForServer(url: string, process: ChildProcess): Promise<void> {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (process.exitCode !== null) {
      throw new Error(`Next.js server exited with code ${process.exitCode}`);
    }
    try {
      const response = await fetch(url);
      if (response.status === 200) return;
    } catch {
      // The production server has not started listening yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error('Timed out waiting for the Next.js production server');
}

function productionHeaders(): HeadersInit {
  return {
    host: 'www.yamadamochi.com',
    'x-forwarded-host': 'www.yamadamochi.com',
    'x-forwarded-proto': 'https',
  };
}

function canonicalFrom(html: string): string | undefined {
  const linkTags = html.match(/<link\b[^>]*>/g) ?? [];
  const canonicalTag = linkTags.find((tag) => /\brel=["']canonical["']/.test(tag));
  return canonicalTag?.match(/\bhref=["']([^"']+)["']/)?.[1];
}

before(async () => {
  if (process.env.SEO_TEST_SKIP_BUILD === 'true') return;

  const env = {
    ...process.env,
    NEXT_PUBLIC_SITE_INDEXABLE: 'true',
    NEXT_PUBLIC_SITE_URL: productionOrigin,
  };
  const build = spawnSync('pnpm', ['run', 'build'], {
    cwd: process.cwd(),
    env,
    encoding: 'utf8',
  });
  assert.equal(build.status, 0, `Production build failed:\n${build.stdout}\n${build.stderr}`);

  localPort = await availablePort();
  localOrigin = `http://127.0.0.1:${localPort}`;
  server = spawn('pnpm', ['start', '--hostname', '127.0.0.1', '--port', String(localPort)], {
    cwd: process.cwd(),
    env,
    stdio: 'pipe',
  });
  await waitForServer(localOrigin, server);
});

after(() => {
  if (server && server.exitCode === null) server.kill('SIGTERM');
});

test('A/B: every implemented legacy URL is a permanent redirect to its expected destination', async () => {
  assert.equal(legacyRedirects.length, expectedLegacyRedirects.size);
  for (const redirect of legacyRedirects) {
    assert.equal(redirect.statusCode, 301);
    assert.equal(redirect.destination, expectedLegacyRedirects.get(redirect.source));
    assert.equal(findLegacyRedirect(redirect.source), redirect);
    assert.equal(findLegacyRedirect(`${redirect.source}/`), redirect);
    assert.equal(findLegacyRedirect(encodeURI(redirect.source)), redirect);

    if (!localOrigin) continue;
    for (const source of [encodeURI(redirect.source), `${encodeURI(redirect.source)}/`]) {
      const response = await fetch(`${localOrigin}${source}?utm_source=seo-test`, {
        redirect: 'manual',
      });
      assert.equal(response.status, 301, source);

      const location = new URL(assertCanonicalHeader(response.headers.get('location')));
      assert.equal(location.pathname, redirect.destination);
      assert.equal(location.search, '?utm_source=seo-test');

      const destination = await fetch(`${localOrigin}${location.pathname}${location.search}`, {
        redirect: 'manual',
      });
      assert.equal(destination.status, 200);
      assert.equal(destination.headers.get('location'), null);
    }
  }
});

test('C: redirect manifest has no self redirects, duplicate sources, chains, or loops', () => {
  const sources = new Set<string>();
  for (const redirect of legacyRedirects) {
    assert.notEqual(redirect.source, redirect.destination);
    assert.equal(sources.has(redirect.source), false, `Duplicate source: ${redirect.source}`);
    assert.equal(
      legacyRedirects.some(({ source }) => source === redirect.destination),
      false,
      `Redirect chain starts at ${redirect.destination}`,
    );
    sources.add(redirect.source);
  }
});

test('Host A/B/C: canonical host and combined redirect destinations are deterministic', () => {
  assert.equal(PRODUCTION_DOMAIN_REDIRECT_OWNER, 'vercel-domain');
  assert.equal(isCanonicalProductionHost(APEX_HOST), false);
  assert.equal(isCanonicalProductionHost(PRODUCTION_HOST), true);

  const apexCurrent = getCanonicalRedirectUrl(`https://${APEX_HOST}/products`, '/products');
  assert.equal(apexCurrent.href, `${productionOrigin}/products`);

  const wwwCurrent = getCanonicalRedirectUrl(`${productionOrigin}/products`, '/products');
  assert.equal(wwwCurrent.href, `${productionOrigin}/products`);

  const legacyApex = getCanonicalRedirectUrl(
    `http://${APEX_HOST}/${encodeURI('商品紹介')}/?utm_source=test`,
    '/products',
  );
  assert.equal(legacyApex.href, `${productionOrigin}/products?utm_source=test`);
});

test('Inventory: confirmed and unverified legacy URLs remain disjoint and redirects are evidenced', () => {
  assert.equal(confirmedLegacyUrls.length, 24);
  assert.equal(unverifiedLegacyUrls.length, 0);

  const confirmedPaths = new Set(confirmedLegacyUrls.map(({ path }) => path));
  assert.equal(confirmedPaths.size, confirmedLegacyUrls.length);

  const deferredInventoryPaths = confirmedLegacyUrls
    .filter(({ disposition }) => disposition === 'defer')
    .map(({ path }) => path);
  assert.equal(deferredInventoryPaths.length, 12);
  assert.deepEqual(deferredInventoryPaths, deferredLegacyPaths);

  for (const path of deferredLegacyPaths) {
    const entry = confirmedLegacyUrls.find((candidate) => candidate.path === path);
    assert.equal(entry?.disposition, 'defer', path);
    assert.equal(
      legacyRedirects.some(({ source }) => source === path),
      false,
      path,
    );
  }

  for (const redirect of legacyRedirects) {
    const inventoryEntry = confirmedLegacyUrls.find(({ path }) => path === redirect.source);
    assert.ok(inventoryEntry, `Missing evidence for redirect source ${redirect.source}`);
    assert.equal(inventoryEntry.disposition, 'redirect');
    assert.equal(inventoryEntry.destination, redirect.destination);
  }

  for (const entry of unverifiedLegacyUrls) {
    assert.equal(confirmedPaths.has(entry.candidate), false);
    assert.equal(
      legacyRedirects.some(({ source }) => source === entry.candidate),
      false,
    );
  }
});

test('D: all current indexable URLs return HTTP 200', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  for (const path of currentIndexablePaths) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    assert.equal(response.status, 200, path);

    if (path !== '/') {
      const trailingSlashResponse = await fetch(`${localOrigin}${path}/`, { redirect: 'manual' });
      assert.equal(trailingSlashResponse.status, 301, `${path}/`);
      const location = new URL(
        assertCanonicalHeader(trailingSlashResponse.headers.get('location')),
      );
      assert.equal(location.pathname, path);
    }
  }
});

test('E: all current indexable URLs have a self-referencing production canonical', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  for (const path of currentIndexablePaths) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    const canonical = canonicalFrom(await response.text());
    const expected = `${productionOrigin}${path === '/' ? '' : path}`;
    assert.equal(canonical, expected, path);
  }
});

test('Seasonal list: confirmed content and conservative schema are rendered safely', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const response = await fetch(`${localOrigin}/seasonal`, { headers: productionHeaders() });
  assert.equal(response.status, 200);
  const html = await response.text();

  for (const name of [
    '青朴葉餅',
    '飛騨桃パイ',
    '洋梨パイ',
    '小茄子の漬物',
    '赤かぶの漬物 長漬け',
  ]) {
    assert.match(html, new RegExp(name));
  }
  for (const period of ['1月〜3月', '2月〜4月', '4月〜11月', '7月〜10月', '9月〜5月']) {
    assert.match(html, new RegExp(period));
  }
  assert.doesNotMatch(html, />8月末まで</);
  assert.match(html, /8月15日ごろまで/);

  // 飛騨桃パイ: Human確定の事実だけが出ていること。
  assert.match(html, /桃のみずみずしさを残して。/);
  assert.match(html, /1個 250円（税込）/);
  assert.match(html, /8月〜9月上旬頃/);
  assert.match(html, /白桃：8月上旬〜8月下旬（状況により9月上旬頃まで）/);
  assert.match(html, /黄桃：8月下旬〜9月上旬頃/);
  assert.match(html, /レモンとバターで仕上げています/);
  assert.doesNotMatch(html, /無添加|保存料|品種|糖度|毎日販売/u);

  // 洋梨パイ: 2026年シーズン終了。桃パイの確定値を流用していないこと。
  assert.match(html, /9月〜10月頃/);
  assert.doesNotMatch(html, /洋梨パイ[\s\S]{0,400}?1個 250円（税込）/u);
  const statusBadges = (label: string) =>
    (html.match(new RegExp(`data-seasonal-status="${label}"`, 'g')) ?? []).length;
  assert.equal(statusBadges('販売中'), 4);
  assert.equal(statusBadges('まもなく終了'), 0);
  assert.equal(statusBadges('販売予定'), 0);
  assert.equal(statusBadges('販売終了'), 6);
  // 状態バッジと項目名で「販売予定」が二重の意味を持たないこと。
  assert.match(html, /<dt[^>]*>販売時期<\/dt>/);
  assert.doesNotMatch(html, /<dt[^>]*>販売予定<\/dt>/);
  // 販売を終えた商品は「今、店先にあるもの」ではなく終えたものの枠にだけ出る。
  assert.match(html, /今季の販売を終えたもの/);
  assert.match(html, /2026年の販売は8月中旬で終了しました/);
  assert.equal((html.match(/data-seasonal-cta=/g) ?? []).length, 3);

  // シャインマスカット大福: 終了商品として残すHuman確定の事実だけ。
  assert.match(html, /(?<!\d)1(<!-- -->)?月のお品書き/);
  assert.doesNotMatch(html, /今、店先にあるもの|>今月<|aria-current="date"/);
  assert.match(html, /シャインマスカット大福/);
  assert.match(html, /1個 300円（税込）/);
  assert.match(html, /9月〜11月/);
  assert.doesNotMatch(html, /シャインマスカット大福[\s\S]{0,600}?(賞味期限|アレルギー|産地)/u);
  // 画像は終了商品の一覧に残るシャインマスカット大福の実物写真だけ。
  const images = html.match(/<img\b[^>]*>/g) ?? [];
  assert.equal(images.length, 1);
  assert.equal(
    images.every((image) => image.includes('shine-muscat-daifuku-main')),
    true,
  );
  assert.doesNotMatch(html, /placeholder|写真が届いたら|写真なし|仮画像/u);
  assert.doesNotMatch(html, /data-seasonal-commerce-cta/);
  assert.match(html, /通販[^<]*準備中|<dd[^>]*>準備中<\/dd>/);
  assert.match(html, /あり（BASE・食べチョク・ポケマル）/);
  for (let month = 1; month <= 12; month += 1) {
    assert.match(html, new RegExp(`href=["']#month-${month}["']`));
    assert.match(html, new RegExp(`id=["']month-${month}["']`));
  }

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(
    (match) => JSON.parse(match[1]),
  );
  assert.equal(
    jsonLd.some((entry) => entry['@type'] === 'BreadcrumbList'),
    true,
  );
  assert.equal(
    jsonLd.some((entry) => entry['@type'] === 'ItemList'),
    true,
  );
  assert.equal(
    jsonLd.some((entry) => entry['@type'] === 'Product'),
    false,
  );
  assert.equal(
    jsonLd.some((entry) => entry['@type'] === 'Offer'),
    false,
  );
});

test('Recipe Hub: confirmed content is rendered and unverified values stay out', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');

  const hub = await fetch(`${localOrigin}/recipes`, { headers: productionHeaders() });
  assert.equal(hub.status, 200);
  const hubHtml = await hub.text();
  for (const title of [
    'お餅のおいしい焼き方',
    '山田家の磯辺焼き',
    '海老餅の簡単チーズピザ',
    '昆布餅のお雑煮風',
    'カリッと揚げ豆餅',
    '焼き草餅のぜんざい',
    'たまり餅のバター黒胡椒',
    'ガーリックバター餅',
    '明太子マヨ餅',
    '草餅のあんバター',
    'レンジで簡単 だしバター餅',
    'トースターで簡単 ピザ餅',
    '餅と海老のアヒージョ',
  ]) {
    assert.match(hubHtml, new RegExp(title));
  }
  const visibleHub = hubHtml.replace(/<script[\s\S]*?<\/script>/g, '');
  assert.match(visibleHub, /山田家で親しんできた食べ方から/u);
  assert.doesNotMatch(visibleHub, /山田家で実際に食べている食べ方を、そのままご紹介します/u);

  // YM-009: 検索/絞り込み・カードが初期HTML（SSR）に含まれること。
  // Humanがfeaturedを選ぶまで注目レシピは出さず、人気順もPublic UIに出さない。
  assert.doesNotMatch(visibleHub, /注目レシピ|人気順/u);
  assert.match(visibleHub, /data-recipe-explorer/);
  assert.match(visibleHub, /お餅で絞り込む/u);
  assert.match(visibleHub, /18(<!-- -->)?件のレシピ/u);
  // 画像のある7件は写真付き、残る11件は画像枠なしのコンパクトなテキストカード。
  assert.equal((visibleHub.match(/data-recipe-card=/g) ?? []).length, 18);
  assert.doesNotMatch(visibleHub, /写真は準備中です|data-recipe-image="placeholder"/u);
  assert.equal(
    (visibleHub.match(/<img\b[^>]*>/g) ?? []).length,
    10,
    'kitchen photo, two guide entrances, and seven recipe cards',
  );
  assert.equal(
    (visibleHub.match(/<figcaption[^>]*>盛り付けイメージ<\/figcaption>/g) ?? []).length,
    9,
    'generated image notices on guide entrances and recipe cards',
  );
  // 磯辺焼き・焼き方への大きな入口は「すべてのレシピ」より前に置く。
  assert.equal((visibleHub.match(/<h1\b/g) ?? []).length, 1);
  const allRecipesIndex = visibleHub.indexOf('id="all-recipes"');
  for (const slug of ['isobeyaki', 'mochi-yakikata']) {
    const guideIndex = visibleHub.indexOf(`data-recipe-guide="${slug}"`);
    assert.ok(guideIndex > 0 && guideIndex < allRecipesIndex, slug);
  }
  assert.match(visibleHub, /磯辺焼きの作り方/u);
  assert.match(visibleHub, /お餅のおいしい焼き方・解凍方法/u);
  assert.match(
    hubHtml,
    /<title>切り餅のアレンジレシピ｜お餅の焼き方・解凍方法｜山田もち店<\/title>/u,
  );
  for (const target of ['recipe-guides', 'all-recipes', 'by-product']) {
    assert.ok(visibleHub.includes(`href="#${target}"`));
    assert.equal(visibleHub.split(`id="${target}"`).length, 2);
  }
  assert.match(visibleHub, /レシピを見る/u);
  const hubJsonLd = [
    ...hubHtml.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
  const itemList = hubJsonLd.find((entry) => entry['@type'] === 'ItemList');
  assert.ok(itemList);
  assert.equal(itemList.itemListElement.length, 18);
  assert.equal(
    itemList.itemListElement.every((item: { url?: string }) =>
      item.url?.startsWith(`${productionOrigin}/recipes/`),
    ),
    true,
  );

  const detail = await fetch(`${localOrigin}/recipes/isobeyaki`, { headers: productionHeaders() });
  assert.equal(detail.status, 200);
  const detailHtml = await detail.text();
  // Human確認済みの分量がそのまま表示されていること。
  assert.match(detailHtml, /大さじ1/);
  assert.match(detailHtml, /大さじ2/);
  // 商品詳細への内部リンク（Recipe → Product）。
  assert.match(detailHtml, /href="\/products\/plain"/);
  // YM-009: 可視パンくず・基本情報・購入導線の見出し・商品一覧への導線。
  assert.match(detailHtml, /aria-label="パンくずリスト"/u);
  assert.match(detailHtml, /使うお餅/u);
  assert.match(detailHtml, /このレシピに使うお餅/u);
  assert.match(detailHtml, /山田もち店のお餅をすべて見る/u);
  assert.match(detailHtml, /href="\/products"/);
  // 購入導線: BASEが主CTA、食べチョク・ポケマルは副次リンク（URLは data/site の正本）。
  assert.match(detailHtml, /BASEで購入する/u);
  assert.match(detailHtml, /いつもの通販サイトからも購入できます/u);
  assert.match(detailHtml, /href="https:\/\/www\.tabechoku\.com\/producers\/23313"/);
  assert.match(detailHtml, /href="https:\/\/poke-m\.com\/producers\/297308"/);

  // 未確認の数値をSEO目的で生成していないこと。
  for (const html of [hubHtml, detailHtml]) {
    assert.doesNotMatch(html, /人分|カロリー|kcal|調理時間/u);
  }

  // Independent Reviewで削除したHuman未確定の工程・エピソード・補足が戻らないこと。
  const visible = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '');
  assert.doesNotMatch(visible(detailHtml), /山田家でいちばんよく食べている/u);
  assert.doesNotMatch(visible(detailHtml), /基本の目安/u);
  assert.doesNotMatch(visible(detailHtml), /甘さを調整/u);
  // 磯辺焼き・お雑煮風・バター黒胡椒は「水で濡らす」工程がHuman未確定。
  for (const slug of ['isobeyaki', 'kombu-mochi-ozoni-fu', 'tamari-mochi-butter-pepper']) {
    const response = await fetch(`${localOrigin}/recipes/${slug}`, {
      headers: productionHeaders(),
    });
    assert.equal(response.status, 200, slug);
    assert.doesNotMatch(visible(await response.text()), /水で濡ら/u, slug);
  }

  // アレンジ文言はHuman確定内容そのままで固定する。意味を広げる表現を許さない。
  assert.match(visible(detailHtml), /九州地方の甘い醤油/u);
  assert.doesNotMatch(visible(detailHtml), /九州地方などの甘い醤油/u);

  // 味別の磯辺焼きは商品ページの確定済み「おすすめの食べ方」の範囲だけ。草餅は未確定なので出さない。
  assert.match(visible(detailHtml), /味を変えて楽しむ磯辺焼き/u);
  for (const productSlug of ['sansyokumame', 'kombu', 'tamari', 'ebi']) {
    assert.match(detailHtml, new RegExp(`href="/products/${productSlug}"`), productSlug);
  }
  assert.doesNotMatch(detailHtml, /href="\/products\/yomogi"/);
  assert.doesNotMatch(visible(detailHtml), /草餅で/u);
  assert.match(
    detailHtml,
    /<title>磯辺焼きの作り方｜砂糖1：醤油2と焼き海苔の基本｜山田もち店<\/title>/u,
  );
  // 焼き方ページへの文脈リンク。
  assert.match(detailHtml, /href="\/recipes\/mochi-yakikata"/);

  const yakikata = await fetch(`${localOrigin}/recipes/mochi-yakikata`, {
    headers: productionHeaders(),
  });
  assert.equal(yakikata.status, 200);
  const yakikataHtml = await yakikata.text();
  assert.match(visible(yakikataHtml), /冷凍したお餅の解凍・焼き方/u);
  assert.match(visible(yakikataHtml), /トースターで焼く（基本）/u);
  // YM-012: ページ内ナビは名前ベースのIDへ。既存の #variation-N リンクは同じ内容へ飛ぶ別名として残す。
  assert.match(visible(yakikataHtml), /href="#frozen"/);
  assert.match(visible(yakikataHtml), /id="frozen"/);
  for (const legacyId of ['variation-1', 'variation-2', 'variation-3']) {
    assert.match(visible(yakikataHtml), new RegExp(`id="${legacyId}"`));
  }
  assert.equal((visible(yakikataHtml).match(/<h1\b/g) ?? []).length, 1);

  const zenzai = await fetch(`${localOrigin}/recipes/yomogi-mochi-zenzai`, {
    headers: productionHeaders(),
  });
  assert.equal(zenzai.status, 200);
  const zenzaiHtml = visible(await zenzai.text());
  assert.match(zenzaiHtml, /お湯の代わりに甘酒/u);
  assert.doesNotMatch(zenzaiHtml, /水の代わりに甘酒/u);

  const detailJsonLd = [
    ...detailHtml.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
  assert.equal(
    detailJsonLd.some((entry) => entry['@type'] === 'BreadcrumbList'),
    true,
  );
  // mainImageを登録したレシピはRecipe構造化データに画像を出力する。
  const recipeJsonLd = detailJsonLd.find((entry) => entry['@type'] === 'Recipe');
  assert.equal(recipeJsonLd?.image, 'https://www.yamadamochi.com/images/recipes/isobeyaki.webp');
  for (const entry of detailJsonLd) {
    for (const forbidden of ['prepTime', 'cookTime', 'totalTime', 'nutrition', 'recipeYield']) {
      assert.equal(forbidden in entry, false, `${forbidden} must not be published`);
    }
  }
});

test('Home: recipe guides, shipping copy, and metadata are rendered', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');

  const home = await fetch(`${localOrigin}/`, { headers: productionHeaders() });
  assert.equal(home.status, 200);
  const html = await home.text();
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '');
  // YM-012: VERCEL_ENV が production でないビルド（このテストのローカルビルド）では本番GA4を読み込まない。
  assert.doesNotMatch(html, /googletagmanager\.com\/gtag/);
  assert.match(html, /<title>山田もち店｜飛騨高山・陣屋前朝市の切り餅と通販<\/title>/u);
  assert.doesNotMatch(html, /<title>[^<]*山田もち店[^<]*山田もち店[^<]*<\/title>/u);
  assert.equal((visible.match(/<h1\b/g) ?? []).length, 1);
  assert.match(visible, /思い出に残る/u);
  // トップ → 焼き方・磯辺焼き・レシピ一覧。
  for (const href of ['/recipes', '/recipes/isobeyaki', '/recipes/mochi-yakikata']) {
    assert.match(visible, new RegExp(`href="${href}"`), href);
  }
  // 生成画像には実写と区別する注記を付ける。
  assert.equal((visible.match(/<figcaption[^>]*>盛り付けイメージ<\/figcaption>/g) ?? []).length, 2);
});

test('Home and recipe readers can reach mail order and the morning market directly', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const read = async (path: string) => {
    const response = await fetch(localOrigin + path, { headers: productionHeaders() });
    assert.equal(response.status, 200, path);
    return withoutScripts(await response.text());
  };
  const hero = (await read('/')).match(
    /<nav[^>]*aria-label="切り餅の通販と朝市"[^>]*>(.*?)<\/nav>/s,
  )?.[1];
  assert.ok(hero);
  for (const path of ['/products', '/gift', '/market']) {
    assert.ok(hero.includes('href="' + path + '"'), path);
  }
  for (const [slug, target] of [
    ['mochi-yakikata', '/products#singles'],
    ['isobeyaki', '/products/plain'],
  ]) {
    const html = await read('/recipes/' + slug);
    const guide = html.match(/<aside aria-labelledby="recipe-shopping".*?<\/aside>/s)?.[0];
    assert.ok(guide, slug);
    assert.ok(html.includes('id="recipe-steps"'));
    assert.ok(html.indexOf(guide) > html.indexOf('id="recipe-steps"'));
    assert.match(guide, /data-purchase-area/);
    assert.ok(guide.includes('href="' + target + '"'), target);
    assert.ok(guide.includes('href="/market"'));
    const [path, id] = target.split('#');
    const page = await read(path);
    if (id) assert.ok(page.includes('id="' + id + '"'));
  }
  assert.doesNotMatch(await read('/recipes/mochi-pizza'), /id="recipe-shopping"/);
  assert.match(await read('/market'), /google.com\/maps/);
});

test('Shipping: FAQ and product pages use the 800g-equivalent Nekopos rule', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');

  for (const path of ['/faq', '/products', '/products/plain', '/recipes/isobeyaki', '/gift']) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.doesNotMatch(html, /4袋まで|5袋以上/u, path);
    // 非公開の6枚入り（300g）を案内しない。
    assert.doesNotMatch(html, /6枚入り|300g/u, path);
  }

  const faq = await (await fetch(`${localOrigin}/faq`, { headers: productionHeaders() })).text();
  assert.match(faq, /お餅の送料を教えてください。/u);
  assert.match(faq, /800g相当まで、全国一律380円のネコポス/u);
  assert.match(faq, /ヤマト宅急便（地域別送料）/u);
  assert.match(faq, /href="\/recipes\/mochi-yakikata"/);

  const plain = await (
    await fetch(`${localOrigin}/products/plain`, { headers: productionHeaders() })
  ).text();
  assert.match(plain, /単品のお餅は800g相当まで、全国一律送料380円/u);

  const gift = await (await fetch(`${localOrigin}/gift`, { headers: productionHeaders() })).text();
  assert.match(gift, /セット商品はヤマト宅急便（地域別送料）/u);
});

test('StickyPurchaseBar: every purchase area stays observable on the pages it guards', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');

  // StickyPurchaseBarはpathnameごとに[data-purchase-area]を取り直して監視する。
  // このマーカーが落ちると、クライアント遷移後にバーが購入エリアへ重なる。
  const expectedAreas = new Map([
    ['/recipes', 2], // ページ末尾のCta + footer
    ['/recipes/isobeyaki', 3], // RecipeShoppingGuide + RecipeProductCta + footer
    ['/recipes/mochi-yakikata', 3], // RecipeShoppingGuide + 全商品向けCta + footer
    ['/products/kombu', 3], // 冒頭の購入情報 + 商品末尾のCta + footer
    ['/gift', 2],
    ['/seasonal', 1], // footerのみ
  ]);

  for (const [path, expected] of expectedAreas) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    assert.equal(response.status, 200, path);
    // RSCペイロードのscriptにも属性名が現れるため、要素だけを数える。
    const html = (await response.text()).replace(/<script[\s\S]*?<\/script>/g, '');
    assert.equal((html.match(/data-purchase-area/g) ?? []).length, expected, path);
  }

  // レシピ詳細の購入CTA自体がマーカーを持っていること。
  const detail = await fetch(`${localOrigin}/recipes/isobeyaki`, { headers: productionHeaders() });
  const detailHtml = (await detail.text()).replace(/<script[\s\S]*?<\/script>/g, '');
  assert.match(
    detailHtml,
    /<section[^>]*data-purchase-area[^>]*aria-labelledby="recipe-product-title"/,
  );
});

test('StickyPurchaseBar: the purchase-area observer is re-registered per route', async () => {
  // 依存配列が [] に戻ると、クライアント遷移後の購入エリアが監視されなくなる。
  // 実ブラウザのroute transitionはこのテストランナーでは再現できないため、
  // 根本原因となる購読の張り直しをソース契約として固定する。
  const source = await readFile(
    new URL('../components/StickyPurchaseBar.tsx', import.meta.url),
    'utf8',
  );
  const observerEffect = source.slice(source.indexOf('new IntersectionObserver'));
  const dependencies = observerEffect.match(/\}, \[([^\]]*)\]\);/)?.[1];
  assert.equal(dependencies, 'pathname');
  assert.match(observerEffect, /observer\.disconnect\(\)/);
  assert.match(source, /setOverlapsPurchaseArea\(false\)/);
});

test('Product → Recipe: every product detail page links to its recipes', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const expected = new Map([
    ['plain', 'isobeyaki'],
    ['yomogi', 'yomogi-mochi-zenzai'],
    ['sansyokumame', 'age-mame-mochi'],
    ['kombu', 'kombu-mochi-ozoni-fu'],
    ['tamari', 'tamari-mochi-butter-pepper'],
    ['ebi', 'ebi-mochi-cheese-pizza'],
  ]);

  for (const [productSlug, recipeSlug] of expected) {
    const response = await fetch(`${localOrigin}/products/${productSlug}`, {
      headers: productionHeaders(),
    });
    assert.equal(response.status, 200, productSlug);
    const html = await response.text();
    assert.match(html, new RegExp(`href="/recipes/${recipeSlug}"`), productSlug);
    assert.match(html, new RegExp('href="/recipes/mochi-yakikata"'), productSlug);
    // 購入導線を圧迫しないよう、商品ページのレシピリンクは2件までとする。
    const recipeLinks = html.match(/href="\/recipes\/[a-z-]+"/g) ?? [];
    assert.equal(new Set(recipeLinks).size, 2, productSlug);
  }
});

// ---------------------------------------------------------------------------
// Site quality Phase 2 — 見た目・導線の回帰を防ぐ契約
// ---------------------------------------------------------------------------

function withoutScripts(html: string) {
  return html.replace(/<script[\s\S]*?<\/script>/g, '');
}

test('Product hero: name, price, and the BASE CTA come before the long description', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const { products } = await import('../data/catalog.ts');

  for (const product of products) {
    const response = await fetch(`${localOrigin}/products/${product.slug}`, {
      headers: productionHeaders(),
    });
    assert.equal(response.status, 200, product.slug);
    const html = withoutScripts(await response.text());

    const h1s = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g) ?? [];
    assert.equal(h1s.length, 1, product.slug);
    assert.match(h1s[0], new RegExp(product.name), product.slug);

    const about = html.indexOf('このお餅について');
    const heroCta = html.indexOf(`href="${product.baseUrl}"`);
    const price = html.indexOf(product.price);
    assert.ok(about > 0, product.slug);
    assert.ok(heroCta > 0 && heroCta < about, `${product.slug}: BASE CTA is above the story`);
    assert.ok(price > 0 && price < about, `${product.slug}: price is above the story`);

    // 見えるパンくずで商品一覧へ戻れる。
    assert.match(html, /<nav aria-label="パンくずリスト"[\s\S]*?href="\/products"/, product.slug);
    // 送料の詳細へのページ内リンクと、その着地点がある。
    assert.match(html, /href="#purchase-info"/, product.slug);
    assert.match(html, /id="purchase-info"/, product.slug);
  }
});

test('Images: only above-the-fold images are preloaded on key pages', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  // priority を付けた画像は <link rel="preload" as="image"> になる。
  // 画面の下にある画像まで先読みすると、LCP画像の帯域を奪う。
  const expectedPreloads = new Map([
    ['/', 1], // ヒーローの1枚目だけ
    ['/honoka', 1],
    ['/recipes', 1], // 冒頭のガイド1枚目だけ
    ['/products/plain', 1],
    ['/brand-story', 1],
  ]);
  for (const [path, expected] of expectedPreloads) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    const html = await response.text();
    const preloads = (html.match(/<link\b[^>]*rel="preload"[^>]*>/g) ?? []).filter((tag) =>
      /as="image"/.test(tag),
    );
    assert.equal(preloads.length, expected, path);
  }
});

test('Recipe → Product: a single recipe product is laid out beside its photo, not full width', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const response = await fetch(`${localOrigin}/recipes/isobeyaki`, {
    headers: productionHeaders(),
  });
  const html = withoutScripts(await response.text());
  const section = html.slice(html.indexOf('id="recipe-product-title"'));
  // 1商品のときは写真を最大380pxで出す（全幅の正方形にしない）。
  assert.match(section, /sizes="\(min-width: 1024px\) 380px/);
  assert.match(section, /href="\/products\/plain"/);
});

test('Navigation: the current section is exposed to assistive technology', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const hub = withoutScripts(
    await (await fetch(`${localOrigin}/recipes`, { headers: productionHeaders() })).text(),
  );
  assert.match(
    hub,
    /<a[^>]*aria-current="page"[^>]*href="\/recipes"|<a[^>]*href="\/recipes"[^>]*aria-current="page"/,
  );

  const detail = withoutScripts(
    await (
      await fetch(`${localOrigin}/recipes/isobeyaki`, { headers: productionHeaders() })
    ).text(),
  );
  assert.match(
    detail,
    /<a[^>]*aria-current="true"[^>]*href="\/recipes"|<a[^>]*href="\/recipes"[^>]*aria-current="true"/,
  );
  assert.match(detail, /aria-label="メインナビゲーション"/);
});

test('Design system: Japanese headings keep a readable line-height at every breakpoint', async () => {
  // Tailwind既定では text-5xl 以上の行間が 1 になり、md:text-5xl が leading-* を
  // 打ち消して複数行の見出しが詰まる。和文向けの行間を既定値として固定する。
  const { default: config } = await import('../tailwind.config.ts');
  const fontSize = config.theme?.extend?.fontSize as Record<
    string,
    [string, { lineHeight: string }]
  >;
  for (const size of ['2xl', '3xl', '4xl', '5xl', '6xl', '7xl']) {
    const lineHeight = Number(fontSize?.[size]?.[1]?.lineHeight);
    assert.ok(lineHeight >= 1.35, `${size} line-height ${lineHeight}`);
  }

  const css = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
  // smooth scroll は動きを減らす設定のときに無効になる。
  assert.doesNotMatch(
    css.replace(/@media \(prefers-reduced-motion: no-preference\)\s*\{[\s\S]*?\}\s*\}/, ''),
    /scroll-behavior:\s*smooth/,
  );
  assert.match(css, /scroll-padding-top/);

  // text-base は文字サイズと同時に文字色（base）も指定する。ボタンに付けると
  // 修飾クラスの文字色を上書きし、明るい塗りボタンの文字が背景と同色で消える。
  const { readdir } = await import('node:fs/promises');
  const sourceFiles: URL[] = [];
  for (const dir of [
    '../app/',
    '../components/',
    '../components/recipe/',
    '../components/seasonal/',
  ]) {
    const base = new URL(dir, import.meta.url);
    for (const entry of await readdir(base, { recursive: true })) {
      if (String(entry).endsWith('.tsx')) sourceFiles.push(new URL(String(entry), base));
    }
  }
  for (const file of sourceFiles) {
    const source = await readFile(file, 'utf8');
    for (const className of source.match(/className="[^"]*\bym-btn\b[^"]*"/g) ?? []) {
      assert.doesNotMatch(className, /(^|\s|")text-base(\s|")/, `${file.pathname}: ${className}`);
    }
  }

  // 商品カードはサーバーコンポーネントのまま（BASEリンクだけがクライアント部品）。
  const card = await readFile(new URL('../components/ProductCard.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(card, /['"]use client['"]/);
  assert.match(card, /TrackedBaseLink/);
});

test('F: sitemap contains every current URL once and no legacy URL', async () => {
  if (!localOrigin) {
    for (const redirect of legacyRedirects) {
      assert.equal(currentIndexablePaths.includes(redirect.source), false);
    }
    return;
  }

  const response = await fetch(`${localOrigin}/sitemap.xml`, { headers: productionHeaders() });
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.doesNotMatch(xml, /<lastmod>/, 'Do not present deployment time as editorial updates');
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locations.length, new Set(locations).size, 'Duplicate sitemap URL');
  assert.deepEqual(
    new Set(locations),
    new Set(currentIndexablePaths.map((path) => `${productionOrigin}${path === '/' ? '' : path}`)),
  );
  for (const redirect of legacyRedirects) {
    assert.equal(locations.includes(`${productionOrigin}${redirect.source}`), false);
  }
});

test('G: production robots policy allows crawling and declares the canonical sitemap', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const response = spawnSync(
    'curl',
    [
      '--silent',
      '--show-error',
      '--noproxy',
      '*',
      '--resolve',
      `www.yamadamochi.com:${localPort}:127.0.0.1`,
      '--dump-header',
      '-',
      `http://www.yamadamochi.com:${localPort}/robots.txt`,
    ],
    { encoding: 'utf8' },
  );
  assert.equal(response.status, 0, response.stderr);
  assert.match(response.stdout, /^HTTP\/1\.1 200/m);
  assert.equal(shouldApplyNoIndex(PRODUCTION_HOST, true), false);
  assert.equal(shouldApplyNoIndex(PRODUCTION_HOST, false), true);
  assert.equal(shouldApplyNoIndex('yamadamochi.com', true), true);
  const robots = response.stdout.slice(response.stdout.search(/User-Agent:/i));
  assert.match(robots, /(?:^|\n)Allow: \/(?:\n|$)/);
  assert.doesNotMatch(robots, /(?:^|\n)Disallow: \/(?:\n|$)/);
  assert.match(robots, new RegExp(`Sitemap: ${productionOrigin}/sitemap\\.xml`));
});

function assertCanonicalHeader(value: string | null): string {
  assert.ok(value, 'Redirect response must include Location');
  return value;
}

// Human-confirmed catalogue refresh (2026-10-04): rendered prices, schema and routes.
test('Set refresh: page and schema prices agree for all eight variants; unknown stock is omitted', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const { fixedSetVariants } = await import('../data/catalog.ts');
  assert.deepEqual(
    fixedSetVariants.map((item) => item.price),
    [
      '2,640円（税込）',
      '2,840円（税込）',
      '2,640円（税込）',
      '2,840円（税込）',
      '5,280円（税込）',
      '5,480円（税込）',
      '5,280円（税込）',
      '5,480円（税込）',
    ],
  );
  for (const path of ['/products', '/gift']) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    assert.equal(response.status, 200);
    const html = await response.text();
    const visible = withoutScripts(html);
    const scripts = [
      ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
    ].map((match) => JSON.parse(match[1]));
    const setList = scripts.find(
      (item) =>
        item['@type'] === 'ItemList' &&
        item.name.includes(path === '/gift' ? 'ギフト' : 'セット商品'),
    );
    assert.ok(setList, path);
    const expected = fixedSetVariants.filter(
      (item) => path === '/products' || item.purpose === '贈りもの用',
    );
    for (const item of expected) {
      const schema = setList.itemListElement.find(
        (entry: { item: { name: string } }) => entry.item.name === item.name,
      )?.item;
      assert.ok(schema, item.id);
      assert.equal(schema.offers.price, Number(item.price.replace(/[^0-9]/g, '')));
      assert.equal(schema.offers.availability, undefined);
      assert.equal(schema.offers.url, item.baseUrl);
      assert.equal(schema.url, `https://www.yamadamochi.com${path}#${item.id}`);
      assert.ok(visible.includes(`id="${item.id}"`));
      assert.match(visible, new RegExp(item.price.replace(/[()]/g, '\\$&')));
      assert.match(visible, new RegExp(item.delivery));
    }
    assert.match(visible, /別便でのお届け/);
    assert.match(visible, /それぞれに送料/);
    assert.match(visible, /約3か月/);
    assert.match(visible, /熨斗対応/);
    for (const url of [
      'https://www.tabechoku.com/producers/23313',
      'https://poke-m.com/producers/297308',
    ])
      assert.ok(visible.includes(`href="${url}"`));
  }
});

test('Set refresh: FAQPage exactly matches the rendered questions and answers', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const { faqs } = await import('../data/faqs.ts');
  const html = await (await fetch(`${localOrigin}/faq`, { headers: productionHeaders() })).text();
  const scripts = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
  const schema = scripts.find((item) => item['@type'] === 'FAQPage');
  assert.deepEqual(
    schema.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({
      q: item.name,
      a: item.acceptedAnswer.text,
    })),
    faqs.map(({ q, a }) => ({ q, a })),
  );
  const visible = withoutScripts(html);
  for (const { q, a } of faqs) {
    assert.ok(visible.includes(q), q);
    assert.ok(visible.includes(a), q);
  }
});

test('YM-010 WP-5: gift metadata uses the approved copy without changing canonical or structured data', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const response = await fetch(`${localOrigin}/gift`, { headers: productionHeaders() });
  assert.equal(response.status, 200);
  const html = await response.text();
  const expectedTitle = '飛騨高山の切り餅ギフト｜6種食べ比べ・熨斗対応｜山田もち店';
  const expectedDescription =
    '飛騨高山の切り餅6種類を詰め合わせた6袋・12袋ギフト。ギフト箱・熨斗に対応し、お歳暮や季節のご挨拶にもお使いいただけます。常温便・冷凍便をお選びいただけます。';

  const renderedTitle = html.match(/<title>([^<]*)<\/title>/u)?.[1];
  assert.equal(renderedTitle, expectedTitle);
  const metaTags = html.match(/<meta\b[^>]*>/g) ?? [];
  const metaContent = (attribute: 'name' | 'property', value: string) =>
    metaTags
      .find((tag) => tag.includes(`${attribute}="${value}"`))
      ?.match(/\bcontent="([^"]*)"/)?.[1];
  const openGraphTitle = metaContent('property', 'og:title');
  assert.equal(openGraphTitle, expectedTitle);
  assert.equal(metaContent('name', 'description'), expectedDescription);
  assert.equal(metaContent('property', 'og:description'), expectedDescription);
  assert.doesNotMatch(renderedTitle, /｜山田もち店｜山田もち店/u);
  assert.doesNotMatch(openGraphTitle, /｜山田もち店｜山田もち店/u);
  assert.equal(canonicalFrom(html), `${productionOrigin}/gift`);

  const { catalogSets, fixedSetVariants } = await import('../data/catalog.ts');
  const { breadcrumbJsonLd, catalogSetSchema, setListJsonLd, siteJsonLd } =
    await import('../lib/seo.ts');
  const giftLineupJsonLd = setListJsonLd(
    fixedSetVariants.filter((variant) => variant.purpose === '贈りもの用'),
    '/gift',
  );
  giftLineupJsonLd.itemListElement.push({
    '@type': 'ListItem',
    position: giftLineupJsonLd.itemListElement.length + 1,
    item: catalogSetSchema(catalogSets[1]),
  });
  const schemas = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
  assert.equal(schemas.length, 3);
  assert.deepEqual(
    schemas.find((schema) => schema['@graph']),
    siteJsonLd(),
  );
  assert.deepEqual(
    schemas.find((schema) => schema['@type'] === 'BreadcrumbList'),
    breadcrumbJsonLd([
      { name: 'ホーム', path: '/' },
      { name: 'ギフト', path: '/gift' },
    ]),
  );
  assert.deepEqual(
    schemas.find((schema) => schema['@type'] === 'ItemList'),
    giftLineupJsonLd,
  );
});

test('Set refresh: published routes contain no retired fixed price, rice listing or stock assertion', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  for (const path of currentIndexablePaths) {
    const response = await fetch(`${localOrigin}${path}`, { headers: productionHeaders() });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.doesNotMatch(html, /5,960|5960|杵つき|ひとめぼれ|schema\.org\/InStock/, path);
    assert.doesNotMatch(html, /2,980|2980/, path);
  }
});

test('Set refresh: confirmed URLs use direct product CTAs and single-product CTAs make no frozen-delivery claim', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  for (const [path, expectedCtas] of [
    ['/products', 8],
    ['/gift', 4],
  ] as const) {
    const html = withoutScripts(
      await (await fetch(`${localOrigin}${path}`, { headers: productionHeaders() })).text(),
    );
    const cards = html
      .slice(html.indexOf('id="set-6"'), html.indexOf('常温便・冷凍便について'))
      .replace(/<!--[\s\S]*?-->/g, '');
    assert.equal((cards.match(/(?:常温便|冷凍便)をBASEで見る/g) ?? []).length, expectedCtas, path);
    assert.doesNotMatch(cards, /href="https:\/\/yamadamochi\.thebase\.in\/"/, path);
    assert.doesNotMatch(cards, /ご希望の包装・配送方法の商品をお選びください/, path);
    const { fixedSetVariants } = await import('../data/catalog.ts');
    for (const variant of fixedSetVariants.filter(
      (item) => path === '/products' || item.purpose === '贈りもの用',
    ))
      assert.ok(cards.includes(`href="${variant.baseUrl}"`), `${path}: ${variant.id}`);
  }
  for (const slug of ['plain', 'yomogi', 'sansyokumame', 'kombu', 'tamari', 'ebi']) {
    const html = withoutScripts(
      await (
        await fetch(`${localOrigin}/products/${slug}`, { headers: productionHeaders() })
      ).text(),
    );
    const cta = html.match(
      /<section data-purchase-area[^>]*class="bg-green[\s\S]*?<\/section>/,
    )?.[0];
    assert.ok(cta, slug);
    assert.doesNotMatch(cta, /冷凍便/, slug);
  }
});

test('YM-010 WP-1: product jump links reach their sections and comparison precedes purchase', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const response = await fetch(`${localOrigin}/products`, { headers: productionHeaders() });
  assert.equal(response.status, 200);
  const visible = withoutScripts(await response.text());
  const nav = visible.match(/<nav aria-label="商品一覧のページ内ナビ"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav);
  for (const [id, element] of [
    ['sets', 'section'],
    ['singles', 'section'],
    ['delivery', 'div'],
  ] as const) {
    assert.ok(nav.includes(`href="#${id}"`), id);
    assert.match(visible, new RegExp(`<${element} id="${id}"`), id);
  }
  const comparison = visible.match(
    /<section aria-labelledby="set-selection-heading"[\s\S]*?<\/section>/,
  )?.[0];
  assert.ok(comparison);
  const { catalogSets, fixedSetVariants, frozenDispatchNote, setLineup } =
    await import('../data/catalog.ts');
  for (const detail of [
    fixedSetVariants[0].packaging,
    setLineup[0].gift.packaging,
    catalogSets[1].shipping.split(' / ')[1],
    frozenDispatchNote,
  ])
    assert.ok(comparison.includes(detail), detail);
  // ボタン文言はReactのテキスト境界コメントで分かれるため、正規表現で位置を取る。
  const firstFrozenCta = visible.search(/冷凍便(<!-- -->)?をBASEで見る/);
  assert.ok(firstFrozenCta > 0);
  assert.ok(visible.indexOf(comparison) < firstFrozenCta);
  assert.match(comparison, /href="#delivery"/);
  assert.doesNotMatch(comparison, /約3か月/);
});

test('YM-010 WP-1: home and gift link to the matching set variants', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const home = withoutScripts(
    await (await fetch(localOrigin, { headers: productionHeaders() })).text(),
  );
  const gift = withoutScripts(
    await (await fetch(`${localOrigin}/gift`, { headers: productionHeaders() })).text(),
  );
  assert.match(home, /href="\/products#set-6"[^>]*>常温便・冷凍便を選ぶ<\/a>/);
  // 既存の「商品を見る」の文言を変えただけで、同じ行き先のリンクを増やしていない。
  assert.equal((home.match(/href="\/products#set-6"/g) ?? []).length, 1);
  assert.doesNotMatch(home, /href="\/products#set-6"[^>]*>商品を見る<\/a>/);
  assert.match(gift, /href="#6-frozen-gift"[^>]*>冷凍便の贈りもの用を見る<\/a>/);
  assert.match(gift, /id="6-frozen-gift"/);
});

test('Sweets: local search, product links, and preparation status agree', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const [honoka, market, seasonal] = await Promise.all(
    ['/honoka', '/market', '/seasonal'].map(async (path) => {
      const res = await fetch(localOrigin + path, { headers: productionHeaders() });
      assert.equal(res.status, 200);
      return res.text();
    }),
  );
  const html = withoutScripts(honoka);
  assert.match(
    html,
    /<title>穂ノ菓[^<]*飛騨高山[^<]*紅玉アップルパイ[^<]*試作中のクッキーサンド｜山田もち店</u,
  );
  const honokaDescription = html.match(/name="description" content="([^"]*)"/u)?.[1] ?? '';
  const noticeAt = honokaDescription.indexOf('オンライン販売は、現在準備中です。');
  assert.ok(noticeAt >= 0 && noticeAt < honokaDescription.length / 2);
  assert.match(honokaDescription, /試作中の玄米粉のクッキーサンド/u);
  assert.match(html, /property="og:image" content="[^"]*honoka-apple-pie-cut.webp"/u);
  const schemas = Array.from(
    honoka.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
    (match) => JSON.parse(match[1]),
  );
  const trail = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');
  assert.equal(trail.itemListElement.at(-1).item, productionOrigin + '/honoka');
  assert.doesNotMatch(JSON.stringify(schemas), /"@type":"(?:Offer|Product)"/);
  assert.match(withoutScripts(seasonal), /<title>飛騨高山・陣屋前朝市の季節のお品書き[^<]*大福/u);
  for (const [source, id] of [
    [market, 'apple-pie'],
    [seasonal, 'market'],
  ]) {
    assert.ok(withoutScripts(source).includes(`href="/honoka#${id}"`));
    assert.equal(html.split(`id="${id}"`).length, 2);
  }
});

test('Renewal: still hero and a clear distinction between sweets and mochi orders', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const readPage = async (path: string) =>
    withoutScripts(
      await (await fetch(localOrigin + path, { headers: productionHeaders() })).text(),
    );
  const home = await readPage('/');
  assert.doesNotMatch(home, /<video|\.mp4/);
  assert.match(home, /latest-sixset-hero/);
  assert.match(home, /href="\/honoka"/);
  const sweets = await readPage('/honoka');
  assert.match(sweets, /オンライン販売は、現在準備中です。/);
  assert.match(sweets, /陣屋前朝市限定/);
  assert.match(sweets, /href="#story"/);
  assert.match(sweets, /id="story"[\s\S]*チャーハン[\s\S]*id="sweets"[\s\S]*紅玉[\s\S]*玄米粉/);
  assert.match(sweets, /商品化に向けて準備中です。/);
  assert.doesNotMatch(sweets, /商品イメージ|AI加工|AI生成|AIイメージ/);
  assert.match(sweets, /料理人時代と、飛騨高山でパイを焼く三代目/);
  assert.doesNotMatch(sweets, /-concept\.webp/);
  const { honokaSlides, honokaSweets } = await import('../data/honoka.ts');
  for (const photo of [...honokaSlides, ...honokaSweets.map((sweet) => sweet.photo)]) {
    assert.ok(photo.alt.trim());
    assert.ok((await readFile(`public${photo.src}`)).length > 0, photo.src);
  }
  assert.doesNotMatch(sweets, /を注文する|穂ノ果/);
  assert.equal((sweets.match(/<h1\b/g) ?? []).length, 1);
});

test('News: evergreen search and social metadata for browsers and crawlers', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const title = '切り餅・ギフト・季節の商品のお知らせ｜山田もち店';
  const description =
    '飛騨高山の山田もち店から、切り餅セットやギフトセット、季節の商品の販売に関するお知らせをお届けします。';

  // ブラウザ向けのメタデータは本文側に届く場合がある。期間中の発送記事自体は検査から除く。
  for (const userAgent of ['Mozilla/5.0 Chrome/133.0.0.0 Safari/537.36', 'Twitterbot/1.0']) {
    const response = await fetch(localOrigin + '/news', {
      headers: { ...productionHeaders(), 'user-agent': userAgent },
    });
    assert.equal(response.status, 200);
    const html = withoutScripts(await response.text());
    const head = html.match(/<head\b[^>]*>(.*?)<\/head>/s)?.[1];
    assert.ok(head);
    for (const scope of userAgent.startsWith('Twitterbot') ? [html, head] : [html]) {
      const tags = scope.match(/<meta\b[^>]*>/g) ?? [];
      const content = (attr: string) =>
        tags
          .filter((tag) => tag.includes(attr))
          .map((tag) => tag.match(/\bcontent="([^"]*)"/)?.[1]);
      const actual = {
        titles: [...scope.matchAll(/<title>([^<]*)<\/title>/g)].map((match) => match[1]),
        descriptions: content('name="description"'),
        canonical: canonicalFrom(scope),
        ogTitles: content('property="og:title"'),
        ogDescriptions: content('property="og:description"'),
      };
      assert.deepEqual(
        actual,
        {
          titles: [title],
          descriptions: [description],
          canonical: productionOrigin + '/news',
          ogTitles: [title],
          ogDescriptions: [description],
        },
        userAgent,
      );
      assert.doesNotMatch(JSON.stringify(actual), /発送|年末年始|年内/);
    }
  }
});

test('New Year: the initial HTML connects seasonal search, quantity examples, gifts and shipping', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const { winterShippingNewsId } = await import('../lib/home-news.ts');
  const { setLineup, slicesPerBag, fixedSetVariants, products } =
    await import('../data/catalog.ts');
  assert.equal(slicesPerBag, 4);
  assert.equal(products.length, 6);
  for (const p of products) assert.equal(p.content, `200g（${slicesPerBag}枚）`);
  for (const v of fixedSetVariants)
    assert.equal(v.content, `200g（${slicesPerBag}枚入り）× ${v.bags}袋`);
  const htmlAt = async (path: string) =>
    (await fetch(localOrigin + path, { headers: productionHeaders() })).text();
  const path = '/new-year-mochi';
  const html = await htmlAt(path);
  const visible = withoutScripts(html).replace(/<!--.*?-->/g, '');
  assert.equal((visible.match(/<h1\b/g) ?? []).length, 1);
  assert.match(visible, /4人 × 1枚 × 3回で12枚/);
  assert.match(visible, /冷凍便で届いた食べ比べセットは、真空パック/);
  assert.ok(!visible.includes('href="/news#' + winterShippingNewsId + '"'));
  const newsBody = withoutScripts(await htmlAt('/news'));
  const { isCampaignActive } = await import('../lib/campaign.ts');
  const { winterCampaign } = await import('../data/winter-campaign.ts');
  const active = isCampaignActive(winterCampaign, new Date());
  assert.equal(newsBody.includes('id="' + winterShippingNewsId + '"'), active);
  assert.equal(newsBody.includes('年内発送分のご注文受付'), active);
  assert.match(newsBody, /id="2026-frozen-gift-sales"/);
  assert.match(visible, /<a\b[^>]*href="\/news"[^>]*>お知らせ一覧を見る<\/a>/);
  assert.doesNotMatch(visible, /年末年始|年内発送/);
  for (const s of setLineup) {
    assert.ok(visible.includes(s.homePrice));
    assert.ok(visible.includes(s.gift.price));
    assert.ok(visible.includes('計' + s.bags * 4 + '枚'));
  }
  for (const target of [
    '/products/plain',
    '/products/kombu',
    '/products#sets',
    '/gift',
    '/recipes/kombu-mochi-ozoni-fu',
    '/recipes/mochi-yakikata#frozen',
    '/news',
  ]) {
    assert.ok(visible.includes('href="' + target + '"'), target);
    const [route, id] = target.split('#');
    assert.ok((currentIndexablePaths as readonly string[]).includes(route), route);
    if (id) assert.ok(withoutScripts(await htmlAt(route)).includes('id="' + id + '"'), id);
  }
  for (const origin of ['/', '/products', '/recipes/mochi-yakikata', '/recipes/isobeyaki']) {
    const body = withoutScripts(await htmlAt(origin));
    assert.ok(body.includes('href="' + path + '"'), origin);
    if (origin === '/') assert.ok(!body.includes('href="/news#' + winterShippingNewsId + '"'));
  }
  assert.match(html, /max-image-preview:large/);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(
    (m) => JSON.parse(m[1]),
  );
  const guide = schemas.find((s) => s['@type'] === 'WebPage');
  assert.equal(guide.url, productionOrigin + path);
  assert.equal(guide.author['@id'], productionOrigin + '/#organization');
  assert.ok(schemas.some((s) => s['@type'] === 'BreadcrumbList'));
  assert.ok(!schemas.some((s) => s['@type'] === 'Product' || s['@type'] === 'Recipe'));
});

test('Recipe proposals: discoverable with guidance, no unverified photo or Recipe schema', async (context) => {
  if (!localOrigin) return context.skip('HTTP checks are disabled for the mutation unit run');
  const hub = await (
    await fetch(localOrigin + '/recipes', { headers: productionHeaders() })
  ).text();
  for (const slug of [
    'milk-butter-mochi',
    'miso-cream-mochi-gratin',
    'kombu-mochi-kinchaku',
    'yomogi-mochi-kinako',
    'tamari-mochi-okaki',
  ]) {
    const res = await fetch(`${localOrigin}/recipes/${slug}`, { headers: productionHeaders() });
    assert.equal(res.status, 200, slug);
    const html = await res.text();
    const visible = withoutScripts(html);
    assert.ok(withoutScripts(hub).includes(`href="/recipes/${slug}"`), slug);
    assert.ok(visible.includes(`href="${productionOrigin}/recipes/${slug}"`));
    assert.match(visible, /まだ試作していない[\s\S]*分量と加熱時間は目安[\s\S]*id="recipe-steps"/u);
    assert.doesNotMatch(html, /試作後に記入|〔|このレシピに使ったお餅|"@type":"Recipe"/u);
  }
  assert.ok(!hub.includes('試作後に記入'));
});
