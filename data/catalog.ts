export type Product = {
  slug: string;
  name: string;
  cardName: string;
  english: string;
  catchcopy: string;
  short: string;
  story: string;
  image: string;
  imageAlt?: string;
  cardImage?: string;
  cardImageAlt?: string;
  accent: string;
  baseUrl: string;
  price: string;
  content: string;
  ingredients: string;
  shelfLife: string;
  storage: string;
  afterOpening: string;
  frozenStorage: string;
  allergy: string;
  shipping: string;
  traits: { title: string; text: string }[];
  ways: { title: string; text: string }[];
  ownerRecommendation: string;
  recommendedFor: string[];
  related: string[];
  seo: {
    title: string;
    description: string;
  };
};

export type CatalogSet = {
  slug: string;
  name: string;
  cardName: string;
  image: string;
  baseUrl: string;
  price: string;
  content: string;
  packaging: string;
  ingredients: string;
  allergy: string;
  shelfLife: string;
  storage: string;
  shipping: string;
  seo: {
    title: string;
    description: string;
  };
};

export const products: Product[] = [
  {
    slug: 'plain',
    name: 'プレーン',
    cardName: 'プレーン',
    english: 'Plain',
    catchcopy: '米のおいしさを、そのまま味わう。',
    short: '飛騨高山で育てたもち米の甘みを、まっすぐに。',
    story:
      '山田もち店のすべての味の土台になる、いちばん基本の白もちです。飛騨高山の千島町・越後町で家族が育てたもち米「たかやまもち」を100％使用し、米の甘み、粘り、香りをまっすぐに味わえるよう仕上げました。焼くと表面は香ばしく、中はやわらかく伸び、朝市で出会う素朴なおいしさがご自宅の食卓にも広がります。初めての方にも、贈り物にも選びやすい定番です。',
    image: '/images/lineup-plain.jpg',
    imageAlt: '山田もち店の白切り餅',
    cardImage: '/images/lineup-plain.jpg',
    cardImageAlt: '山田もち店の白切り餅',
    accent: '#efe9dc',
    baseUrl: 'https://yamadamochi.thebase.in/items/42083183',
    price: '440円（税込）',
    content: '200g（4枚）',
    ingredients: 'もち米（岐阜県高山市産）',
    shelfLife: '製造日より8日',
    storage: '直射日光・高温多湿を避けてください。',
    afterOpening: '開封後は密封して冷蔵し、早めにお召し上がりください。',
    frozenStorage: '長期保存する場合は1枚ずつ包んで冷凍してください。',
    allergy: 'なし',
    shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
    traits: [
      { title: '甘み', text: '自家栽培もち米「たかやまもち」の自然な甘み' },
      { title: '香り', text: '焼いた瞬間に立つ、米の素直な香ばしさ' },
      { title: '食感', text: '外は香ばしく、中はなめらかにもっちり' },
      { title: '使いやすさ', text: '甘い味にも食事にも合わせやすい基本の味' },
    ],
    ways: [
      { title: '焼き餅', text: 'まずは焼きたてを、そのままシンプルに。' },
      { title: '海苔と醤油', text: '焼いたお餅に海苔と醤油を合わせる、親しみのある食べ方です。' },
      { title: 'お雑煮', text: 'お正月や季節の汁物に加えて楽しめます。' },
      { title: 'ぜんざい', text: '甘いものが食べたい時は、ぜんざいにも合わせられます。' },
    ],
    ownerRecommendation:
      '最初の一枚は、ぜひ何もつけずに焼いてみてください。たかやまもち100％の甘みと香りが一番よくわかります。',
    recommendedFor: ['初めての方', 'ご自宅用', 'お子様のいる家庭', '贈り物'],
    related: ['yomogi', 'sansyokumame', 'kombu'],
    seo: {
      title: '白もち（プレーン）｜お雑煮に合う飛騨高山の切り餅',
      description:
        '飛騨高山で自家栽培したもち米「たかやまもち」100％の白もち。お正月のお雑煮や磯辺焼きに。山田もち店の4枚入り（200g）の切り餅を通販でお求めいただけます。',
    },
  },
  {
    slug: 'yomogi',
    name: '草餅',
    cardName: '草餅',
    english: 'Yomogi',
    catchcopy: '春の香りを、ひとくち。',
    short: 'よもぎの香りを楽しむ、春の風味のお餅。',
    story:
      'よもぎの清らかな香りを、もち米の甘みと一緒に楽しむ草餅です。焼きはじめると、青くやさしい香りがふわりと立ち、どこか懐かしい春の風景を思わせます。自家栽培の「たかやまもち」が持つ素朴な甘みと、よもぎのほろ苦い余韻がほどよく重なり、あんこやきな粉とも相性のよい一枚。お茶の時間にも、贈り物にもおすすめです。',
    image: '/images/lineup-yomogi.jpg',
    imageAlt: 'よもぎを練り込んだ草切り餅',
    accent: '#8b9b67',
    baseUrl: 'https://yamadamochi.thebase.in/items/42083333',
    price: '440円（税込）',
    content: '200g（4枚）',
    ingredients: 'もち米（岐阜県高山市産）、よもぎ、重曹',
    shelfLife: '製造日より8日',
    storage: '直射日光・高温多湿を避けてください。',
    afterOpening: '開封後は密封して冷蔵し、早めにお召し上がりください。',
    frozenStorage: '長期保存する場合は1枚ずつ包んで冷凍してください。',
    allergy: 'なし',
    shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
    traits: [
      { title: '香り', text: 'よもぎの青く清らかな香り' },
      { title: '甘み', text: 'もち米の甘さとよもぎのほろ苦さ' },
      { title: '食感', text: 'なめらかで、焼くとやわらかく伸びる' },
      { title: '余韻', text: '食後にふわりと残る春らしい風味' },
    ],
    ways: [
      { title: '焼き餅', text: '軽く焼いて、よもぎの香りを楽しみます。' },
      { title: 'あんこ', text: '小豆の甘みとよもぎの香りがよく合います。' },
      { title: 'きな粉', text: '香ばしさを重ねて、やさしいおやつに。' },
      { title: '軽く焼いて', text: '焼き目を少しつけると、香りがより立ちます。' },
    ],
    ownerRecommendation:
      '焼き目は軽めに。よもぎの香りが立ったところで、あんこを少し添えるのもおすすめです。',
    recommendedFor: ['草餅が好きな方', '贈り物', 'お茶の時間', 'リピーター'],
    related: ['plain', 'sansyokumame', 'tamari'],
    seo: {
      title: '草餅（よもぎ餅）｜あんこやきな粉に合う飛騨高山の切り餅',
      description:
        'よもぎの香りと、飛騨高山で自家栽培したもち米「たかやまもち」の甘みを楽しむ草餅。軽く焼いて、あんこやきな粉と。山田もち店の4枚入り（200g）の切り餅を通販でお求めいただけます。',
    },
  },
  {
    slug: 'sansyokumame',
    name: '三色豆餅',
    cardName: '三色豆餅',
    english: 'Sansyokumame',
    catchcopy: '豆の甘みと、もちのやさしさ。',
    short: '黒豆・青大豆・大豆の甘みを楽しむ一枚。',
    story:
      '黒豆・青大豆・大豆を散りばめた、見た目にも楽しい豆もちです。噛むたびに豆のほくほくとした食感と自然な甘みが広がり、自家栽培もち米のやさしい甘さと重なります。彩りがあるので詰め合わせにも映え、贈り物にも選びやすい一枚。朝食やお茶の時間に、少しだけ特別感のあるお餅として楽しんでいただけます。',
    image: '/images/lineup-sansyokumame.jpg',
    imageAlt: '三種類の豆を練り込んだ三色豆切り餅',
    accent: '#c49a62',
    baseUrl: 'https://yamadamochi.thebase.in/items/42083299',
    price: '440円（税込）',
    content: '200g（4枚）',
    ingredients: 'もち米（岐阜県高山市産）、大豆、黒豆、青大豆、食塩',
    shelfLife: '製造日より8日',
    storage: '直射日光・高温多湿を避けてください。',
    afterOpening: '開封後は密封して冷蔵し、早めにお召し上がりください。',
    frozenStorage: '長期保存する場合は1枚ずつ包んで冷凍してください。',
    allergy: '（一部に大豆を含む）',
    shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
    traits: [
      { title: '甘み', text: '三種の豆ともち米の自然な甘み' },
      { title: '香り', text: '焼いた豆のほのかな香ばしさ' },
      { title: '食感', text: 'もちもちの中に豆のほくほく感' },
      { title: '見た目', text: '彩りがあり、ギフトにも映える' },
    ],
    ways: [
      { title: '焼き餅', text: '焼くと豆の香ばしさと食感を楽しめます。' },
      { title: '海苔と醤油', text: '豆の風味を生かした、食事にも合う食べ方です。' },
      { title: 'バター醤油', text: '焼いたお餅に少量のバターと醤油を合わせる食べ方です。' },
    ],
    ownerRecommendation:
      '豆の香ばしさを楽しむなら、表面が少し色づくまで焼くのがおすすめです。何もつけずにどうぞ。',
    recommendedFor: ['豆もちが好きな方', '贈り物', '朝食', 'ご年配の方'],
    related: ['plain', 'yomogi', 'tamari'],
    seo: {
      title: '三色豆餅｜黒豆・青大豆・大豆入りの飛騨高山の切り餅',
      description:
        '黒豆・青大豆・大豆のほくほくした食感と、自家栽培もち米「たかやまもち」のやさしい甘み。焼くと豆が香ばしく、彩りは贈りものにも。山田もち店の4枚入り（200g）の切り餅を通販でお求めいただけます。',
    },
  },
  {
    slug: 'kombu',
    name: '昆布餅',
    cardName: '昆布餅',
    english: 'Kombu',
    catchcopy: '旨みが、あとを引く。',
    short: '昆布の旨みを練り込んだ、食事にも合うお餅。',
    story:
      '昆布の旨みとほどよい塩気を、自家栽培もち米の甘みの中に閉じ込めた昆布餅です。焼くと昆布の香りがふわりと立ち、噛むほどにじんわりと旨みが広がります。甘いお餅とは違い、食事の一品として楽しめるのも魅力。お雑煮や汁物にも合わせやすく、いつもの食卓に飛騨高山の朝市らしい素朴なおいしさを添えてくれます。',
    image: '/images/lineup-kombu.jpg',
    imageAlt: '昆布を練り込んだ昆布切り餅',
    accent: '#51594a',
    baseUrl: 'https://yamadamochi.thebase.in/items/42083403',
    price: '440円（税込）',
    content: '200g（4枚）',
    ingredients: 'もち米（岐阜県高山市産）、昆布、食塩',
    shelfLife: '製造日より8日',
    storage: '直射日光・高温多湿を避けてください。',
    afterOpening: '開封後は密封して冷蔵し、早めにお召し上がりください。',
    frozenStorage: '長期保存する場合は1枚ずつ包んで冷凍してください。',
    allergy: 'なし',
    shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
    traits: [
      { title: '旨み', text: '昆布のじんわりした旨みと塩気' },
      { title: '香り', text: '焼いた時に立つ、やさしい磯の香り' },
      { title: '食感', text: 'もちのやわらかさに昆布のアクセント' },
      { title: '相性', text: '汁物にも合わせやすい食事向けの味' },
    ],
    ways: [
      { title: '焼き餅', text: '焼いて、昆布の旨みをシンプルに楽しみます。' },
      { title: 'お雑煮', text: '出汁との相性が良い一枚です。' },
      { title: '汁物', text: '焼いたお餅を、お吸い物などの汁物に加えて楽しめます。' },
      { title: '海苔と醤油', text: '海苔と少量の醤油を合わせても楽しめます。' },
    ],
    ownerRecommendation: '甘い味付けより、醤油を少しだけ。昆布の旨みともち米の甘みが引き立ちます。',
    recommendedFor: ['甘くない餅が好きな方', 'お酒のあと', 'ご自宅用', 'お雑煮'],
    related: ['plain', 'tamari', 'ebi'],
    seo: {
      title: '昆布餅｜お雑煮や汁物に合う飛騨高山の切り餅',
      description:
        '昆布の旨みとほどよい塩気を練り込んだ、食事に合う昆布餅。お雑煮や汁物にもおすすめです。飛騨高山・山田もち店の4枚入り（200g）の切り餅を通販でお求めいただけます。',
    },
  },
  {
    slug: 'tamari',
    name: 'たまり餅',
    cardName: 'たまり餅',
    english: 'Tamari',
    catchcopy: '焼けば、香ばしさが広がる。',
    short: 'たまり醤油の香ばしさが楽しめる一枚。',
    story:
      '醤油の香ばしさを練り込んだ、味わい深い切り餅です。焼き網にのせると、こんがりとした香りがふわっと広がり、思わず食欲を誘います。何もつけなくてもおいしく、忙しい朝や小腹が空いた時にも食べやすい一枚。焼いた瞬間の香ばしさが楽しめる、山田もち店の定番の味です。',
    image: '/images/lineup-tamari.jpg',
    imageAlt: 'たまり醤油を練り込んだたまり切り餅',
    accent: '#73512f',
    baseUrl: 'https://yamadamochi.thebase.in/items/42083448',
    price: '440円（税込）',
    content: '200g（4枚）',
    ingredients: 'もち米（岐阜県高山市産）、醤油',
    shelfLife: '製造日より8日',
    storage: '直射日光・高温多湿を避けてください。',
    afterOpening: '開封後は密封して冷蔵し、早めにお召し上がりください。',
    frozenStorage: '長期保存する場合は1枚ずつ包んで冷凍してください。',
    allergy: '（一部に大豆・小麦を含む）',
    shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
    traits: [
      { title: '香ばしさ', text: '焼いた時に広がる醤油の香り' },
      { title: '味わい', text: '何もつけずに楽しめるほどよい塩味' },
      { title: '食感', text: '外はこんがり、中はもっちり' },
      { title: '満足感', text: '軽食にもなるしっかりした一枚' },
    ],
    ways: [
      { title: '焼き餅', text: '焼くだけで、たまり醤油の香ばしさを楽しめます。' },
      { title: '海苔巻き', text: '香ばしさに海苔の風味を重ねる定番の食べ方です。' },
      { title: 'バター醤油', text: '少し贅沢なおやつや軽食に。' },
      { title: 'チーズ焼き', text: '焼いたお餅にチーズをのせて、軽く焼く食べ方です。' },
    ],
    ownerRecommendation:
      '焼きすぎない程度に、表面をこんがり。醤油の香りが立ったタイミングが食べごろです。',
    recommendedFor: ['香ばしい味が好きな方', '朝食', '軽食', 'リピーター'],
    related: ['plain', 'kombu', 'ebi'],
    seo: {
      title: 'たまり餅｜焼くだけで香ばしい醤油味の飛騨高山の切り餅',
      description:
        '醤油の香ばしさを練り込んだ、山田もち店の定番のたまり餅。何もつけずに焼くだけで、朝食や小腹がすいた時にも。飛騨高山の4枚入り（200g）の切り餅を通販でお求めいただけます。',
    },
  },
  {
    slug: 'ebi',
    name: '黒ごま海老餅',
    cardName: '黒ごま海老餅',
    english: 'Ebi',
    catchcopy: '香ばしさ、重なる。',
    short: '海老と黒ごまの香ばしさを楽しむ一枚。',
    story:
      'アキアミ（えび）の旨みと黒ごまの香ばしさを重ねた、彩りのある切り餅です。焼くとえびの香りが立ち、黒ごまの風味とほどよい塩味があとからふわりと広がります。見た目にもやさしい紅色で、詰め合わせの中でも印象に残る一枚。お正月や贈り物はもちろん、普段の食卓にも少し華やかさを添えてくれるお餅です。',
    image: '/images/lineup-ebi.jpg',
    imageAlt: '黒ごまと海老を練り込んだ切り餅',
    accent: '#d47d63',
    baseUrl: 'https://yamadamochi.thebase.in/items/42083499',
    price: '440円（税込）',
    content: '200g（4枚）',
    ingredients: 'もち米（岐阜県高山市産）、干し海老、黒ごま、食塩',
    shelfLife: '製造日より8日',
    storage: '直射日光・高温多湿を避けてください。',
    afterOpening: '開封後は密封して冷蔵し、早めにお召し上がりください。',
    frozenStorage: '長期保存する場合は1枚ずつ包んで冷凍してください。',
    allergy: '（原料の一部に、えび、ごまを含む）',
    shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
    traits: [
      { title: '香り', text: 'アキアミ（えび）と黒ごまの香ばしさ' },
      { title: '彩り', text: '淡い紅色が食卓に映える' },
      { title: '味わい', text: '塩気と旨みのほどよいバランス' },
      { title: '相性', text: 'お雑煮や焼き餅におすすめ' },
    ],
    ways: [
      { title: '焼き餅', text: '焼きたてで、海老と黒ごまの香りを楽しみます。' },
      { title: 'お雑煮', text: 'お雑煮などの汁物に加えて楽しめます。' },
      { title: '醤油少々', text: '海老とごまの香ばしさがさらに引き立ちます。' },
      { title: '海苔と醤油', text: '味付けは控えめにして、香りを生かします。' },
    ],
    ownerRecommendation:
      '海老の香りが立つので、焼きたてをすぐに。塩味があるため、味付けは控えめで十分です。',
    recommendedFor: ['香ばしい味が好きな方', '贈り物', 'お正月', '詰め合わせ'],
    related: ['kombu', 'tamari', 'sansyokumame'],
    seo: {
      title: '黒ごま海老餅｜えびと黒ごまが香ばしい飛騨高山の切り餅',
      description:
        'アキアミ（えび）の旨みと黒ごまの香ばしさを重ねた、紅色の切り餅。お正月や贈りもの、詰め合わせにも。飛騨高山・山田もち店の4枚入り（200g）の切り餅を通販でお求めいただけます。',
    },
  },
];

const commonSetDetails = {
  image: '/images/latest-sixset-field.webp',
  ingredients:
    'プレーン、草餅、三色豆餅、たまり餅、昆布餅、黒ごま海老餅の各商品情報をご確認ください。',
  shelfLife: '製造日より8日',
  storage: '直射日光・高温多湿を避けてください。',
  shipping: '常温便 / 通常、ご注文から3〜5営業日以内に発送',
} as const;

/** Human確認済みの正式な公開URL（2026-10-04）。商品IDを推測しない。 */
const confirmedSetBaseUrls = {
  '6-ambient-home': 'https://yamadamochi.thebase.in/items/149543143',
  '6-ambient-gift': 'https://yamadamochi.thebase.in/items/160959142',
  '12-ambient-home': 'https://yamadamochi.thebase.in/items/149544078',
  '12-ambient-gift': 'https://yamadamochi.thebase.in/items/160959167',
  '6-frozen-home': 'https://yamadamochi.thebase.in/items/160965806',
  '12-frozen-home': 'https://yamadamochi.thebase.in/items/160965880',
  '6-frozen-gift': 'https://yamadamochi.thebase.in/items/160965827',
  '12-frozen-gift': 'https://yamadamochi.thebase.in/items/160965932',
};

export const catalogSets: CatalogSet[] = [
  {
    slug: 'six-flavor-gift',
    name: '飛騨高山 朝市の切り餅 6種類食べ比べセット',
    cardName: '6種類食べ比べセット',
    ...commonSetDetails,
    baseUrl: confirmedSetBaseUrls['6-ambient-gift'],
    price: '2,840円（税込）',
    content: '200g × 6袋',
    packaging: '贈りもの用ギフト箱・熨斗対応',
    allergy: 'えび・ごま・大豆・小麦',
    shelfLife: '常温：製造日より8日 / 冷凍保存の目安：約3か月',
    storage: '常温便は直射日光・高温多湿を避け、冷凍便は冷凍で保存してください。',
    shipping: '常温便 / 冷凍便（それぞれ送料別）',
    seo: {
      title: '飛騨高山 朝市の切り餅 6種類食べ比べセット｜山田もち店',
      description:
        '飛騨高山・陣屋前朝市で親しまれる6種類の切り餅を各1袋、贈りもの用ギフト箱に詰めた食べ比べセットです。常温便・冷凍便、熨斗に対応しています。',
    },
  },
  {
    slug: 'choice-six-set',
    name: '選べる6袋セット',
    cardName: '選べる6袋セット',
    ...commonSetDetails,
    baseUrl: 'https://yamadamochi.thebase.in/items/149543351',
    price: '2,640円（税込）',
    content: '200g × 6袋',
    packaging: 'ギフトボックス入り',
    allergy:
      '選択された商品のアレルゲンをご確認ください。各商品の詳細ページに原材料・アレルゲンを掲載しています。',
    seo: {
      title: '選べる6袋セット｜山田もち店',
      description: '6種類の切り餅から、お好きな味を合計6袋選べるセットです。',
    },
  },
  {
    slug: 'twelve-set',
    name: '12袋セット',
    cardName: '12袋セット',
    ...commonSetDetails,
    baseUrl: confirmedSetBaseUrls['12-ambient-gift'],
    price: '5,480円（税込）',
    content: '200g × 12袋',
    allergy: 'えび・ごま・大豆・小麦',
    packaging: '贈りもの用ギフト箱・熨斗対応',
    shelfLife: '常温：製造日より8日 / 冷凍保存の目安：約3か月',
    storage: '常温便は直射日光・高温多湿を避け、冷凍便は冷凍で保存してください。',
    shipping: '常温便 / 冷凍便（それぞれ送料別）',
    seo: {
      title: '12袋セット｜山田もち店',
      description: '飛騨高山の切り餅6種類を各2袋、合計12袋詰め合わせたセットです。',
    },
  },
];

export const catalog = [...products, ...catalogSets] as const;
export const sixFlavorGift = catalogSets[0];

/** Human確定仕様（2026-10-04）。新8商品の購入先はHuman確認済みの個別URL。 */
export const slicesPerBag = 4;
export const setLineup = [
  { bags: 6, quantityPerFlavor: 1, homePrice: '2,640円（税込）', gift: catalogSets[0] },
  { bags: 12, quantityPerFlavor: 2, homePrice: '5,280円（税込）', gift: catalogSets[2] },
] as const;

export const frozenDispatchNote =
  '現在は、ご注文後に製造・真空包装・冷凍した商品を、冷凍便で発送しています。';
export const frozenStorageNote =
  '真空パックのまま冷凍保存できます。冷凍保存の目安は約3か月です。開封後は1枚ずつラップして冷凍してください。';
export const frozenCookingNote =
  '冷凍したお餅は500Wの電子レンジで約30秒、軽く温めて半解凍してから、トースターで焼き色がつくまで焼きます。機種・餅の大きさにより時間を調整してください。';
export const separateShippingNote =
  '※常温商品と冷凍商品を同時にご購入の場合、別便でのお届けとなるため、それぞれに送料がかかります。';

export const fixedSetVariants = setLineup.flatMap((set) =>
  (['常温便', '冷凍便'] as const).flatMap((delivery) =>
    (['ご自宅用', '贈りもの用'] as const).map((purpose) => {
      const id =
        `${set.bags}-${delivery === '常温便' ? 'ambient' : 'frozen'}-${purpose === 'ご自宅用' ? 'home' : 'gift'}` as const;
      return {
        id,
        name: `【${delivery}・${purpose}】飛騨高山の切り餅 6種食べ比べ｜${set.bags}袋${purpose === 'ご自宅用' ? 'セット' : 'ギフト'}`,
        bags: set.bags,
        quantityPerFlavor: set.quantityPerFlavor,
        delivery,
        purpose,
        price: purpose === 'ご自宅用' ? set.homePrice : set.gift.price,
        content: `200g（${slicesPerBag}枚入り）× ${set.bags}袋`,
        packaging:
          purpose === 'ご自宅用' ? 'ギフト箱なし・配送用段ボール' : '贈りもの用ギフト箱・熨斗対応',
        image: purpose === 'ご自宅用' ? '/images/latest-six-flavors-light.webp' : set.gift.image,
        baseUrl: confirmedSetBaseUrls[id],
        // 在庫は同期していない。schemaにはavailabilityを出さない。
      };
    }),
  ),
);

export type FixedSetVariant = (typeof fixedSetVariants)[number];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slugs: string[]) {
  return slugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));
}
