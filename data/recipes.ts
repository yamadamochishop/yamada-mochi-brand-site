import { frozenCookingNote } from './catalog.ts';
import type { RecipeRecord } from '../types/content-model.ts';

const trialNotice =
  '山田もち店ではまだ試作していないアレンジ案です。分量と加熱時間は目安です。お餅の厚みや調理器具に合わせて調整してください。';
const mochiCaution = 'お餅は小さく切り、一度に口に入れず、少しずつよくかんでお召し上がりください。';

/**
 * Recipe Hub の公開レシピ。
 *
 * 山田家で親しんできた食べ方、旧山田もち店サイトで公開していたレシピ、
 * 調査した定番アレンジのうちHumanが掲載を承認した内容で構成する。
 * 次の値は確認が取れていないため、推測で設定しない。
 *
 * - `servings`（人数）
 * - `cookingTimeMinutes`（調理時間）
 * - `allergens`（アレルゲン表示は各商品ページの正本を参照する）
 * - `difficulty`（難易度）
 * - `mainImage` / `stepImages`（レシピ写真は未撮影）
 *
 * 写真が用意でき次第 `mainImage` を追加すると、詳細ページのHEROと
 * Recipe構造化データが自動的に有効になる（`lib/recipe-page.ts` を参照）。
 *
 * `tags` は本文に書かれている調理法・味・食べる場面だけから付ける（検索・絞り込み用）。
 * `publishedAt` は最初の成功したProduction公開日。事実を確認できない場合は省略する。
 * `featured` / `popularity` は未設定。Search Console・GA4の実測が取れてから
 * `docs/recipes/YM-009-recipe-hub-ver2.md` の手順で転記する。
 */
export const recipes: RecipeRecord[] = [
  {
    id: 'mochi-yakikata',
    slug: 'mochi-yakikata',
    title: 'お餅のおいしい焼き方',
    description:
      '山田もち店のお餅は、まず焼くところから。ご家庭のトースターでおいしく焼くための、いちばん基本の焼き方です。フライパンや電子レンジを使う方法、冷凍したお餅の解凍・焼き方もあわせてご紹介します。',
    intro: [
      '餅屋の台所では、焼き色だけでなく、お餅全体がやわらかくなったかを見て焼き上がりを判断しています。トースター・フライパン・電子レンジそれぞれの焼き方と、焦げやくっつきを防ぐコツをまとめました。',
    ],
    mainImage: {
      src: '/images/recipes/mochi-yakikata.webp',
      alt: '香ばしく焼き色をつけた切り餅の盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['トースター', 'フライパン', '電子レンジ', '基本の焼き方'],
    ingredients: [{ name: '山田もち店の切り餅', amount: '適量' }],
    stepsTitle: 'トースターで焼く（基本）',
    steps: [
      { position: 1, instruction: 'お餅の表面を、さっと水で濡らします。' },
      { position: 2, instruction: 'トースター（1000W）で4〜5分を目安に焼きます。' },
      {
        position: 3,
        instruction:
          '表面に軽く焼き色がつき、中までやわらかくなれば食べ頃です。硬ければ様子を見ながら追加で加熱します。',
      },
    ],
    notes: [
      'お餅の表面に割れ目ができ、そこからぷくっと膨らんできた頃が、食べ頃の一つの目安です。ただし、必ずしも大きく膨らむわけではありません。焼き色だけで判断せず、お餅全体がやわらかくなっているか確認してください。',
      'トースターによって火力が違うため、時間は目安です。',
      '焦げそうなのに中心が硬い場合は、火を止めて庫内の余熱で少し置きます。',
      'フッ素樹脂加工のフライパンは比較的くっつきにくく、少量の油を使うことでもくっつきを軽減できます。',
    ],
    cautions: [
      'トースターでは、お餅の表面にサラダ油をほんの少し薄く塗る方法もあります。その場合は、機器の取扱説明書で油を使った調理が認められていること、使用できる受け皿を使うこと、油がヒーターに垂れないことを必ず確認してください。',
      'アルミホイルやクッキングシートを使う場合は、機器と資材それぞれの取扱説明書・使用条件に従ってください。',
      'お餅がくっついてしまったときは、加熱を止め、安全を確認してから、フライ返しなどで端から丁寧にはがしてください。',
    ],
    // Recipe構造化データの手順（recipeInstructions）は上の主工程だけ。
    // ここに並べる別の焼き方はvariationとして表示のみに使い、構造化データへは混ぜない。
    variationsTitle: 'ほかの焼き方・解凍方法',
    variations: [
      {
        anchorId: 'toaster-microwave',
        title: '電子レンジで温めてからトースターで焼く',
        text: '切り餅を耐熱皿にのせ、ラップをせずに500Wの電子レンジで30秒ほど温めてから（切り餅1枚の目安）、トースターで焼きます。先に温めておくと、表面が焦げる前に中心までやわらかくなりやすく、ふっくらと仕上がります。焼き時間は焼き色を確認しながら調整してください。加熱後のお餅が焼き網から垂れないよう、機器の説明書に従い、使用できる受け皿を使ってください。この下準備は冷凍していないお餅のためのもので、冷凍したお餅の半解凍とは目的が異なります。',
      },
      {
        anchorId: 'frying-pan-oil',
        legacyAnchorIds: ['variation-1'],
        title: 'フライパンで焼く（油あり）',
        text: 'フライパンにサラダ油を薄くひき、軽く温めてからお餅を並べます。中火で4分ほど焼き、片面に焼き色がついたら裏返して、弱めの中火でさらに4〜5分を目安に焼きます。油はフライパン全体に薄く広がる程度で十分です。表面がカリッと香ばしく仕上がるので、豆餅や海老餅などの味付きのお餅に特におすすめです。',
      },
      {
        anchorId: 'frying-pan-no-oil',
        title: 'フライパンで焼く（油なし）',
        text: '電子レンジで少し温めてからフライパンで焼くと、表面が焦げる前に中までやわらかく仕上がります。',
        steps: [
          '切り餅1枚を耐熱皿にのせ、ラップをせずに500Wの電子レンジで30秒ほど温めます。',
          '中心が少しやわらかくなったら、フッ素樹脂加工のフライパンに油をひかずに並べます。',
          '弱火で片面4分ほど焼き、表面にうっすらと焼き色がついたら裏返します。',
          '反対側も同じようにじっくり焼き、お餅全体がやわらかくなったら完成です。',
        ],
        afterText:
          '電子レンジでの温まり具合やフライパンの火加減、お餅の厚さによって焼き時間は変わります。時間だけで判断せず、表面の焼き色を確認しながら焼いてください。電子レンジの時間は切り餅1枚の目安です。温めすぎず、少しやわらかくなる程度にしてください。この下準備は冷凍していないお餅のためのもので、冷凍したお餅の半解凍とは目的が異なります。',
      },
      {
        anchorId: 'microwave-soft',
        legacyAnchorIds: ['variation-2'],
        title: '電子レンジでやわらかく',
        text: '焼かずに、電子レンジだけでやわらかくして食べる方法です（焼く前に軽く温める下準備とは目的が異なります）。切り餅2個を耐熱容器に重ならないように置き、水約50mlを加えて上下を濡らします。ラップをせず600Wで1〜1分30秒を目安に加熱し、水気を切ります。焼き目はつかないため、きなこ餅・あんこ餅などに向きます。',
      },
      {
        anchorId: 'frozen',
        legacyAnchorIds: ['variation-3'],
        title: '冷凍したお餅の解凍・焼き方',
        text: frozenCookingNote,
      },
      {
        title: 'プレーン（白餅）',
        text: '白餅は、シンプルに焼いてもち米本来の甘みや香りを楽しむのがおすすめです。',
        productId: 'plain',
      },
      {
        title: '三色豆餅',
        text: '豆餅などの味付きのお餅は、少量の油を使って香ばしく焼くのがおすすめです。フライパンの焼き方（油あり）を参考にしてください。',
        productId: 'sansyokumame',
      },
      {
        title: '黒ごま海老餅',
        text: '黒ごま海老餅は、ごま油を薄く使って焼くと、より香ばしく仕上がります。',
        productId: 'ebi',
      },
    ],
    productVariationsTitle: 'お餅の種類で焼き方を変える',
    productVariationsNavLabel: 'お餅の種類で変える',
    productVariationsIntro: '同じ焼き方でも、お餅の種類によって向いている仕上げがあります。',
    column: {
      title: '山田家では、ストーブの上で。',
      body: '冬になると、山田家では石油ストーブの上でじっくり焼くことも多くあります。ご家庭でおすすめしているのはトースターです。',
    },
    relatedProductIds: ['plain', 'yomogi', 'sansyokumame', 'kombu', 'tamari', 'ebi'],
    author: '山田もち店',
    publishedAt: '2026-08-28',
    updatedAt: '2026-11-26',
    status: 'published',
    seo: {
      title: 'お餅のおいしい焼き方と解凍方法｜トースター・フライパン',
      description:
        '切り餅のおいしい焼き方を餅屋が紹介。トースター1000Wで4〜5分を基本に、フライパンでの焼き方、電子レンジでやわらかくする方法、冷凍したお餅の解凍・焼き方までまとめました。',
      canonicalPath: '/recipes/mochi-yakikata',
    },
  },
  {
    id: 'isobeyaki',
    slug: 'isobeyaki',
    title: '山田家の磯辺焼き',
    description:
      '焼いた白餅に砂糖醤油を絡めて、焼き海苔で包みます。三色豆餅や昆布餅など、味の違うお餅で楽しむ磯辺焼きもご紹介します。',
    mainImage: {
      src: '/images/recipes/isobeyaki.webp',
      alt: '醤油を絡めて海苔を巻いた磯辺焼きの盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['トースター', '醤油', '海苔'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '適量' },
      { name: '上白糖', amount: '大さじ1' },
      { name: '濃口醤油', amount: '大さじ2' },
      { name: '焼き海苔', amount: '適量' },
    ],
    keyPoint: {
      label: '山田家の砂糖醤油',
      title: '砂糖1：醤油2',
      text: '上白糖大さじ1に、濃口醤油大さじ2。山田家で親しんできた甘辛い配合です。',
    },
    steps: [
      { position: 1, instruction: '砂糖と醤油を1：2の割合で混ぜ合わせます。' },
      {
        position: 2,
        instruction: 'お餅をトースターまたはフライパンで、中までやわらかく焼きます。',
      },
      { position: 3, instruction: '焼きたてのお餅に砂糖醤油を絡めます。' },
      { position: 4, instruction: '焼き海苔を巻いたら完成です。' },
    ],
    methodGuide: {
      title: 'トースターとフライパンの焼き方',
      intro:
        'お餅は、トースターでもフライパンでも焼けます。フライパンは油あり・油なしのどちらの方法でも作れます。中までやわらかく焼くのがポイントです。',
      items: [
        {
          label: 'トースターで焼く',
          text: '焼き方ページでご紹介している、基本の焼き方です。',
          anchorId: 'recipe-steps',
        },
        {
          label: 'フライパンで焼く（油あり）',
          text: '油を使うと、表面がカリッと香ばしく仕上がります。',
          anchorId: 'frying-pan-oil',
        },
        {
          label: 'フライパンで焼く（油なし）',
          text: '油を使わない場合は、電子レンジで軽く温めてから焼くのがおすすめです。',
          anchorId: 'frying-pan-no-oil',
        },
      ],
      linkLabel: 'お餅のおいしい焼き方をくわしく見る',
    },
    notes: [
      '砂糖醤油は、お餅を焼いてから絡めるのがおすすめです。焼く前につけると、砂糖や醤油が焦げやすくなります。',
      '海苔のパリッとした食感を楽しみたい方は、食べる直前に巻いてください。',
      '砂糖1：醤油2は、山田家で親しんできた甘辛い配合です。お好みに合わせて砂糖の量を調整してみてください。',
    ],
    faqs: [
      {
        q: '砂糖を入れずに作れますか？',
        a: '砂糖を入れずに、九州地方の甘い醤油で絡めて食べるのもおすすめです。砂糖を使わない「シンプルな醤油磯辺焼き」も、下の簡単アレンジでご紹介しています。',
      },
      {
        q: '冷凍したお餅でも作れますか？',
        a: '冷凍したお餅の解凍・焼き方は、焼き方ページでご紹介しています。焼き上がったら、同じように砂糖醤油を絡めて焼き海苔を巻いてください。',
        link: { href: '/recipes/mochi-yakikata#frozen', label: '冷凍したお餅の解凍・焼き方を見る' },
      },
    ],
    arrangementSection: {
      title: 'いつもの磯辺焼きをもっと楽しむ！簡単アレンジ4選',
      intro: [
        '定番の砂糖醤油もおいしいですが、調味料を少し変えるだけで、磯辺焼きはいろいろな味わいを楽しめます。',
        '甘くない磯辺焼きから、おつまみにもぴったりな食べ方まで、ご家庭で手軽に作れるアレンジをご紹介します。',
      ],
      items: [
        {
          anchorId: 'arrange-shoyu',
          title: 'シンプルな醤油磯辺焼き',
          lead: '砂糖を使わず、醤油と焼き海苔だけで仕上げるシンプルな磯辺焼き。もち米本来の甘みや香りを楽しみたい方におすすめです。',
          servings: '切り餅2枚分',
          ingredients: [
            { name: '切り餅', amount: '2枚' },
            { name: '醤油', amount: '小さじ2' },
            { name: '焼き海苔', amount: '適量' },
          ],
          steps: [
            'お餅をトースターまたはフライパンで焼きます。',
            '焼きたてのお餅に醤油を薄く絡めます。',
            '焼き海苔を巻いたら完成です。',
          ],
          tips: ['醤油をつけすぎず、お餅そのものの味わいを楽しむのがおすすめです。'],
          pairings: [
            { productId: 'plain', label: '白餅' },
            { productId: 'kombu', label: '昆布餅' },
          ],
        },
        {
          anchorId: 'arrange-butter',
          title: 'コクと香りのバター醤油磯辺焼き',
          lead: 'バターのまろやかなコクと醤油の香りがよく合う、少し洋風の磯辺焼きです。',
          servings: '切り餅2枚分',
          ingredients: [
            { name: '切り餅', amount: '2枚' },
            { name: 'バター', amount: '10g' },
            { name: '醤油', amount: '小さじ2' },
            { name: '焼き海苔', amount: '適量' },
          ],
          steps: [
            'お餅をトースターまたはフライパンで、中までやわらかく焼きます。',
            'フライパンにバターを入れ、弱火で溶かします。',
            '火を止めてから醤油を加え、焼いたお餅に絡めます。',
            '焼き海苔を巻いたら完成です。',
          ],
          tips: ['バターや醤油は焦げやすいので、お餅が焼けてから絡めるのがポイントです。'],
          pairings: [
            { productId: 'plain', label: '白餅' },
            { productId: 'sansyokumame', label: '三色豆餅' },
          ],
          relatedRecipe: {
            id: 'tamari-mochi-butter-pepper',
            label: 'バターを使うレシピ：たまり餅のバター黒胡椒',
          },
        },
        {
          anchorId: 'arrange-sesame',
          title: '香ばしいごま油醤油の磯辺焼き',
          lead: 'ごま油の香ばしさが食欲をそそる磯辺焼き。フライパンで表面をカリッと焼くと、より香ばしく仕上がります。',
          servings: '切り餅2枚分',
          ingredients: [
            { name: '切り餅', amount: '2枚' },
            { name: 'ごま油', amount: '小さじ1' },
            { name: '醤油', amount: '小さじ2' },
            { name: '焼き海苔', amount: '適量' },
            { name: 'いりごま', amount: 'お好みで' },
          ],
          steps: [
            'フライパンにごま油を薄くひきます。',
            'お餅を並べ、弱めの火で両面をじっくり焼きます。',
            '中までやわらかくなったら火を止め、醤油を絡めます。',
            'お好みでいりごまを振り、焼き海苔を巻いたら完成です。',
          ],
          tips: [
            '山田もち店の黒ごま海老餅は、ごま油との相性もよく、海老とごまの香ばしさを楽しめます。味付きのお餅を使う場合は、醤油の量を控えめにしてみてください。',
          ],
          pairings: [
            { productId: 'ebi', label: '黒ごま海老餅' },
            { productId: 'plain', label: '白餅' },
          ],
        },
        {
          anchorId: 'arrange-shichimi',
          title: 'ピリ辛七味醤油の磯辺焼き',
          lead: '七味唐辛子を加えるだけで、いつもの磯辺焼きが少し大人向けの味わいになります。お酒のおつまみにもおすすめです。',
          servings: '切り餅2枚分',
          ingredients: [
            { name: '切り餅', amount: '2枚' },
            { name: '醤油', amount: '小さじ2' },
            { name: '七味唐辛子', amount: '適量' },
            { name: '焼き海苔', amount: '適量' },
          ],
          steps: [
            'お餅をトースターまたはフライパンで焼きます。',
            '醤油に七味唐辛子を少量加えて混ぜます。',
            '焼きたてのお餅に七味醤油を絡めます。',
            '焼き海苔を巻いたら完成です。',
          ],
          tips: [
            'お好みでごま油を数滴加えると、辛さに香ばしさが加わります。甘辛い味がお好きな方は、砂糖醤油に七味唐辛子を加えるのもおすすめです。',
          ],
          pairings: [
            { productId: 'plain', label: '白餅' },
            { productId: 'kombu', label: '昆布餅' },
            { productId: 'tamari', label: 'たまり餅' },
          ],
        },
      ],
      outro: [
        '同じ磯辺焼きでも、調味料やお餅の種類を変えるだけで、さまざまな味わいを楽しめます。',
        'ぜひ、お気に入りの組み合わせを見つけてみてください。',
        '※味付きのお餅を使用する場合は、お餅自体の塩気に合わせて調味料の量を調整してください。',
      ],
    },
    variations: [
      {
        title: '九州地方の甘い醤油で',
        text: '砂糖を入れずに、九州地方の甘い醤油で絡めて食べるのもおすすめです。',
      },
      // 以下は各商品ページの「おすすめの食べ方」（data/catalog.ts）でHuman確定済みの範囲だけを書く。
      // 商品ページのレシピ枠を押し出さないよう、relatedProductIdsには加えない。
      {
        title: '三色豆餅で',
        text: '三色豆餅には、海苔と醤油を。豆の風味を生かした、食事にも合う食べ方です。',
        productId: 'sansyokumame',
      },
      {
        title: '昆布餅で',
        text: '昆布餅には、海苔と少量の醤油を。甘い味付けより醤油を少しだけにすると、昆布の旨みともち米の甘みが引き立ちます。',
        productId: 'kombu',
      },
      {
        title: 'たまり餅で',
        text: 'たまり餅は、海苔巻きで。醤油の香ばしさに、海苔の風味を重ねる定番の食べ方です。',
        productId: 'tamari',
      },
      {
        title: '黒ごま海老餅で',
        text: '黒ごま海老餅には、海苔と醤油を。味付けは控えめにして、海老とごまの香りを生かします。',
        productId: 'ebi',
      },
    ],
    productVariationsTitle: '味を変えて楽しむ磯辺焼き',
    relatedProductIds: ['plain'],
    relatedRecipeIds: [
      'garlic-butter-mochi',
      'mentaiko-mayo-mochi',
      'dashi-butter-mochi',
      'mochi-pizza',
    ],
    brandNote: {
      title: '山田もち店の白餅',
      body: '磯辺焼きに使う白餅は、飛騨高山の千島町・越後町で家族が育てたもち米「たかやまもち」を100％使用しています。最初の一枚は、ぜひ何もつけずに焼いて、米の甘みと香りも味わってみてください。',
      brandStoryLabel: '山田もち店のこと',
    },
    author: '山田もち店',
    publishedAt: '2026-08-28',
    updatedAt: '2026-11-26',
    status: 'published',
    seo: {
      title: '磯辺焼きの作り方｜砂糖1：醤油2と焼き海苔の基本',
      description:
        '焼いた白餅に上白糖大さじ1・濃口醤油大さじ2の砂糖醤油を絡め、焼き海苔で包む磯辺焼きの作り方。九州地方の甘い醤油や、三色豆餅・昆布餅・たまり餅・黒ごま海老餅で楽しむ食べ方も、飛騨高山の山田もち店がご紹介します。',
      canonicalPath: '/recipes/isobeyaki',
    },
  },
  {
    id: 'ebi-mochi-cheese-pizza',
    slug: 'ebi-mochi-cheese-pizza',
    title: '海老餅の簡単チーズピザ',
    description:
      '焼いた海老餅に、とろけるチーズをのせるだけ。海老餅そのものに塩味があるので、ソースがなくても味が決まります。',
    category: 'mochi',
    tags: ['トースター', 'チーズ', 'おつまみ'],
    ingredients: [
      { name: '黒ごま海老餅', amount: '適量' },
      { name: 'スライスのとろけるチーズ', amount: '適量' },
    ],
    steps: [
      { position: 1, instruction: '海老餅を、さっと水で濡らします。' },
      { position: 2, instruction: 'トースターで焼きます。' },
      { position: 3, instruction: '焼けてきたら、スライスのとろけるチーズをのせます。' },
      { position: 4, instruction: 'チーズが溶けるまで、追加で焼きます。' },
    ],
    notes: [
      '海老餅には塩味がついているため、ソースや追加の調味料がなくてもおいしく食べられます。',
      'おすすめは海老餅ですが、他のお餅でも作れます。',
    ],
    variations: [
      {
        title: 'ごま油とブラックペッパーで',
        text: '旧山田もち店サイトでは、焼き上がりにごま油をほんの少しとブラックペッパーを合わせる食べ方も紹介していました。おつまみにもおすすめです。',
      },
    ],
    relatedProductIds: ['ebi'],
    author: '山田もち店',
    publishedAt: '2026-08-28',
    status: 'published',
    seo: {
      title: '海老餅の簡単チーズピザ',
      description:
        '焼いた黒ごま海老餅にとろけるチーズをのせるだけの簡単アレンジ。飛騨高山・山田もち店の食べ方です。',
      canonicalPath: '/recipes/ebi-mochi-cheese-pizza',
    },
  },
  {
    id: 'kombu-mochi-ozoni-fu',
    slug: 'kombu-mochi-ozoni-fu',
    title: '昆布餅のお雑煮風',
    description: '焼いた昆布餅をお椀に入れ、薄めに作った鰹だしを注ぎます。',
    category: 'mochi',
    tags: ['トースター', 'だし', 'お雑煮'],
    ingredients: [
      { name: '昆布餅', amount: '適量' },
      { name: '鰹だし', amount: '約100ml', note: 'ほんだしでも可' },
    ],
    steps: [
      { position: 1, instruction: '昆布餅をトースターで焼きます。' },
      { position: 2, instruction: '鰹だしを、塩味が控えめになるよう薄めに作ります。' },
      { position: 3, instruction: '焼いた昆布餅をお椀に入れます。' },
      { position: 4, instruction: '鰹だしを注ぎます。' },
    ],
    notes: ['焼いた昆布餅から昆布の旨みが出て、合わせだしのような味わいになります。'],
    relatedProductIds: ['kombu'],
    author: '山田もち店',
    publishedAt: '2026-08-28',
    status: 'published',
    seo: {
      title: '昆布餅のお雑煮風｜鰹だしで楽しむ簡単な食べ方',
      description:
        '焼いた昆布餅に薄めの鰹だしを注ぐだけのお雑煮風。飛騨高山・山田もち店の昆布餅を使った簡単な食べ方です。',
      canonicalPath: '/recipes/kombu-mochi-ozoni-fu',
    },
  },
  {
    id: 'age-mame-mochi',
    slug: 'age-mame-mochi',
    title: 'カリッと揚げ豆餅',
    description: '三色豆餅を約2cm角に切って揚げ、熱いうちに軽く塩をふる食べ方です。',
    category: 'mochi',
    tags: ['フライパン', '揚げ餅', '塩'],
    ingredients: [
      { name: '三色豆餅', amount: '適量' },
      { name: 'サラダ油', amount: '適量', note: 'フライパンに少し多めに' },
      { name: '塩', amount: '少々' },
    ],
    steps: [
      { position: 1, instruction: '三色豆餅を、約2cm角に切ります。' },
      {
        position: 2,
        instruction: 'フライパンにサラダ油を少し多めに入れ、約180℃に温めます。',
      },
      {
        position: 3,
        instruction: 'お餅同士がくっつかないよう、1つずつ離して入れます。',
      },
      { position: 4, instruction: 'ふくらんでカリッとしたら引き上げます。' },
      { position: 5, instruction: '熱いうちに、軽く塩をふります。' },
    ],
    notes: ['まとめて入れるとお餅同士がくっつきやすいため、1つずつ離して入れてください。'],
    variations: [
      {
        title: '塩を変えて',
        text: '塩のかわりに、山椒塩、抹茶塩、七味もおすすめです。',
      },
    ],
    relatedProductIds: ['sansyokumame'],
    author: '山田もち店',
    publishedAt: '2026-08-28',
    status: 'published',
    seo: {
      title: '豆餅の食べ方｜カリッと揚げ豆餅のレシピ',
      description:
        '三色豆餅を約2cm角に切って揚げ、熱いうちに塩をふる食べ方。飛騨高山・山田もち店の豆餅アレンジです。',
      canonicalPath: '/recipes/age-mame-mochi',
    },
  },
  {
    id: 'yomogi-mochi-zenzai',
    slug: 'yomogi-mochi-zenzai',
    title: '焼き草餅のぜんざい',
    description: '市販のつぶあんをお湯で溶かし、焼いた草餅を加えるぜんざいです。',
    category: 'mochi',
    tags: ['トースター', 'あんこ', 'おやつ'],
    ingredients: [
      { name: '草餅', amount: '適量' },
      { name: '市販のつぶあん', amount: '適量' },
      { name: 'お湯', amount: '適量' },
      { name: '砂糖', amount: '好みで少し' },
    ],
    steps: [
      { position: 1, instruction: '草餅をトースターで焼きます。' },
      {
        position: 2,
        instruction: '市販のつぶあんをお湯で溶かし、お汁粉くらいの濃度にします。',
      },
      { position: 3, instruction: '甘さが欲しければ、砂糖を少し足します。' },
      { position: 4, instruction: '焼いた草餅を加えます。' },
    ],
    variations: [
      {
        title: '甘酒で作る',
        text: 'お湯の代わりに甘酒を入れて作るのもおすすめです。',
      },
    ],
    relatedProductIds: ['yomogi'],
    author: '山田もち店',
    publishedAt: '2026-08-28',
    status: 'published',
    seo: {
      title: '草餅のぜんざい｜焼いたよもぎ餅で作る簡単おやつ',
      description:
        '市販のつぶあんをお湯で溶かし、焼いた草餅を加えるだけの簡単なぜんざい。飛騨高山・山田もち店の草餅を使ったおやつです。',
      canonicalPath: '/recipes/yomogi-mochi-zenzai',
    },
  },
  {
    id: 'tamari-mochi-butter-pepper',
    slug: 'tamari-mochi-butter-pepper',
    title: 'たまり餅のバター黒胡椒',
    description: '焼いたたまり餅に無塩バターをのせ、ブラックペッパーを削りかけます。',
    category: 'mochi',
    tags: ['トースター', 'バター', '黒胡椒'],
    ingredients: [
      { name: 'たまり餅', amount: '適量' },
      { name: '無塩バター', amount: '適量' },
      { name: 'ブラックペッパー', amount: '適量' },
    ],
    steps: [
      { position: 1, instruction: 'たまり餅をトースターで焼きます。' },
      { position: 2, instruction: '無塩バターをのせます。' },
      { position: 3, instruction: 'ブラックペッパーを削りかけて食べます。' },
    ],
    relatedProductIds: ['tamari'],
    author: '山田もち店',
    publishedAt: '2026-08-28',
    status: 'published',
    seo: {
      title: 'たまり餅のバター黒胡椒',
      description:
        '焼いたたまり餅に無塩バターとブラックペッパーを合わせる、飛騨高山・山田もち店のたまり餅の食べ方です。',
      canonicalPath: '/recipes/tamari-mochi-butter-pepper',
    },
  },
  {
    id: 'garlic-butter-mochi',
    slug: 'garlic-butter-mochi',
    title: 'ガーリックバター餅',
    description:
      '香ばしく焼いた白餅にガーリックバターをたっぷり塗り、もう一度トースターへ。にんにくとバターの香りが広がる簡単アレンジです。',
    mainImage: {
      src: '/images/recipes/garlic-butter-mochi.webp',
      alt: 'ガーリックバターをのせて香ばしく焼いた白餅の盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['トースター', 'バター', 'にんにく'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '2切れ' },
      { name: '市販のガーリックバター', amount: '大さじ1程度' },
    ],
    steps: [
      { position: 1, instruction: '白餅をトースターで3分ほど焼きます。' },
      { position: 2, instruction: '表面にガーリックバターをしっかり塗ります。' },
      {
        position: 3,
        instruction: '再びトースターへ入れ、約2分、表面に軽く焼き色がつくまで焼きます。',
      },
    ],
    notes: [
      'トースターによって火力が異なるため、ガーリックバターが焦げすぎないよう様子を見ながら焼いてください。',
    ],
    relatedProductIds: ['plain'],
    author: '山田もち店',
    publishedAt: '2026-09-11',
    status: 'published',
    seo: {
      title: 'ガーリックバター餅の作り方｜トースターで簡単',
      description:
        '焼いた白餅にガーリックバターを塗ってもう一度トースターで焼くだけ。飛騨高山・山田もち店の切り餅で作る簡単アレンジです。',
      canonicalPath: '/recipes/garlic-butter-mochi',
    },
  },
  {
    id: 'mentaiko-mayo-mochi',
    slug: 'mentaiko-mayo-mochi',
    title: '明太子マヨ餅',
    description:
      '香ばしく焼いた白餅に明太マヨをのせてもう一度トースターへ。明太子の塩気とマヨネーズのコクがよく合う簡単アレンジです。',
    mainImage: {
      src: '/images/recipes/mentaiko-mayo-mochi.webp',
      alt: '明太マヨと刻み海苔をのせた焼き餅の盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['トースター', '明太子', 'マヨネーズ'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '1切れ' },
      { name: '明太子', amount: '1/4本' },
      { name: 'マヨネーズ', amount: '大さじ1' },
      { name: '刻み海苔', amount: '適量' },
    ],
    steps: [
      { position: 1, instruction: '白餅をトースターで軽く焼き色がつくまで焼きます。' },
      { position: 2, instruction: '明太子とマヨネーズを混ぜます。' },
      { position: 3, instruction: '焼いた餅の上に明太マヨを塗ります。' },
      { position: 4, instruction: '再びトースターで約2分焼きます。' },
      { position: 5, instruction: '好みで刻み海苔をのせます。' },
    ],
    relatedProductIds: ['plain'],
    author: '山田もち店',
    publishedAt: '2026-09-11',
    status: 'published',
    seo: {
      title: '明太子マヨ餅の作り方｜トースターで簡単アレンジ',
      description:
        '焼いた白餅に明太マヨをのせて、もう一度トースターで焼くだけ。飛騨高山・山田もち店の切り餅で作る簡単アレンジです。',
      canonicalPath: '/recipes/mentaiko-mayo-mochi',
    },
  },
  {
    id: 'yomogi-an-butter',
    slug: 'yomogi-an-butter',
    title: '草餅のあんバター',
    description:
      '香ばしく焼いた草餅につぶあんとバターを。よもぎの香り、あんこの甘み、バターのコクを一緒に楽しむ簡単なおやつです。',
    category: 'mochi',
    tags: ['トースター', 'あんこ', 'バター', 'おやつ'],
    ingredients: [
      { name: '草餅', amount: '2切れ' },
      { name: 'つぶあん', amount: '適量' },
      { name: 'バター', amount: '2片' },
    ],
    steps: [
      { position: 1, instruction: '草餅をトースターで5分ほど、やわらかくなるまで焼きます。' },
      { position: 2, instruction: '焼いた草餅につぶあんとバターをのせます。' },
      {
        position: 3,
        instruction:
          '火を止めたトースターの余熱で2分ほど置き、バターが少しやわらかくなったら完成です。',
      },
    ],
    relatedProductIds: ['yomogi'],
    author: '山田もち店',
    publishedAt: '2026-09-11',
    status: 'published',
    seo: {
      title: 'よもぎ餅の食べ方｜トースターで作る草餅のあんバター',
      description:
        'よもぎ餅をトースターで焼き、つぶあんとバターをのせて余熱で仕上げます。飛騨高山・山田もち店の草餅で作るおやつのレシピです。',
      canonicalPath: '/recipes/yomogi-an-butter',
    },
  },
  {
    id: 'dashi-butter-mochi',
    slug: 'dashi-butter-mochi',
    title: 'レンジで簡単 だしバター餅',
    description:
      'やわらかくした白餅に、だしの効いためんつゆとバターを絡めるだけ。忙しい時にも作りやすい、シンプルなお餅アレンジです。',
    mainImage: {
      src: '/images/recipes/dashi-butter-mochi.webp',
      alt: 'だしバターを絡めた白餅の盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['電子レンジ', 'だし', 'バター'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '2切れ' },
      { name: 'めんつゆ（4倍濃縮）', amount: '小さじ1' },
      { name: 'バター', amount: '5g' },
    ],
    steps: [
      { position: 1, instruction: '白餅をさっと水にくぐらせ、耐熱皿へ置きます。' },
      {
        position: 2,
        instruction: 'ラップをせず600Wの電子レンジで約1分、やわらかくなるまで加熱します。',
      },
      { position: 3, instruction: 'めんつゆをかけて餅に絡めます。' },
      { position: 4, instruction: 'バターをのせます。' },
    ],
    notes: [
      '電子レンジによって加熱時間が異なります。硬い場合は短時間ずつ追加してください。めんつゆの濃縮倍率が違う場合は量を調整してください。',
    ],
    relatedProductIds: ['plain'],
    author: '山田もち店',
    publishedAt: '2026-09-11',
    status: 'published',
    seo: {
      title: 'だしバター餅｜電子レンジで簡単なお餅レシピ',
      description:
        '電子レンジでやわらかくした白餅に、めんつゆとバターを絡めるだけ。飛騨高山・山田もち店の切り餅で作るシンプルなアレンジです。',
      canonicalPath: '/recipes/dashi-butter-mochi',
    },
  },
  {
    id: 'mochi-pizza',
    slug: 'mochi-pizza',
    title: 'トースターで簡単 ピザ餅',
    description:
      '白餅にトマト、ソーセージまたはベーコン、チーズをのせて焼くだけ。朝食や軽食にも食べやすい、山田もち店の昔からのアレンジです。',
    mainImage: {
      src: '/images/recipes/mochi-pizza.webp',
      alt: 'トマトとチーズをのせたピザ餅の盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['トースター', 'チーズ', '朝食・軽食'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '1切れ' },
      { name: 'とろけるチーズ', amount: 'ひとつかみ', note: 'スライスチーズなら1枚' },
      { name: 'ミニトマト', amount: '1個' },
      { name: 'ソーセージ（またはベーコン）', amount: '1本', note: 'ベーコンなら約20g' },
    ],
    steps: [
      {
        position: 1,
        instruction: 'ミニトマトを半分に切り、ソーセージまたはベーコンを食べやすく切ります。',
      },
      { position: 2, instruction: '白餅の上にトマト、ソーセージまたはベーコンをのせます。' },
      { position: 3, instruction: '上からチーズをのせます。' },
      {
        position: 4,
        instruction: 'トースターで、餅がやわらかく膨らみ、チーズが溶けるまで焼きます。',
      },
    ],
    relatedProductIds: ['plain'],
    author: '山田もち店',
    publishedAt: '2026-09-11',
    status: 'published',
    seo: {
      title: '餅ピザの簡単レシピ｜トースターでチーズがとろける',
      description:
        '白餅にトマト、ソーセージまたはベーコン、チーズをのせてトースターで焼くだけ。飛騨高山・山田もち店の昔からのアレンジです。',
      canonicalPath: '/recipes/mochi-pizza',
    },
  },
  {
    id: 'mochi-ebi-ajillo',
    slug: 'mochi-ebi-ajillo',
    title: '餅と海老のアヒージョ',
    description:
      'もちもちの白餅と海老を、にんにくの香るオリーブオイルで。おつまみにも食事にも楽しめる、山田もち店の旧レシピを整えたアレンジです。',
    mainImage: {
      src: '/images/recipes/mochi-ebi-ajillo.webp',
      alt: '海老と白餅をにんにく香るオリーブオイルで仕上げたアヒージョの盛り付けイメージ',
      role: 'primary',
      sourceType: 'generated',
    },
    category: 'mochi',
    tags: ['フライパン', '海老', 'おつまみ'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '1切れ' },
      { name: 'むき海老', amount: '4尾' },
      { name: 'にんにく', amount: '1片' },
      { name: 'オリーブオイル', amount: '100ml' },
      { name: '鷹の爪', amount: '1本' },
      { name: '塩', amount: '少々' },
    ],
    steps: [
      { position: 1, instruction: '白餅を1.5〜2cm程度の一口サイズに切ります。' },
      { position: 2, instruction: '海老は必要に応じて背わたを取り、水気をしっかり拭きます。' },
      { position: 3, instruction: 'にんにくを薄切りにします。' },
      {
        position: 4,
        instruction:
          '小さめのフライパンまたはスキレットにオリーブオイル、にんにく、鷹の爪、塩を入れ、弱火で香りを出します。',
      },
      {
        position: 5,
        instruction:
          '餅と海老を加え、海老に火が通り、餅の表面が膨らんでやわらかくなるまで3〜5分を目安に加熱します。',
      },
    ],
    notes: ['水分が残っていると油がはねやすいため、海老の水気をよく拭いてから加えてください。'],
    relatedProductIds: ['plain'],
    author: '山田もち店',
    publishedAt: '2026-09-11',
    status: 'published',
    seo: {
      title: '餅と海老のアヒージョ｜切り餅のおつまみアレンジ',
      description:
        '一口大に切った白餅と海老を、にんにくの香るオリーブオイルで。飛騨高山・山田もち店の切り餅で作るおつまみアレンジです。',
      canonicalPath: '/recipes/mochi-ebi-ajillo',
    },
  },
  // 試作後に各案の分量・加熱条件を更新し、確認済みのものから案内を外す。
  {
    id: 'milk-butter-mochi',
    slug: 'milk-butter-mochi',
    title: '切り餅のミルクバター餅',
    description:
      '白餅を牛乳と一緒に電子レンジでやわらかくし、砂糖とバターを練り込みます。切り餅で作る、甘いバター餅です。',
    intro: [trialNotice],
    category: 'mochi',
    tags: ['電子レンジ', 'バター', 'おやつ'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '100g' },
      { name: '牛乳', amount: '大さじ2' },
      { name: '無塩バター', amount: '10g' },
      { name: '砂糖', amount: '12g' },
      { name: '塩', amount: '少々' },
    ],
    steps: [
      {
        position: 1,
        instruction:
          '白餅を1〜2cm角に切り、深めの電子レンジ対応ボウルに広げます。牛乳を回しかけ、ふんわりとラップをします。',
      },
      {
        position: 2,
        instruction:
          '電子レンジ（600W）でまず1分加熱します。蒸気に気をつけてラップを外し、へらで混ぜます。硬い部分があれば、再びふんわりとラップをし、10秒ずつ加熱しては混ぜます。途中で大きくふくらんだら加熱を止めてください。',
      },
      {
        position: 3,
        instruction:
          'お餅が全体にやわらかくなったら、砂糖・塩・バターを加え、なめらかになるまで練り混ぜます。',
      },
      {
        position: 4,
        instruction:
          '水でぬらしたスプーンを2本使い、小さくすくって器に盛ります。少し冷ましてからどうぞ。',
      },
    ],
    cautions: [
      mochiCaution,
      '加熱した直後のお餅と容器はとても熱くなります。やけどに注意してください。',
    ],
    relatedProductIds: ['plain'],
    publishedAt: '2026-12-19',
    status: 'published',
    seo: {
      title: 'バター餅の作り方｜切り餅と牛乳で作るレンジのおやつ',
      description:
        '白餅と牛乳を電子レンジでやわらかくし、砂糖とバターを練り込む甘いバター餅のレシピ。飛騨高山・山田もち店の切り餅で作るおやつです。',
      canonicalPath: '/recipes/milk-butter-mochi',
    },
  },
  {
    id: 'miso-cream-mochi-gratin',
    slug: 'miso-cream-mochi-gratin',
    title: '味噌クリームの切り餅グラタン',
    description:
      'ゆでた白餅ときのこに、味噌を溶かしたホワイトソースをかけ、チーズをのせて焼きます。余ったお餅で作れる、夕食向きのグラタンです。',
    intro: [trialNotice],
    category: 'mochi',
    tags: ['チーズ', 'きのこ', '味噌'],
    ingredients: [
      { name: 'プレーン（白餅）', amount: '100g' },
      { name: 'ホワイトソース', amount: '120g' },
      { name: 'しめじ', amount: '40g', note: '石づきを除いたもの' },
      { name: 'ピザ用チーズ', amount: '25g' },
      { name: '味噌', amount: '小さじ1/2' },
    ],
    steps: [
      {
        position: 1,
        instruction:
          '白餅を2cm角に切って鍋に入れ、かぶるくらいの水を注ぎます。沸騰したら弱火で1〜2分を目安にゆで、中心までやわらかくなったら湯を切ります。',
      },
      {
        position: 2,
        instruction:
          'しめじは小房に分け、フライパンでからいりして中まで火を通します。ホワイトソースを加え、弱火で混ぜながら温めます。',
      },
      {
        position: 3,
        instruction:
          'ソースを少量取り分けて味噌を溶き、フライパンに戻します。トースター対応のグラタン皿に白餅を並べ、しめじ入りのソースをかけます。',
      },
      {
        position: 4,
        instruction:
          'チーズを散らし、オーブントースター（1000W）で3〜5分を目安に焼きます。チーズが溶けてこんがり色づいたら取り出します。',
      },
    ],
    cautions: [
      mochiCaution,
      'グラタン皿と中のソースは熱くなります。取り出すときはミトンを使ってください。',
    ],
    relatedProductIds: ['plain'],
    publishedAt: '2026-12-19',
    status: 'published',
    seo: {
      title: '餅グラタンの作り方｜味噌ホワイトソースの切り餅グラタン',
      description:
        '余った切り餅で作る、味噌を溶かしたホワイトソースときのこのグラタン。飛騨高山・山田もち店の白餅で作る夕食向きのアレンジです。',
      canonicalPath: '/recipes/miso-cream-mochi-gratin',
    },
  },
  {
    id: 'kombu-mochi-kinchaku',
    slug: 'kombu-mochi-kinchaku',
    title: '昆布餅のだし餅巾着',
    description:
      '油揚げで昆布餅を包み、だしを含ませながら弱火で煮ます。おでんや煮物に加えられる餅巾着です。',
    intro: [trialNotice],
    category: 'mochi',
    tags: ['だし', 'おでん', '煮物'],
    ingredients: [
      { name: '昆布餅', amount: '100g' },
      { name: '油揚げ', amount: '2枚' },
      { name: 'だし', amount: '300ml', note: '食塩不使用のもの' },
      { name: 'しょうゆ', amount: '小さじ2' },
      { name: 'みりん', amount: '小さじ2' },
    ],
    steps: [
      {
        position: 1,
        instruction:
          '油揚げをざるにのせて熱湯をかけ、油抜きをします。冷めたら水気を絞り、半分に切って袋状に開きます。',
      },
      {
        position: 2,
        instruction:
          '昆布餅2枚をそれぞれ半分に切ります。油揚げに1切れずつ入れ、口を折りたたみます。',
      },
      {
        position: 3,
        instruction:
          '4個が重ならずに収まる小鍋に、だし・しょうゆ・みりんを入れて煮立てます。折り目を下にして巾着を並べ、落としぶたをして弱火で8〜10分ほど煮ます。',
      },
      {
        position: 4,
        instruction:
          '巾着を箸でそっと押し、芯が残っていれば、煮汁がなくならないように気をつけてもう少し煮ます。お餅がやわらかくなったら、煮汁と一緒に器に盛ります。',
      },
    ],
    variations: [
      {
        title: '白餅で作る',
        text: '昆布餅を白餅に替えるときも、油揚げ1袋につき半枚が目安です。',
        productId: 'plain',
      },
    ],
    cautions: ['中のお餅と煮汁が熱いので、巾着を切り分け、少し冷ましてください。', mochiCaution],
    relatedProductIds: ['kombu'],
    publishedAt: '2026-12-19',
    status: 'published',
    seo: {
      title: '餅巾着の作り方｜切り餅と油揚げで作るだし餅巾着',
      description:
        '切り餅を油揚げに詰め、だしで煮る餅巾着のレシピ。おでんや煮物にも使えます。飛騨高山・山田もち店の昆布餅で作ります。',
      canonicalPath: '/recipes/kombu-mochi-kinchaku',
    },
  },
  {
    id: 'yomogi-mochi-kinako',
    slug: 'yomogi-mochi-kinako',
    title: '草餅のきなこ餅',
    description:
      'ゆでてやわらかくした草餅に、砂糖と塩を合わせたきなこをからめます。よもぎの香りを楽しむ、切り餅のおやつです。',
    intro: [trialNotice],
    category: 'mochi',
    tags: ['きなこ', 'おやつ'],
    ingredients: [
      { name: '草餅', amount: '100g' },
      { name: 'きなこ', amount: '12g' },
      { name: '砂糖', amount: '8g' },
      { name: '塩', amount: '少々' },
    ],
    steps: [
      {
        position: 1,
        instruction:
          '草餅を小さく切り、重ならないように鍋に並べます。かぶるくらいの水を注ぎ、中火にかけます。',
      },
      {
        position: 2,
        instruction:
          '沸騰したら弱火で約2分、鍋底につかないようにときどき動かしながらゆでます。その間に広めの器できなこ、砂糖、塩を混ぜます。',
      },
      {
        position: 3,
        instruction:
          '草餅の中心までやわらかくなったら、穴あきお玉ですくいます。軽く湯を切り、表面がぬれているうちにきなこの上で転がして、全体にまぶします。',
      },
    ],
    variations: [
      {
        title: '白餅で作る',
        text: '草餅の代わりに白餅を使うときも、きなこと砂糖は同じ分量からお試しください。',
        productId: 'plain',
      },
    ],
    cautions: [mochiCaution],
    relatedProductIds: ['yomogi'],
    publishedAt: '2026-12-19',
    status: 'published',
    seo: {
      title: 'きなこ餅の作り方｜鍋でゆでる草餅のアレンジ',
      description:
        '草餅をゆでてやわらかくし、砂糖と塩を合わせたきなこをからめるだけ。飛騨高山・山田もち店の切り餅で作るおやつのレシピです。',
      canonicalPath: '/recipes/yomogi-mochi-kinako',
    },
  },
  {
    id: 'tamari-mochi-okaki',
    slug: 'tamari-mochi-okaki',
    title: 'たまり餅の焼きおかき',
    description:
      'たまり餅を切りそろえてオーブンで焼く、揚げないおかきです。たまり醤油の香ばしさをそのまま楽しめます。',
    intro: [trialNotice],
    category: 'mochi',
    tags: ['オーブン', 'おかき', 'おやつ'],
    ingredients: [
      { name: 'たまり餅', amount: '50g' },
      { name: '米油', amount: '小さじ1/2' },
    ],
    steps: [
      {
        position: 1,
        instruction:
          'たまり餅を安定したまな板に置き、5mm角を目安に切ります。硬くて包丁が入りにくいときは、無理に力を入れないでください。',
      },
      {
        position: 2,
        instruction:
          'バットに重ならないように広げ、冷蔵庫でひと晩、表面を乾かします。焼く前に米油を薄くからめ、天板に間隔を空けて並べます。',
      },
      {
        position: 3,
        instruction:
          '160℃に予熱したオーブンで、まず15分焼きます。たまり醤油の色が濃いので、途中からこまめに確認し、ふくらんで表面が乾くまで2〜3分ずつ追加で焼きます。焦げそうなら早めに取り出します。',
      },
      {
        position: 4,
        instruction:
          '天板を取り出し、しっかり冷まします。ひとつ割ってみて、中心に硬い芯が残ったものは食べないでください。',
      },
    ],
    relatedRecipeIds: ['age-mame-mochi'],
    cautions: ['焼き上がりは硬くなることがあります。少量ずつよくかんでお召し上がりください。'],
    relatedProductIds: ['tamari'],
    publishedAt: '2026-12-19',
    status: 'published',
    seo: {
      title: '切り餅で作るおかき｜揚げずにオーブンで焼くたまり餅',
      description:
        '切り餅を揚げずにオーブンで焼いて作る、たまり餅のおかき。飛騨高山・山田もち店の切り餅で作るおやつのレシピです。',
      canonicalPath: '/recipes/tamari-mochi-okaki',
    },
  },
];
