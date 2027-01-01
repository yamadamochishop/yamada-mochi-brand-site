import type {
  ProductCalendarReference,
  SeasonalCommerce,
  SeasonalProductRecord,
  SeasonalReplacementRule,
} from '../types/content-model.ts';

const JINYA_MARKET_ID = 'jinya-morning-market';

const unavailableCommerce = (): SeasonalCommerce => ({ status: 'unavailable', offers: [] });

export const seasonalProducts: SeasonalProductRecord[] = [
  {
    id: 'umezuke',
    slug: 'umezuke',
    name: '梅漬け',
    category: 'pickles',
    seasonality: 'year_round',
    salesPeriod: { display: '通年' },
    availabilityStatus: 'available',
    salesLocationIds: [JINYA_MARKET_ID],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'akakabu-maruzuke',
    slug: 'akakabu-maruzuke',
    name: '赤かぶの漬物 丸漬け',
    category: 'pickles',
    seasonality: 'year_round',
    salesPeriod: { display: '通年' },
    availabilityStatus: 'available',
    salesLocationIds: [JINYA_MARKET_ID],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'takuan',
    slug: 'takuan',
    name: 'たくあん',
    category: 'pickles',
    seasonality: 'seasonal',
    salesPeriod: { display: '1月〜3月', startMonth: 1, endMonth: 3 },
    // Human確認済み（2027-01-01）: 1月の陣屋前朝市で販売中。
    availabilityStatus: 'available',
    salesLocationIds: [JINYA_MARKET_ID],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'akakabu-nagazuke',
    slug: 'akakabu-nagazuke',
    name: '赤かぶの漬物 長漬け',
    category: 'pickles',
    seasonality: 'seasonal',
    salesPeriod: { display: '4月〜11月', startMonth: 4, endMonth: 11 },
    // Human確認済み（2026-12-21）: 12月の店先には並んでいない＝2026年シーズンの販売は終了。
    availabilityStatus: 'ended',
    salesLocationIds: [JINYA_MARKET_ID],
    notes: ['2026年シーズンの販売は終了しました'],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'konasu-pickles',
    slug: 'konasu-pickles',
    name: '小茄子の漬物',
    category: 'pickles',
    seasonality: 'seasonal',
    salesPeriod: { display: '7月〜10月', startMonth: 7, endMonth: 10 },
    // Human確認済み（2026-12-21）: 12月の店先には並んでいない＝2026年シーズンの販売は終了。
    availabilityStatus: 'ended',
    salesLocationIds: [JINYA_MARKET_ID],
    notes: ['2026年シーズンの販売は終了しました'],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'hida-apple-pie',
    slug: 'hida-apple-pie',
    name: '飛騨リンゴのアップルパイ',
    category: 'pie',
    seasonality: 'seasonal',
    salesPeriod: {
      display: '9月〜5月',
      startMonth: 9,
      endMonth: 5,
      note: 'リンゴの在庫により前後',
    },
    // Human確認済み（2027-01-01）: 1月の陣屋前朝市で販売中。
    availabilityStatus: 'available',
    salesLocationIds: [JINYA_MARKET_ID],
    commerce: { status: 'preparing', offers: [] },
    images: [],
    status: 'draft',
  },
  {
    id: 'hida-peach-pie',
    slug: 'hida-peach-pie',
    name: '飛騨桃パイ',
    category: 'pie',
    seasonality: 'seasonal',
    salesPeriod: { display: '8月〜9月上旬頃', startMonth: 8, endMonth: 9 },
    // Human確認済み（2026-09-11）: 2026年シーズンの販売は終了。
    availabilityStatus: 'ended',
    catchcopy: '桃のみずみずしさを残して。',
    // Human確認済み（2026-08-28）: 1個 250円（税込）。表記は既存商品と同じ「◯◯円（税込）」に揃える。
    price: { amount: 250, currency: 'JPY', taxIncluded: true, display: '1個 250円（税込）' },
    salesLocationIds: [JINYA_MARKET_ID],
    story:
      '桃はさっと煮込み、果汁だけをじっくりと濃縮しています。みずみずしい桃の食感と、ぎゅっと凝縮した果汁のおいしさ。素材そのものの味わいを楽しんでいただけるよう、余計なものを加えずシンプルに仕上げました。',
    commitment:
      '桃をさっと煮込み、果汁を濃縮し、レモンとバターで仕上げています。桃以外の果物や具材は加えていません。白桃・黄桃とも同じ基本製法です。',
    shelfLife: '当日',
    notes: [
      '白桃：8月上旬〜8月下旬（状況により9月上旬頃まで）',
      '黄桃：8月下旬〜9月上旬頃',
      '2026年の販売は9月上旬で終了しました',
    ],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'yonashi-pie',
    slug: 'yonashi-pie',
    name: '洋梨パイ',
    category: 'pie',
    seasonality: 'seasonal',
    salesPeriod: { display: '9月〜10月頃', startMonth: 9, endMonth: 10 },
    // Human確認済み（2026-10-17）: 2026年シーズンの販売終了。製法・価格・販売場所は未確定のまま。
    availabilityStatus: 'ended',
    salesLocationIds: [],
    notes: ['2026年シーズンの販売は終了しました'],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'strawberry-daifuku',
    slug: 'strawberry-daifuku',
    name: '苺大福',
    category: 'wagashi',
    seasonality: 'seasonal',
    salesPeriod: { display: '2月〜4月', startMonth: 2, endMonth: 4 },
    availabilityStatus: 'unknown',
    salesLocationIds: [JINYA_MARKET_ID],
    notes: ['いちごが終わり次第終了'],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
  {
    id: 'shine-muscat-daifuku',
    slug: 'shine-muscat-daifuku',
    name: 'シャインマスカット大福',
    category: 'wagashi',
    seasonality: 'seasonal',
    salesPeriod: { display: '9月〜11月', startMonth: 9, endMonth: 11 },
    // Human確認済み（2026-10-17）: 2026年シーズンの販売終了。
    availabilityStatus: 'ended',
    notes: ['2026年シーズンの販売は終了しました'],
    // Human確認済み（2026-09-11）: 1個 300円（税込）。表記は既存商品と同じ「◯◯円（税込）」に揃える。
    price: { amount: 300, currency: 'JPY', taxIncluded: true, display: '1個 300円（税込）' },
    salesLocationIds: [JINYA_MARKET_ID],
    story:
      '特製のもちもち求肥と、やさしい甘さの白あんに、完熟シャインマスカットを丸ごと包みました。みずみずしい果実と、やわらかな求肥を一緒に楽しめる季節の大福です。',
    // 原材料・保存方法はHuman確認済み。賞味期限・アレルゲン・産地はHuman未確定なので設定しない。
    ingredients: 'シャインマスカット、白玉粉、砂糖、白あん、トレハロース',
    storage: '冷蔵庫（10℃以下）保存',
    commerce: unavailableCommerce(),
    images: [
      {
        src: '/images/shine-muscat-daifuku-main.webp',
        alt: 'シャインマスカットを丸ごと包んだ山田もち店のシャインマスカット大福の断面',
        role: 'primary',
        sourceType: 'original_photo',
      },
      {
        src: '/images/shine-muscat-daifuku-making.webp',
        alt: '山田もち店で仕上げたシャインマスカット大福',
        role: 'gallery',
        sourceType: 'original_photo',
      },
      {
        src: '/images/shine-muscat-daifuku-sales.webp',
        alt: '個包装した山田もち店のシャインマスカット大福',
        role: 'gallery',
        sourceType: 'original_photo',
      },
    ],
    status: 'draft',
  },
  {
    id: 'shin-yomogi-mochi',
    slug: 'shin-yomogi-mochi',
    name: '新草餅',
    category: 'mochi',
    seasonality: 'seasonal',
    salesPeriod: { display: '5月〜6月', startMonth: 5, endMonth: 6 },
    availabilityStatus: 'unknown',
    salesLocationIds: [JINYA_MARKET_ID],
    commerce: {
      status: 'available',
      offers: [
        { channelId: 'base', status: 'confirmed', offerLabel: '個別商品' },
        { channelId: 'tabechoku', status: 'confirmed', offerLabel: '4袋セット' },
        { channelId: 'pokemaru', status: 'confirmed', offerLabel: '4袋セット' },
      ],
    },
    images: [],
    status: 'draft',
  },
  {
    id: 'ao-hoba-mochi',
    slug: 'ao-hoba-mochi',
    name: '青朴葉餅',
    category: 'mochi',
    seasonality: 'seasonal',
    salesPeriod: {
      display: '7月〜8月中旬',
      startMonth: 7,
      endMonth: 8,
      note: '8月15日ごろまで',
    },
    // Human確認済み（2026-08-28）: 2026年の販売は8月中旬で終了。
    availabilityStatus: 'ended',
    salesLocationIds: [JINYA_MARKET_ID],
    notes: ['2026年の販売は8月中旬で終了しました'],
    commerce: unavailableCommerce(),
    images: [],
    status: 'draft',
  },
];

/** Existing regular mochi are referenced, not duplicated as seasonal records. */
export const productCalendarReferences: ProductCalendarReference[] = [
  'plain',
  'yomogi',
  'sansyokumame',
  'kombu',
  'tamari',
  'ebi',
].map((productId) => ({
  productId,
  seasonality: 'year_round',
  availabilityStatus: 'available',
}));

/** May–June new grass mochi replaces, but never mutates, the regular yomogi record in the view. */
export const seasonalReplacementRules: SeasonalReplacementRule[] = [
  {
    id: 'new-grass-mochi-replaces-yomogi',
    replacedProductId: 'yomogi',
    replacementSeasonalProductId: 'shin-yomogi-mochi',
    months: [5, 6],
  },
];
