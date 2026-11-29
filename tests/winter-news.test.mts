import assert from 'node:assert/strict';
import test from 'node:test';
import { news } from '../data/news.ts';
import { winterCampaign } from '../data/winter-campaign.ts';
import { winterNewsDetails, nextBoundary, winterNoticeRows, isCampaignActive } from '../lib/campaign.ts';
import { homeNewsItems, winterShippingNewsId } from '../lib/home-news.ts';

const at = (value: string) => new Date(value);

test('winter news announces every confirmed date and condition', () => {
  assert.equal(news[0].body, '年末年始のネット注文と発送について、次のとおりご案内いたします。');
  assert.deepEqual(winterNewsDetails(winterCampaign), [
    '常温便・冷凍便共通で、年内発送分のご注文受付は2026年12月20日（日） 17:00（日本時間）までです。',
    '年内の最終発送日は2026年12月30日（水）です。',
    '年始の発送再開日は2027年1月3日（日）です。',
    '締切後もネット注文は引き続き受け付けております。締切後のご注文は2027年1月3日（日）以降に順次発送いたします。',
    '年内発送分の締切は年内の到着を保証するものではありません。発送再開日は到着日ではありません。',
    '年末年始は通常の発送目安と異なります。',
  ]);
});

test('winter news follows changed schedule values and omits unconfirmed or incomplete dates', () => {
  const changed = {
    ...winterCampaign,
    ambientOrderDeadline: '2026-12-21T18:30:00+09:00',
    frozenOrderDeadline: '2026-12-22T19:00:00+09:00',
    lastShipDate: '2026-12-29T00:00:00+09:00',
    newYearShipStart: '2027-01-04T00:00:00+09:00',
  };
  const details = winterNewsDetails(changed);
  assert.match(details[0], /常温便が2026年12月21日（月） 18:30（日本時間）、冷凍便が2026年12月22日（火） 19:00（日本時間）/u);
  assert.match(details[1], /2026年12月29日（火）/u);
  assert.match(details[2], /2027年1月4日（月）/u);
  assert.match(details[3], /2027年1月4日（月）/u);

  for (const field of [
    'confirmedAt',
    'ambientOrderDeadline',
    'frozenOrderDeadline',
    'lastShipDate',
    'newYearShipStart',
  ] as const) {
    assert.deepEqual(winterNewsDetails({ ...winterCampaign, [field]: null }), []);
  }
});

test('home news excludes the winter article and retains the existing two cards', () => {
  assert.deepEqual(homeNewsItems(news).map((item) => item.id), [
    '2026-frozen-gift-sales',
    '2026-autumn-season-ended',
  ]);
  assert.equal(news[0].id, winterShippingNewsId);
  assert.equal(new Set(news.map((item) => item.id)).size, news.length);
});

test('home notice uses the real campaign cutoff and display end boundaries', () => {
  const beforeCutoff = at('2026-12-20T16:59:59.999+09:00');
  const atCutoff = at('2026-12-20T17:00:00+09:00');
  const beforeEnd = at('2027-01-03T23:59:59.999+09:00');
  const atEnd = at('2027-01-04T00:00:00+09:00');

  assert.ok(winterNoticeRows(winterCampaign, beforeCutoff)[0].includes('17:00（日本時間）'));
  assert.ok(winterNoticeRows(winterCampaign, atCutoff)[0].includes('ネット注文は引き続き受け付けております'));
  assert.ok(winterNoticeRows(winterCampaign, atCutoff)[2].includes('2027年1月3日（日）以降に順次発送'));
  assert.equal(isCampaignActive(winterCampaign, beforeEnd), true);
  assert.equal(isCampaignActive(winterCampaign, atEnd), false);
  assert.deepEqual(winterNoticeRows(winterCampaign, atEnd), []);
  assert.equal(nextBoundary(winterCampaign, beforeCutoff)?.getTime(), atCutoff.getTime());
  assert.equal(nextBoundary(winterCampaign, atCutoff)?.getTime(), atEnd.getTime());
});
