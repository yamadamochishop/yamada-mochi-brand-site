export const honokaName = '穂ノ菓';

const editedPhotoCaption = '商品イメージ（AI加工）';

export const honokaSlides = [
  {
    src: '/images/honoka-apple-pie-cut.webp',
    alt: '香ばしく焼いたパイの断面からのぞく赤いりんご',
    caption: editedPhotoCaption,
  },
  { src: '/images/shop-strawberry-daifuku-cut.jpg', alt: '苺大福の断面' },
  {
    src: '/images/honoka-cookie-sandwich-stack.webp',
    alt: '木の板に重ねた、白いクリームを挟んだ四角いクッキーサンド',
  },
];

type HonokaSweet = {
  slug: string;
  name: string;
  description: string;
  photo: { src: string; alt: string; caption?: string };
  // 山田もち店のBASEで注文を受けられるようになった商品のURLを設定する。
  purchaseUrl: string | null;
};

export const honokaSweets: HonokaSweet[] = [
  {
    slug: 'apple-pie',
    name: 'アップルパイ',
    photo: {
      src: '/images/honoka-apple-pie.webp',
      alt: 'こんがり焼けた生地の切れ目からりんごがのぞくアップルパイ',
      caption: editedPhotoCaption,
    },
    description: 'パイ生地でりんごを包み、こんがりと焼き上げた、山田もち店のアップルパイです。',
    purchaseUrl: null,
  },
  {
    slug: 'cookie-sandwich',
    name: 'クッキーサンド',
    photo: {
      src: '/images/honoka-cookie-sandwich.webp',
      alt: '朱色の皿に載せた、白いレアチーズクリームを挟んだクッキーサンド',
      caption: editedPhotoCaption,
    },
    description:
      'なめらかなレアチーズクリームとやわらかな求肥を、クッキーで挟むお菓子を試作しています。',
    purchaseUrl: null,
  },
];

export const honokaNotice = honokaSweets.some((sweet) => sweet.purchaseUrl)
  ? 'お取り寄せできるお菓子をご紹介します。'
  : 'オンライン販売は、現在準備中です。';
