/*
 * 共通レイアウト（ヘッダー・メニュー・フッター）と、一覧の表示処理。
 * サイト名は data/site.js、記事は data/articles.js、窓口は data/soudan.js にあるので、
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
    { id: "kokoro", href: "/kokoro-karada.html", label: "心と体の不調" },
    { id: "ningen", href: "/ningen-kankei.html", label: "人間関係・孤独・コンプレックス" },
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

  // ---------- 記事 ----------
  function articlesSorted() {
    return (D.articles || []).slice().sort(function (a, b) {
      return String(b.published).localeCompare(String(a.published));
    });
  }
  function articleCard(a) {
    var cat = (D.categories || {})[a.category] || {};
    return '<li class="card article-card">' +
      '<p class="card-meta"><span class="badge">' + esc(cat.label || "") + "</span>" +
        "公開 " + timeTag(a.published) + "</p>" +
      '<h3 class="card-title"><a href="' + esc(a.url) + '">' + esc(a.title) + "</a></h3>" +
      "<p>" + esc(a.summary) + "</p></li>";
  }
  function renderArticleList(el, list) {
    if (!el) return;
    el.innerHTML = list.length
      ? '<ul class="card-list">' + list.map(articleCard).join("") + "</ul>"
      : '<p class="empty">この分野の記事は準備中です。</p>';
  }
  // 記事ページのいちばん上の日付（data/articles.js から）
  function renderArticleDates() {
    var id = document.body.getAttribute("data-article");
    var el = $("article-dates");
    if (!id || !el) return;
    var a = (D.articles || []).filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    el.innerHTML = "公開日：" + timeTag(a.published) + "　最終確認日：" + timeTag(a.checked);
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
  renderArticleDates();
  if (page === "home") renderArticleList($("new-articles"), articlesSorted().slice(0, 6));
  if (page === "kokoro" || page === "ningen") {
    renderArticleList($("article-list"), articlesSorted().filter(function (a) { return a.category === page; }));
  }
  if (page === "help") renderSoudan();
})();
