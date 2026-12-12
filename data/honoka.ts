export const honokaName = '穂ノ菓';

type HonokaSweet = {
  slug: string;
  name: string;
  description: string;
  photo: { src: string; alt: string; concept: boolean };
  // 山田もち店のBASEで注文を受けられるようになった商品のURLを設定する。
  purchaseUrl: string | null;
};

export const honokaSweets: HonokaSweet[] = [
  {
    slug: 'apple-pie',
    name: 'アップルパイ',
    photo: {
      src: '/images/honoka-apple-pie-concept.webp',
      alt: '焼き色のついたアップルパイの断面イメージ',
      concept: true,
    },
    description: 'パイ生地でりんごを包み、こんがりと焼き上げた、山田もち店のアップルパイです。',
    purchaseUrl: null,
  },
  {
    slug: 'cookie-sandwich',
    name: 'クッキーサンド',
    photo: {
      src: '/images/honoka-cookie-sandwich-concept.webp',
      alt: '求肥入りクッキーサンドの断面イメージ',
      concept: true,
    },
    description:
      'なめらかなレアチーズクリームとやわらかな求肥を、クッキーで挟むお菓子を試作しています。',
    purchaseUrl: null,
  },
];

export const honokaNotice = honokaSweets.some((sweet) => sweet.purchaseUrl)
  ? 'お取り寄せできるお菓子をご紹介します。'
  : 'オンライン販売は、現在準備中です。';
