export const honokaName = '穂ノ菓';

const editedPhotoCaption = '商品イメージ（AI加工）';

const applePieCut = {
  src: '/images/honoka-apple-pie-cut.webp',
  alt: '皮ごと煮た紅玉の赤いフィリングがのぞくアップルパイの断面',
  caption: editedPhotoCaption,
};

export const honokaSlides = [
  applePieCut,
  { src: '/images/shop-strawberry-daifuku-cut.jpg', alt: '苺大福の断面' },
  {
    src: '/images/honoka-cookie-sandwich-stack.webp',
    alt: '木の板に重ねた、白いクリームを挟んだ四角いクッキーサンド',
  },
];

type HonokaSweet = {
  slug: string;
  name: string;
  headline: string;
  story: string[];
  photo: { src: string; alt: string; caption?: string };
  detailPhoto?: { src: string; alt: string };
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
    detailPhoto: applePieCut,
    headline: '朝市を歩きながら、片手でひとつ。',
    story: [
      'コロナ禍のころ、同じ陣屋前朝市に出店するりんご農家さんから、二等品の紅玉の買い手が見つからず、困っていると聞きました。',
      '当時、山田もち店には食べ歩きのできるお菓子がありませんでした。紅玉は、アップルパイによく合うりんご。それなら、片手におさまる小さなパイにしてみよう。そうして、山田もち店のアップルパイが生まれました。',
      '切り口の赤は、紅玉を皮ごと煮込んだ色。りんごそのものの味を楽しんでほしくて、シナモンもカスタードクリームも加えず、真っ赤なフィリングをパイ生地で包みました。',
    ],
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
    headline: 'お米から、贈りたくなるお菓子を。',
    story: [
      'お米を使って、どんなお菓子が作れるだろう。そこで選んだのは、玄米粉でした。小麦粉を使わずに焼いたクッキーには、玄米の香ばしさと、ほのかな苦みがあります。',
      'そのほろ苦さによく合うのが、なめらかなレアチーズクリーム。やわらかな求肥と一緒に、二枚のクッキーで挟みました。抹茶味やチョコレート味も検討中です。',
      'ひと口食べたときに、ふと誰かの顔が浮かんで、あの人にも贈りたいと思ってもらえたら。そんな贈り物を目指して、お菓子の試作と一緒に、パッケージづくりも進めています。',
    ],
    purchaseUrl: null,
  },
];

export const honokaNotice = honokaSweets.some((sweet) => sweet.purchaseUrl)
  ? 'お取り寄せできるお菓子をご紹介します。'
  : 'オンライン販売は、現在準備中です。';
