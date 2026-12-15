/*
 * 共通レイアウト（ヘッダー・メニュー・フッター）と、一覧の表示処理。
 * サイト名は data/site.js、悩みごとのページの一覧は data/articles.js、窓口は data/soudan.js にあるので、
 * ふだんの更新でこのファイルを触る必要はありません。
 * メニューの項目を変えるときは、下の NAV だけを書き換えてください。
 */
(function () {
  "use strict";

  var D = window.SITE_DATA || {};
  var SITE = D.site || { name: "", tagline: "" };
  var page = document.body.getAttribute("data-page") || "";

  // ---------- メニュー（ここが唯一の管理場所） ----------
  var NAV = [
    { id: "home", href: "/", label: "トップ" },
    { id: "help", href: "/help.html", label: "今すぐつらい人へ", urgent: true },
    { id: "nayami", href: "/nayami.html", label: "悩みの一覧" },
    { id: "dougu", href: "/dougu.html", label: "理解の道具" },
    { id: "shikumi", href: "/shikumi.html", label: "悩みの仕組み" },
    { id: "senjin", href: "/ijin.html", label: "先人に学ぶ" },
    { id: "about", href: "/about.html", label: "このサイトについて" }
  ];

  var FOOTER_NOTE = "このサイトの情報は、医療や専門家の相談の代わりではありません。";

  // ---------- 小さなヘルパー ----------
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(id) { return document.getElementById(id); }
  function ext(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) +
      '<span class="visually-hidden">（別のサイトが開きます）</span></a>';
  }
  function formatDate(d) {
    // "2026-12-13" → "2026年12月13日"
    var p = String(d || "").split("-");
    if (!p[0]) return "";
    return p[0] + "年" + (p[1] ? Number(p[1]) + "月" : "") + (p[2] ? Number(p[2]) + "日" : "");
  }
  function timeTag(d) { return '<time datetime="' + esc(d) + '">' + formatDate(d) + "</time>"; }
  // 電話番号 → tel: リンク（"#7119" は "%237119" に）
  function telLink(number, label) {
    var digits = String(number).replace(/[^0-9#]/g, "").replace("#", "%23");
    return '<a class="tel" href="tel:' + digits + '"><span class="tel-number">' + esc(number) + "</span></a>" +
      (label ? '<span class="tel-label">' + esc(label) + "</span>" : "");
  }

  // ---------- 共通レイアウト ----------
  function renderLayout() {
    // ブラウザのタブの表示：「ページ名｜サイト名」
    if (SITE.name && document.title.indexOf(SITE.name) < 0) {
      document.title = document.title ? document.title + "｜" + SITE.name : SITE.name;
    }

    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap header-inner">' +
        '<a class="brand" href="/">' +
          '<img class="brand-mark" src="/favicon.svg" alt="" width="40" height="40">' +
          '<span class="brand-text"><span class="brand-name">' + esc(SITE.name) + "</span>" +
          '<span class="brand-tag">' + esc(SITE.tagline) + "</span></span>" +
        "</a>" +
        '<a class="header-help" href="/help.html">今すぐつらい人へ</a>' +
      "</div>" +
      '<nav class="site-nav" aria-label="メインメニュー"><ul class="wrap nav">' +
        NAV.map(function (n) {
          return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") +
            (n.urgent ? ' class="nav-urgent"' : "") + ">" + esc(n.label) + "</a></li>";
        }).join("") +
      "</ul></nav>";

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap">' +
        '<div class="footer-help">' +
          "<p><strong>" + esc(FOOTER_NOTE) + "</strong></p>" +
          '<p>命の危険があるときや、今すぐ誰かと話したいときは「<a href="/help.html">今すぐつらい人へ</a>」のページへ。緊急の連絡先と相談窓口をまとめています。</p>' +
        "</div>" +
        '<nav aria-label="フッターメニュー"><ul class="footer-nav">' +
          NAV.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>"; }).join("") +
        "</ul></nav>" +
        '<p class="footer-small">このサイトはアクセス解析・広告・Cookieを使っていません。' +
          "<br>© " + esc(SITE.name) + "</p>" +
      "</div>";

    document.body.insertBefore(header, document.body.firstChild);
    document.body.appendChild(footer);

    // キーボード操作向け：本文へスキップ
    var main = document.querySelector("main");
    if (main) {
      if (!main.id) main.id = "main";
      main.setAttribute("tabindex", "-1");
      var skip = document.createElement("a");
      skip.className = "skip-link";
      skip.href = "#" + main.id;
      skip.textContent = "本文へスキップ";
      document.body.insertBefore(skip, header);
    }

    // サイト名を入れる場所（<span data-site-name></span>）
    Array.prototype.forEach.call(document.querySelectorAll("[data-site-name]"), function (el) {
      el.textContent = SITE.name;
    });
  }

  // ---------- 悩みごとのページの一覧（data/articles.js に書いた順に並べる） ----------
  function articlesSorted() {
    return (D.articles || []).slice();
  }
  function categoryOf(id) {
    return (D.categories || []).filter(function (c) { return c.id === id; })[0] || {};
  }
  function articleCard(a) {
    var cat = categoryOf(a.category);
    return '<li class="card article-card">' +
      '<p class="card-meta"><span class="badge">' + esc(cat.label || "") + "</span></p>" +
      '<h3 class="card-title"><a href="' + esc(a.url) + '">' + esc(a.title) + "</a></h3>" +
      "<p>" + esc(a.summary) + "</p></li>";
  }
  function renderArticleList(el, list) {
    if (!el) return;
    el.innerHTML = list.length
      ? '<ul class="card-list">' + list.map(articleCard).join("") + "</ul>"
      : '<p class="empty">この分野のページは準備中です。</p>';
  }

  // ---------- 自分の悩みを探す（トップページ） ----------
  // 入れた言葉はこのページの中で照らし合わせるだけで、どこにも送りません。
  function norm(s) {
    s = String(s || "");
    if (s.normalize) s = s.normalize("NFKC");
    return s.toLowerCase()
      .replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }) // カタカナ→ひらがな
      .replace(/[\s、。，．,.!?！？「」『』（）()・…ー〜~]/g, "");
  }
  function matches(a, q) {
    var tokens = String(q || "").split(/[\s、,，]+/).map(norm).filter(Boolean);
    if (!tokens.length) return true;
    var hay = norm([a.title, a.summary].concat(a.keywords || []).join(" "));
    var keys = (a.keywords || []).map(norm).filter(function (k) { return k.length >= 1; });
    return tokens.some(function (t) {
      if (hay.indexOf(t) !== -1) return true;
      return keys.some(function (k) { return t.indexOf(k) !== -1; });
    });
  }
  // 危機の言葉や、近いページがない言葉のときに、結果より上に出す相談窓口（言葉は data/articles.js、番号は data/soudan.js）
  function finderHelp(q, none) {
    var nq = norm(q);
    if (!nq) return "";
    var hit = (D.finderHelp || []).filter(function (h) {
      return (h.words || []).some(function (w) { return nq.indexOf(norm(w)) !== -1; });
    });
    if (!hit.length && none) hit = (D.finderHelp || []).filter(function (h) { return h.whenNone; });
    return hit.map(function (h) {
      var items = (h.keys || []).map(function (k) {
        return (D.soudan || []).filter(function (s) { return s.key === k; })[0];
      }).filter(Boolean);
      return '<div class="urgent finder-help"><p class="finder-help-title">' + esc(h.title) + "</p><p>" + esc(h.lead) + "</p>" +
        '<ul class="help-tels">' + items.map(function (s) {
          var t = (s.tels || [])[0];
          return "<li><strong>" + esc(s.name) + "</strong>" +
            (t ? telLink(t.number, t.label) : '<span class="help-link">' + ext(s.url, "公式ページを開く") + "</span>") +
            '<span class="help-hours">' + (s.how && !t ? esc(s.how) + "。" : "") + "受付：" + esc(s.hours) + "</span></li>";
        }).join("") + "</ul>" +
        '<p><a class="urgent-button" href="/help.html">今すぐつらい人へ（ほかの電話・SNSの窓口）</a></p></div>';
    }).join("");
  }
  function renderFinder() {
    var box = $("finder-box"), out = $("new-articles");
    if (!box || !out) return;
    var all = articlesSorted();
    var words = (D.finderWords || []).filter(function (w) { return all.some(function (a) { return matches(a, w); }); });
    box.innerHTML =
      '<div class="finder">' +
        '<label for="finder-q" class="finder-label">今の気持ちや困っていること</label>' +
        '<div class="finder-row"><input id="finder-q" class="finder-input" type="search" autocomplete="off" ' +
          'placeholder="例：眠れない" aria-describedby="finder-status">' +
          '<button type="button" class="finder-clear" id="finder-clear">消す</button></div>' +
        '<div id="finder-help"></div>' +
        (words.length ? '<h3 class="finder-pick" id="pick-word">よくある悩みから選ぶ</h3><ul class="chips" aria-labelledby="pick-word">' + words.map(function (w) {
          return '<li><button type="button" class="chip" aria-pressed="false" data-word="' + esc(w) + '">' + esc(w) + "</button></li>";
        }).join("") + "</ul>" : "") +
        '<h3 class="finder-pick" id="pick-cat">カテゴリーから選ぶ</h3><ul class="chips" aria-labelledby="pick-cat">' + groupsList().map(function (g) {
          return '<li><button type="button" class="chip chip-cat" aria-pressed="false" data-group="' + esc(g.id) + '">' + esc(g.label) + "</button></li>";
        }).join("") + "</ul>" +
        '<div id="finder-sub"></div>' +
        '<p id="finder-status" class="finder-status" role="status" aria-live="polite"></p>' +
      "</div>";
    var input = $("finder-q"), status = $("finder-status"), help = $("finder-help"), helpNow = "";
    var sub = $("finder-sub"), group = null, cat = null; // 選んでいるカテゴリー（大きな区分と、その中の分野）
    function press(sel, test) {
      Array.prototype.forEach.call(box.querySelectorAll(sel), function (b) { b.setAttribute("aria-pressed", String(test(b))); });
    }
    // 選んだ結果が画面の外にあるときだけ、見えるところまで動かす
    function showResult(el) {
      var r = el.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) el.scrollIntoView({ block: "start" });
    }
    function drawSub() {
      var cats = group ? (group.cats || []).map(catById).filter(Boolean) : [];
      sub.innerHTML = cats.length > 1
        ? '<div class="finder-sub"><p class="finder-hint" id="pick-sub">「' + esc(group.label) + '」の中から、さらに選ぶ</p>' +
          '<ul class="chips" aria-labelledby="pick-sub"><li><button type="button" class="chip" aria-pressed="true" data-cat="">すべて</button></li>' +
          cats.map(function (c) {
            return '<li><button type="button" class="chip" aria-pressed="false" data-cat="' + esc(c.id) + '">' + esc(c.label) + "</button></li>";
          }).join("") + "</ul></div>"
        : "";
    }
    function updateCategory() {
      var cats = cat ? [cat] : (group.cats || []).map(catById).filter(Boolean);
      var ids = cats.map(function (c) { return c.id; });
      var hit = all.filter(function (a) { return ids.indexOf(a.category) >= 0; });
      var planned = cats.reduce(function (list, c) { return list.concat(c.planned || []); }, []);
      press("[data-word]", function () { return false; });
      press("[data-group]", function (b) { return b.getAttribute("data-group") === group.id; });
      press("[data-cat]", function (b) { return b.getAttribute("data-cat") === (cat ? cat.id : ""); });
      help.innerHTML = helpNow = "";
      status.textContent = "「" + (cat || group).label + "」のページ" + (hit.length ? "が " + hit.length + " 件あります。" : "は、まだ準備中です。");
      if (hit.length) renderArticleList(out, hit);
      else out.innerHTML = '<p class="finder-none">ページができるまでの間も、つらいときは<a href="/help.html">相談できる窓口</a>を使ってください。</p>';
      if (planned.length) {
        out.innerHTML += '<details class="finder-planned"' + (!hit.length && cat ? " open" : "") + "><summary>これから作るテーマ（準備中・" + planned.length + "件）</summary><ul>" +
          planned.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>";
      }
    }
    function leaveCategory() {
      group = cat = null;
      sub.innerHTML = "";
      press("[data-group]", function () { return false; });
    }
    function update() {
      var q = input.value;
      leaveCategory();
      var hit = all.filter(function (a) { return matches(a, q); });
      press("[data-word]", function (b) { return norm(b.getAttribute("data-word")) === norm(q); });
      var h = finderHelp(q, !hit.length);
      if (h !== helpNow) { help.innerHTML = h; helpNow = h; }
      if (!norm(q)) {
        status.textContent = "今ある悩みのページ（" + all.length + "件）";
      } else if (hit.length) {
        status.textContent = "近い悩みのページが " + hit.length + " 件あります。";
      } else {
        status.textContent = "この言葉に近いページは、まだありません。";
      }
      if (h) status.textContent = "相談できる窓口を、上に出しています。" + status.textContent;
      if (hit.length) {
        renderArticleList(out, hit);
      } else {
        out.innerHTML = '<div class="finder-none">' +
          "<p>ほかの言い方でも探してみてください。上の「カテゴリーから選ぶ」から選ぶこともできます。</p></div>";
      }
    }
    input.addEventListener("input", update);
    $("finder-clear").addEventListener("click", function () { input.value = ""; update(); input.focus(); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".chip") : null;
      if (!b) return;
      if (b.hasAttribute("data-word")) {
        input.value = b.getAttribute("data-word");
        update();
      } else if (b.hasAttribute("data-group")) {
        var id = b.getAttribute("data-group");
        input.value = "";
        if (group && group.id === id) { update(); return; } // もう一度押したら、選ぶ前に戻す
        group = groupsList().filter(function (g) { return g.id === id; })[0];
        cat = null;
        drawSub();
        updateCategory();
        showResult(sub.firstChild ? sub : status); // まず、中の分野を選べるところを見せる
        return;
      } else {
        cat = catById(b.getAttribute("data-cat")) || null;
        updateCategory();
      }
      showResult(helpNow ? help : status);
    });
    update();
  }

  // ---------- 分野（トップページの入口と「悩みの一覧」） ----------
  function catById(id) {
    return (D.categories || []).filter(function (c) { return c.id === id; })[0];
  }
  function groupsList() {
    // groups がなければ、分野を1つずつ区分として扱う
    if (D.groups && D.groups.length) return D.groups;
    return (D.categories || []).map(function (c) { return { id: c.id, label: c.label, note: c.note, cats: [c.id] }; });
  }
  function renderFieldGrid(el) {
    if (!el) return;
    var all = articlesSorted();
    el.innerHTML = '<ul class="field-grid">' + groupsList().map(function (g) {
      var n = all.filter(function (a) { return (g.cats || []).indexOf(a.category) >= 0; }).length;
      return '<li><a href="/nayami.html#' + esc(g.id) + '"><span class="field-name">' + esc(g.label) + "</span>" +
        esc(g.note || "") + '<span class="field-count">' + (g.cats || []).length + "分野・" +
        (n ? "ページ " + n + "件" : "準備中") + "</span></a></li>";
    }).join("") + "</ul>";
  }
  function renderNayami(el) {
    if (!el) return;
    var all = articlesSorted();
    var groups = groupsList();
    var toc = '<nav aria-label="区分の目次"><ul class="toc">' + groups.map(function (g) {
      return '<li><a href="#' + esc(g.id) + '">' + esc(g.label) + "</a></li>";
    }).join("") + "</ul></nav>";
    el.innerHTML = toc + groups.map(function (g) {
      var cats = (g.cats || []).map(catById).filter(Boolean);
      var catToc = '<ul class="cat-index">' + cats.map(function (c) {
        return '<li><a href="#' + esc(c.id) + '">' + esc(c.label) + "</a></li>";
      }).join("") + "</ul>";
      return '<section class="nayami-group" aria-labelledby="' + esc(g.id) + '">' +
        '<h2 id="' + esc(g.id) + '">' + esc(g.label) + "</h2>" +
        (g.note ? '<p class="group-note">' + esc(g.note) + "</p>" : "") + catToc +
        cats.map(function (c) {
          var list = all.filter(function (a) { return a.category === c.id; });
          var planned = c.planned || [];
          return '<section class="nayami-cat" aria-labelledby="cat-' + esc(c.id) + '">' +
            '<h3 id="' + esc(c.id) + '"><span id="cat-' + esc(c.id) + '">' + esc(c.label) + "</span></h3>" +
            (list.length ? '<ul class="card-list">' + list.map(articleCard).join("") + "</ul>" : "") +
            (planned.length ? '<div class="planned"><p class="planned-title">準備中のテーマ</p><ul>' +
              planned.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "") +
            "</section>";
        }).join("") + "</section>";
    }).join("");
  }

  // ---------- 相談窓口 ----------
  function soudanCard(s) {
    var tels = (s.tels || []).map(function (t) { return "<li>" + telLink(t.number, t.label) + "</li>"; }).join("");
    var rows = [];
    if (s.target) rows.push(["こんなとき", esc(s.target)]);
    if (s.hours) rows.push(["受付時間", esc(s.hours)]);
    if (s.how) rows.push(["相談の方法", esc(s.how)]);
    rows.push(["運営", esc(s.org)]);
    return '<li class="card soudan-card' + (s.group === "emergency" ? " emergency" : "") + '">' +
      '<h3 class="card-title">' + esc(s.name) + "</h3>" +
      (tels ? '<ul class="tel-list">' + tels + "</ul>" : "") +
      '<dl class="soudan-dl">' + rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>"; }).join("") + "</dl>" +
      (s.notes && s.notes.length ? '<ul class="notes">' + s.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "") +
      '<p class="soudan-link">' + ext(s.url, "公式ページを見る") + "</p>" +
      '<details class="soudan-source"><summary>確かめた公式ページ（' + formatDate(s.checked) + " 確認）</summary><ul>" +
        (s.sources || []).map(function (x) { return "<li>" + ext(x.url, x.label) + "</li>"; }).join("") +
      "</ul></details></li>";
  }
  function renderSoudan() {
    var groups = ["emergency", "tel", "chat", "local"];
    var all = D.soudan || [];
    groups.forEach(function (g) {
      var el = $("soudan-" + g);
      if (!el) return;
      var list = all.filter(function (s) { return s.group === g; });
      el.innerHTML = '<ul class="card-list">' + list.map(soudanCard).join("") + "</ul>";
    });
    var last = all.map(function (s) { return s.checked; }).sort().pop();
    var c = $("soudan-checked");
    if (c && last) c.innerHTML = timeTag(last);
  }

  // ---------- 実行 ----------
  renderLayout();
  if (page === "home") renderFinder();
  if (page === "home") renderFieldGrid($("field-grid"));
  if (page === "nayami") renderNayami($("nayami-list"));
  if (page === "help") renderSoudan();
})();
