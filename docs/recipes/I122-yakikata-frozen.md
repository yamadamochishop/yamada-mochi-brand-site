# I122 焼き方ページの冷凍保存案内

## 目的

`/recipes/mochi-yakikata` に「冷凍」を含む検索語で訪れた人が、冷凍保存の方法と冷凍便で届くセットの案内を見つけられるようにする。

## 変更点

「冷凍したお餅の解凍・焼き方」の節に、確定済みの `frozenStorageNote` と「冷凍便で届くセットを見る」リンク（`/products#delivery`）を追加する。リンクは `recipe_internal_click` の `placement=variation_frozen` で計測する。

## 変えないもの

- 焼き方ページの URL、canonical、`seo.title`、`seo.description`、H1（`title`）、`description`、`intro`、`updatedAt`、`publishedAt`。
- 冷凍の節の `frozenCookingNote` とアンカー（`#frozen`、`#variation-3`）、ほかのアレンジの内容と順序、`productVariations`、`relatedProductIds`。
- Recipe 構造化データ（`recipeInstructions` を含む）。保存文言とリンクは画面にだけ表示する。
- 冷凍餅の加熱条件・時間・温度。実地検証を待つ。
- `data/catalog.ts`、`data/faqs.ts`、`app/faq/**`、磯辺焼きを含むほかの全レシピの表示・ID・構造化データ。

## 公開時期

YM-012 公開後の28日間（2026年11月27日〜12月24日）と重ならないよう、2026年12月25日以降に公開する。公開日 D、公開時刻（タイムゾーン付き）、公開したコミットを記録する。

## 効果の測り方

- 公開後の D+1〜D+28 と公開前の D−28〜D−1 を比較する。基準値は公開直前に Human が [YM-012 と同じ条件](YM-012-baseline-procedure.md) で取得する。
- Search Console では対象ページを完全一致で絞り、「冷凍」を含む検索語の CTR と平均掲載順位を主指標とする。「冷凍」を含まない検索語を対照にする。
- GA4 では `recipe_slug=mochi-yakikata` の閲覧イベント `recipe_view` あたりの `recipe_internal_click`（`placement=variation_frozen`）の件数を見る。外部 EC への遷移は購入数に含めない。
