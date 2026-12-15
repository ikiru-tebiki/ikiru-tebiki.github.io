/*
 * 緊急時の連絡先と相談窓口の一覧（「今すぐつらい人へ」のページに表示）
 * ------------------------------------------------------------
 *   key     : 窓口の目印（トップページの検索で番号を出す窓口だけに付ける。data/articles.js の finderHelp から呼び出す）
 *   group   : 表示する場所。
 *             "emergency"（命に関わる緊急時）・"tel"（電話）・"chat"（SNS・チャット）・"local"（住んでいる地域の窓口）
 *   name    : 窓口の名前（公式の表記のまま）
 *   org     : 運営している機関
 *   target  : どんな人・どんなときに（短く）
 *   tels    : 電話番号の一覧。[{ number: "0120-000-000", label: "番号の説明（なくてもよい）" }]
 *             number はハイフン付きで書く。スマートフォンでタップすると電話がかかるリンクに自動でなります
 *   hours   : 受付時間（公式ページの表記に合わせる）
 *   how     : 電話以外の相談方法（例: "LINE・Webチャット"）。なければ書かない
 *   notes   : 補足の一覧（通話料、IP電話からつながらない、休みの日など）
 *   url     : 窓口の公式ページ
 *   sources : 確かめた公式ページ。[{ label: "ページの題名（発行元）", url: "..." }]
 *   checked : 名前・番号・受付時間を公式ページで確かめた日 "YYYY-MM-DD"
 *
 * 番号や受付時間はよく変わります。直すときは必ず運営する機関か行政の公式ページを開いて確かめ、checked を更新してください。
 * 確かめられない窓口は載せないでください。
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.soudan = [
  // ---------- 命に関わる緊急時 ----------
  {
    group: "emergency",
    name: "119番（救急車・消防車）",
    org: "各地の消防本部",
    target: "命に関わるけがや急病、自分や誰かの命が今あぶないとき",
    tels: [{ number: "119" }],
    notes: ["指令員が住所や状況を順番に聞きます。落ち着いて答えてください。住所が分からないときは、近くの大きな建物や交差点など目印を伝えます。"],
    url: "https://www.fdma.go.jp/mission/enrichment/kyukyumusen_kinkyutuhou/119.html",
    sources: [{ label: "119番緊急通報（総務省消防庁）", url: "https://www.fdma.go.jp/mission/enrichment/kyukyumusen_kinkyutuhou/119.html" }],
    checked: "2026-12-13"
  },
  {
    group: "emergency",
    name: "110番（警察）",
    org: "各都道府県の警察",
    target: "事件や事故で、今すぐ助けが必要なとき",
    tels: [{ number: "110" }],
    notes: ["緊急でない相談は、最寄りの警察署か「#9110」へ。"],
    url: "https://www.npa.go.jp/goiken/index.html",
    sources: [{ label: "ご意見、各種相談・情報提供等（警察庁）", url: "https://www.npa.go.jp/goiken/index.html" }],
    checked: "2026-12-13"
  },
  {
    group: "emergency",
    name: "救急安心センター事業（#7119）",
    org: "実施している都道府県・市など",
    target: "急な病気やけがで、救急車を呼ぶか、すぐ病院へ行くか迷ったとき",
    tels: [{ number: "#7119" }],
    notes: ["実施していない地域があります。緊急性が高いと判断されると、119番へ転送されることがあります。"],
    url: "https://www.fdma.go.jp/publication/hakusho/r6/report4/67976.html",
    sources: [{ label: "令和6年版 消防白書「2．救急業務に係る取組」（総務省消防庁）", url: "https://www.fdma.go.jp/publication/hakusho/r6/report4/67976.html" }],
    checked: "2026-12-13"
  },

  // ---------- 電話で話す ----------
  {
    key: "inochisos",
    group: "tel",
    name: "#いのちSOS",
    org: "特定非営利活動法人 自殺対策支援センターライフリンク",
    target: "「死にたい」「消えたい」「生きることに疲れた」と感じている人",
    tels: [{ number: "0120-061-338", label: "フリーダイヤル・無料" }],
    hours: "当面の間、毎日9時〜23時（受付は22時30分まで）",
    how: "メール（WEBページの「メールで相談する」から）",
    notes: [
      "厚生労働省のページには「24時間365日」と書かれていますが、運営団体は2026年11月30日のお知らせで、当面は上の時間に短縮すると案内しています。",
      "チャット・SNSでの相談は休止中です（運営団体のページで確認）。"
    ],
    url: "https://www.lifelink.or.jp/inochisos/",
    sources: [
      { label: "#いのちSOS（ライフリンク）", url: "https://www.lifelink.or.jp/inochisos/" },
      { label: "SNS相談「生きづらびっと」の受付休止について（ライフリンク、2026年11月30日）", url: "https://yorisoi-chat.jp/" },
      { label: "電話相談窓口｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" }
    ],
    checked: "2026-12-15"
  },
  {
    key: "yorisoi",
    group: "tel",
    name: "よりそいホットライン",
    org: "一般社団法人 社会的包摂サポートセンター",
    target: "暮らしの困りごと、DV・性暴力、性のあり方の悩み、死にたいほどつらいときなど、誰でも",
    tels: [
      { number: "0120-279-338", label: "フリーダイヤル・無料" },
      { number: "0120-279-226", label: "福島県から（無料）" },
      { number: "050-3655-0279", label: "050で始まるIP電話から" }
    ],
    hours: "24時間",
    how: "FAX（0120-773-776）、チャット・SNS",
    notes: ["はじめに音声ガイダンスが流れ、相談したい内容の番号を押すと相談員につながります。外国語での相談もできます。"],
    url: "https://www.since2011.net/yorisoi/",
    sources: [
      { label: "よりそいホットライン（社会的包摂サポートセンター）", url: "https://www.since2011.net/yorisoi/" },
      { label: "電話相談窓口｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" }
    ],
    checked: "2026-12-15"
  },
  {
    key: "onestop",
    group: "tel",
    name: "性犯罪・性暴力被害者のためのワンストップ支援センター（#8891）",
    org: "各都道府県のワンストップ支援センター（番号の案内：内閣府 男女共同参画局）",
    target: "レイプ、痴漢、同意のない性的な行為など、性犯罪・性暴力の被害にあったとき。年齢や性別を問わず、誰でも",
    tels: [
      { number: "#8891", label: "最寄りのセンターにつながります・通話料無料" },
      { number: "0120-8891-77", label: "NTTひかり電話から（無料）" }
    ],
    hours: "24時間365日",
    notes: [
      "医療、カウンセリング、法律相談などの専門機関と連携しています。",
      "宮城県・埼玉県・高知県のNTTひかり電話からは番号がちがいます。一部のIP電話などからはつながりません。公式ページの一覧で、各地のセンターの番号を確かめられます。"
    ],
    url: "https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html",
    sources: [
      { label: "性犯罪・性暴力被害者のためのワンストップ支援センター（内閣府 男女共同参画局）", url: "https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html" },
      { label: "ワンストップ支援センターのリーフレット（内閣府 男女共同参画局・厚生労働省）", url: "https://www.gender.go.jp/policy/no_violence/seibouryoku/pdf/leaflet_2024_01.pdf" }
    ],
    checked: "2026-12-15"
  },
  {
    group: "tel",
    name: "いのちの電話",
    org: "一般社団法人 日本いのちの電話連盟",
    target: "生きるのがつらい人、誰にも言えない気持ちを話したい人",
    tels: [
      { number: "0120-783-556", label: "フリーダイヤル・無料" },
      { number: "0570-783-556", label: "ナビダイヤル・通話料がかかります" }
    ],
    hours: "フリーダイヤルは毎日16時〜21時と、毎月10日の8時〜翌11日8時。ナビダイヤルは10時〜22時（年中無休）",
    how: "インターネット（メール）相談",
    notes: [
      "名前を名乗る必要はありません。",
      "ナビダイヤルは携帯電話の無料通話の対象外です。",
      "全国の各地の「いのちの電話」にもかけられます（連盟のページに一覧があります）。"
    ],
    url: "https://www.inochinodenwa.org/",
    sources: [
      { label: "いのちの電話 トップページ（日本いのちの電話連盟）", url: "https://www.inochinodenwa.org/" },
      { label: "電話相談窓口｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" }
    ],
    checked: "2026-12-13"
  },
  {
    group: "tel",
    name: "こころの健康相談統一ダイヤル",
    org: "電話をかけた場所の都道府県・政令指定都市",
    target: "心の不調や悩みを、地域の公的な相談窓口に話したいとき",
    tels: [{ number: "0570-064-556", label: "ナビダイヤル・通話料がかかります" }],
    hours: "曜日・時間は都道府県によって異なります",
    notes: ["050で始まるIP電話からはつながりません。その場合は各都道府県・政令指定都市の窓口の番号へ。"],
    url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/",
    sources: [{ label: "電話相談窓口｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" }],
    checked: "2026-12-13"
  },
  {
    group: "tel",
    name: "みんなの人権110番",
    org: "法務省（法務局）",
    target: "差別、いじめ、嫌がらせ、ハラスメントなどの人権の問題",
    tels: [{ number: "0570-003-110" }],
    hours: "平日8時30分〜17時15分",
    notes: ["法務局の職員か人権擁護委員が相談を受けます。秘密は守られます。", "一部のIP電話からは使えないことがあります。"],
    url: "https://www.moj.go.jp/JINKEN/jinken20.html",
    sources: [{ label: "常設相談所（法務局・地方法務局・支局内）（法務省）", url: "https://www.moj.go.jp/JINKEN/jinken20.html" }],
    checked: "2026-12-13"
  },
  {
    group: "tel",
    name: "チャイルドライン",
    org: "特定非営利活動法人 チャイルドライン支援センター",
    target: "18歳までの子ども",
    tels: [{ number: "0120-99-7777", label: "フリーダイヤル・無料" }],
    hours: "毎日16時〜21時（12月29日〜1月3日は休み）",
    notes: ["名前は言わなくても大丈夫です。"],
    url: "https://childline.or.jp/tel/",
    sources: [{ label: "電話で話す｜チャイルドライン（チャイルドライン支援センター）", url: "https://childline.or.jp/tel/" }],
    checked: "2026-12-13"
  },
  {
    group: "tel",
    name: "24時間子供SOSダイヤル",
    org: "文部科学省（電話をかけた場所の教育委員会の相談機関につながります）",
    target: "いじめなど、子どものSOS全般。子どもと保護者",
    tels: [{ number: "0120-0-78310", label: "フリーダイヤル・無料" }],
    hours: "24時間（夜間・休日も）",
    notes: ["一部のIP電話などからはつながらない場合があります。"],
    url: "https://www.mext.go.jp/a_menu/shotou/seitoshidou/1306988.htm",
    sources: [
      { label: "「24時間子供SOSダイヤル」について（文部科学省）", url: "https://www.mext.go.jp/a_menu/shotou/seitoshidou/1306988.htm" },
      { label: "電話相談窓口｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" }
    ],
    checked: "2026-12-13"
  },
  {
    group: "tel",
    name: "こどもの人権110番",
    org: "法務省（法務局）",
    target: "いじめや虐待など、子どもの人権の問題",
    tels: [{ number: "0120-007-110", label: "フリーダイヤル・無料" }],
    hours: "平日8時30分〜17時15分",
    notes: ["一部のIP電話などからはつながらない場合があります。"],
    url: "https://www.moj.go.jp/JINKEN/jinken112.html",
    sources: [
      { label: "いじめなどの電話相談窓口【こどもの人権110番】（法務省）", url: "https://www.moj.go.jp/JINKEN/jinken112.html" },
      { label: "電話相談窓口｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/tel/" }
    ],
    checked: "2026-12-13"
  },

  // ---------- SNS・チャットで話す ----------
  {
    group: "chat",
    name: "あなたのいばしょ",
    org: "特定非営利活動法人 あなたのいばしょ",
    target: "年齢や性別を問わず、誰でも",
    hours: "24時間365日",
    how: "チャット（無料・匿名）",
    url: "https://talkme.jp/",
    sources: [
      { label: "SNS相談｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/sns/" },
      { label: "あなたのいばしょ（公式サイト）", url: "https://talkme.jp/" }
    ],
    checked: "2026-12-13"
  },
  {
    group: "chat",
    name: "こころのほっとチャット",
    org: "特定非営利活動法人 東京メンタルヘルス・スクエア",
    target: "年齢・性別を問わず、誰でも",
    hours: "毎日7時〜23時50分（受付は23時まで）",
    how: "LINE・Facebook・Webチャット（無料・匿名・予約不要）",
    notes: ["相談が集中すると、長く待つことがあります。"],
    url: "https://www.npo-tms.or.jp/service/sns.html",
    sources: [
      { label: "こころのほっとチャット（東京メンタルヘルス・スクエア）", url: "https://www.npo-tms.or.jp/service/sns.html" },
      { label: "SNS相談｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/sns/" }
    ],
    checked: "2026-12-13"
  },
  {
    key: "curetime",
    group: "chat",
    name: "Cure time（キュアタイム）",
    org: "内閣府（性暴力に関するSNS相談）",
    target: "性暴力の悩みを、電話ではなく文字で相談したいとき。年齢・性別・セクシュアリティを問わず、誰でも",
    hours: "毎日17時〜21時",
    how: "チャット（匿名）、メール",
    url: "https://curetime.jp/",
    sources: [
      { label: "Cure time（公式サイト）", url: "https://curetime.jp/" },
      { label: "相談窓口（内閣府 男女共同参画局）", url: "https://www.gender.go.jp/policy/no_violence/avjk/consultation.html" }
    ],
    checked: "2026-12-15"
  },
  {
    group: "chat",
    name: "10代20代の女の子専用LINE",
    org: "特定非営利活動法人 BONDプロジェクト",
    target: "10代〜20代の女性",
    hours: "月・水・金・土・日曜日の14時〜22時（受付は21時30分まで）",
    how: "LINE",
    url: "https://bondproject.jp/",
    sources: [
      { label: "SNS相談｜まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/soudan/sns/" },
      { label: "BONDプロジェクト（公式サイト）", url: "https://bondproject.jp/" }
    ],
    checked: "2026-12-13"
  },
  {
    group: "chat",
    name: "チャイルドライン（チャット）",
    org: "特定非営利活動法人 チャイルドライン支援センター",
    target: "18歳までの子ども",
    hours: "月〜土曜日の16時〜21時と、第4日曜日の16時〜18時30分（12月29日〜1月3日は休み）",
    how: "チャット",
    notes: ["終わりの時間になると、やりとりの途中でも自動で終わります。"],
    url: "https://childline.or.jp/chat/",
    sources: [{ label: "チャットで話す｜チャイルドライン（チャイルドライン支援センター）", url: "https://childline.or.jp/chat/" }],
    checked: "2026-12-13"
  },

  // ---------- 住んでいる地域の窓口 ----------
  {
    group: "local",
    name: "精神保健福祉センター",
    org: "各都道府県・政令指定都市",
    target: "心の健康について、地域の公的な機関に相談したいとき",
    hours: "センターごとに異なります",
    notes: ["保健所でも心の健康の相談ができます。"],
    url: "https://www.zmhwc.jp/centerlist.html",
    sources: [
      { label: "全国精神保健福祉センター一覧（全国精神保健福祉センター長会）", url: "https://www.zmhwc.jp/centerlist.html" },
      { label: "うつ病｜こころの情報サイト（国立精神・神経医療研究センター）", url: "https://kokoro.ncnp.go.jp/disease.php?@uid=9D2BdBaF8nGgVLbL" }
    ],
    checked: "2026-12-13"
  },
  {
    group: "local",
    name: "まもろうよ こころ（相談窓口の案内）",
    org: "厚生労働省",
    target: "悩みや年代に合った電話・SNSの相談窓口を探したいとき",
    hours: "窓口ごとに異なります",
    url: "https://www.mhlw.go.jp/mamorouyokokoro/",
    sources: [{ label: "まもろうよ こころ（厚生労働省）", url: "https://www.mhlw.go.jp/mamorouyokokoro/" }],
    checked: "2026-12-13"
  }
];
