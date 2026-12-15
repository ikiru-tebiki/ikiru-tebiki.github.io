# 公開前の点検のうち、機械で確かめられることを確かめます。
#   python3 tools/check_site.py
# - 全ページが同じ ?v= の番号で style.css・data/*.js・app.js を読み込んでいるか
# - 外部のフォント・スクリプト・スタイルシート・解析・iframe・フォームを読み込んでいないか
# - 全ページが app.js を読み込んでいるか（ヘッダー・フッター〔注意書きと「今すぐつらい人へ」への入口〕は app.js が差し込みます）
# - app.js のフッターに、注意書きと /help.html への入口があるか
# - 悩みごとのページ（data-article のあるページ）に「出典」の一覧があり、本文の ※番号 がすべて出典の一覧にあるか
# - 悩みごとのページに「どこが、どう苦しいのか」の節があり、痛みを4つ以上に分けているか
# - data/articles.js に書いたページが実在するか
# 問題があれば一覧を表示して終了コード1で終わります。
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
problems = []
pages = sorted(glob.glob(os.path.join(ROOT, "*.html")))
versions = set()

for f in pages:
    name = os.path.basename(f)
    t = open(f, encoding="utf-8").read()
    # 外部から読み込むもの
    for tag, attr in (("script", "src"), ("link", "href"), ("img", "src"), ("iframe", "src")):
        for m in re.finditer(r"<%s\b[^>]*\b%s=\"([^\"]+)\"" % (tag, attr), t, re.I):
            v = m.group(1)
            if tag == "link" and re.search(r'rel="(canonical|alternate)"', m.group(0)):
                continue
            if re.match(r"(https?:)?//", v):
                problems.append("%s: 外部の読み込み <%s %s=%s>" % (name, tag, attr, v))
    if re.search(r"<(form|iframe)\b", t, re.I):
        problems.append("%s: form か iframe がある" % name)
    if re.search(r"google-analytics|googletagmanager|gtag\(|fonts\.googleapis|fonts\.gstatic|document\.cookie", t):
        problems.append("%s: 解析・外部フォント・Cookie の記述がある" % name)
    if "/assets/app.js" not in t:
        problems.append("%s: app.js を読み込んでいない（ヘッダー・フッターが出ない）" % name)
    for m in re.finditer(r'(?:src|href)="(/(?:assets|data)/[^"]+)"', t):
        v = re.search(r"\?v=([\w.-]+)$", m.group(1))
        if not v:
            problems.append("%s: ?v= のない読み込み %s" % (name, m.group(1)))
        else:
            versions.add(v.group(1))
    if 'http-equiv="Content-Security-Policy"' not in t:
        problems.append("%s: Content-Security-Policy がない" % name)
    # 悩みごとのページ
    if "data-article=" in t:
        if 'class="sources"' not in t:
            problems.append("%s: 出典の一覧がない" % name)
        if 'id="itami"' not in t or t.count('class="pain"') < 4 or t.count('class="angle"') != 6:
            problems.append("%s: 「どこが、どう苦しいのか」の節がない（痛みは4つ以上、角度は6つ）" % name)
        refs = set(re.findall(r'href="#(ref-\d+)"', t))
        ids = set(re.findall(r'id="(ref-\d+)"', t))
        for r in sorted(refs - ids):
            problems.append("%s: 本文の %s が出典の一覧にない" % (name, r))
        for r in sorted(ids - refs):
            problems.append("%s: 出典 %s が本文で使われていない" % (name, r))

if len(versions) > 1:
    problems.append("?v= の番号がページによって違う: " + ", ".join(sorted(versions)))

app = open(os.path.join(ROOT, "assets", "app.js"), encoding="utf-8").read()
if "医療や専門家の相談の代わりではありません" not in app or 'href="/help.html"' not in app:
    problems.append("assets/app.js: フッターの注意書きか「今すぐつらい人へ」への入口がない")
for js in glob.glob(os.path.join(ROOT, "assets", "*.js")) + glob.glob(os.path.join(ROOT, "data", "*.js")):
    s = open(js, encoding="utf-8").read()
    if re.search(r"fetch\(|XMLHttpRequest|document\.cookie|localStorage|sendBeacon|createElement\(\"script\"\)", s):
        problems.append("%s: 通信・Cookie・保存の処理がある" % os.path.relpath(js, ROOT))

arts = open(os.path.join(ROOT, "data", "articles.js"), encoding="utf-8").read()
for u in re.findall(r'url:\s*"/([^"]+)"', arts):
    if not os.path.exists(os.path.join(ROOT, u)):
        problems.append("data/articles.js: ページのファイル %s がない" % u)

drafts = sorted(os.path.basename(f) for f in pages if "（運営者執筆待ち）" in open(f, encoding="utf-8").read())
if drafts:
    print("お知らせ：「運営者より」がまだ書かれていないページ:", ", ".join(drafts))
print("確かめたページ:", len(pages), " ?v=:", ", ".join(sorted(versions)))
if problems:
    print("\n## 問題")
    for p in problems:
        print("- " + p)
    sys.exit(1)
print("問題は見つかりませんでした。")
