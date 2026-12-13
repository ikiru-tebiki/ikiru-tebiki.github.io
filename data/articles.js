/*
 * 記事一覧
 * ------------------------------------------------------------
 *   id        : 記事のID（英小文字とハイフン）。記事ページの <body data-article="ここ"> と同じにする
 *   category  : 分野。"kokoro"（心と体の不調）または "ningen"（人間関係・孤独・コンプレックス）
 *   title     : 記事の題名
 *   summary   : 一覧に出す短い紹介（1〜2文）
 *   url       : 記事ページのファイル名（例: "/ochikomi.html"）
 *   published : 公開日 "YYYY-MM-DD"
 *   checked   : 最終確認日 "YYYY-MM-DD"（出典を開き直して内容を確かめた日）
 * トップページの「新しい記事」と、各分野のページの一覧は、ここから自動で作られます。
 * 公開日の新しい順に並びます。記事ページのいちばん上の日付も、ここから表示されます。
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.categories = {
  kokoro: { label: "心と体の不調", url: "/kokoro-karada.html" },
  ningen: { label: "人間関係・孤独・コンプレックス", url: "/ningen-kankei.html" }
};

window.SITE_DATA.articles = [
  {
    id: "ochikomi",
    category: "kokoro",
    title: "気分の落ち込みが続く",
    summary: "何をしても楽しめない、眠れない、自分を責めてしまう。そんな状態が続くときに知っておきたいことと、頼れる窓口をまとめました。",
    url: "/ochikomi.html",
    published: "2026-12-13",
    checked: "2026-12-13"
  },
  {
    id: "yoshi",
    category: "ningen",
    title: "容姿のコンプレックス",
    summary: "鏡を見るのがつらい、人と比べてしまう。見た目の悩みが頭から離れないときに知っておきたいことと、頼れる窓口をまとめました。",
    url: "/yoshi.html",
    published: "2026-12-13",
    checked: "2026-12-13"
  }
];
