export const honokaName = '穂ノ菓';

type HonokaSweet = {
  slug: string;
  name: string;
  description: string;
  // 山田もち店のBASEで注文を受けられるようになった商品のURLを設定する。
  purchaseUrl: string | null;
};

export const honokaSweets: HonokaSweet[] = [
  {
    slug: 'apple-pie',
    name: 'アップルパイ',
    description: 'パイ生地でりんごを包み、こんがりと焼き上げた、山田もち店のアップルパイです。',
    purchaseUrl: null,
  },
  {
    slug: 'cookie-sandwich',
    name: 'クッキーサンド',
    description:
      'レアチーズクリームにやわらかな求肥を合わせ、クッキーでサンドしました。クリームのなめらかさと、求肥のもちっとした食感をひと口に。',
    purchaseUrl: null,
  },
];

export const honokaNotice = honokaSweets.some((sweet) => sweet.purchaseUrl)
  ? 'お取り寄せできるお菓子をご紹介します。'
  : 'オンライン販売は、現在準備中です。';
