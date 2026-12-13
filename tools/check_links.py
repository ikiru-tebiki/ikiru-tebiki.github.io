# サイト内のリンクがまだ開けるかを確かめます。
#   python3 tools/check_links.py
# 外部リンク：404（ページがない）・410（削除）・つながらないURLがあれば「リンク切れ」として表示し、終了コード1で終わります。
#            403・429・503 などはロボット対策で弾かれただけのことが多いので「要目視」として表示するだけにします。
# サイト内リンク：/help.html のようなリンク先のファイルがなければ「リンク切れ」として表示します。
import concurrent.futures, glob, html, os, re, sys, urllib.error, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SELF = "ikiru-tebiki.github.io"
files = glob.glob(os.path.join(ROOT, "*.html")) + glob.glob(os.path.join(ROOT, "data", "*.js")) + \
    glob.glob(os.path.join(ROOT, "assets", "*.js"))

urls, internal = {}, {}
for f in files:
    text = open(f, encoding="utf-8").read()
    name = os.path.relpath(f, ROOT).replace("\\", "/")
    for u in re.findall(r'https?://[^\s"\'<>]+', text):
        u = html.unescape(u).rstrip(".,;")
        while u.endswith(")") and u.count(")") > u.count("("):  # 文中の閉じかっこは除く
            u = u[:-1]
        if any(h in u for h in ("w3.org", "sitemaps.org", SELF)):
            continue
        u = urllib.parse.quote(u, safe=":/?#[]@!$&'()*+,;=%~")  # 日本語のURLも確かめられるように
        urls.setdefault(u, set()).add(name)
    # サイト内リンク（"/..." で始まる href・src・url）
    for p in re.findall(r'(?:href|src|url)\s*[=:]\s*["\'](/[^"\'#?]*)', text):
        internal.setdefault(p, set()).add(name)

UA = "Mozilla/5.0 (compatible; site-link-check)"


def check(u):
    for method in ("HEAD", "GET"):
        try:
            req = urllib.request.Request(u, method=method, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=25) as r:
                return u, r.status
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (400, 403, 404, 405, 429, 500, 501, 503):
                continue  # HEAD を受け付けないサイトがあるので GET でもう一度
            return u, e.code
        except Exception as e:
            if method == "HEAD":
                continue
            return u, type(e).__name__
    return u, "?"


bad, warn = [], []
with concurrent.futures.ThreadPoolExecutor(8) as ex:
    for u, code in ex.map(check, sorted(urls)):
        if code in (404, 410) or isinstance(code, str):
            bad.append((u, code, urls[u]))
        elif isinstance(code, int) and code >= 400:
            warn.append((u, code, urls[u]))

for p, where in sorted(internal.items()):
    target = os.path.join(ROOT, p.lstrip("/"))
    if p.endswith("/"):
        target = os.path.join(target, "index.html")
    if not os.path.exists(target):
        bad.append((p, "ファイルなし", where))

print("確かめた外部URL:", len(urls), " サイト内リンク:", len(internal))
for title, lst in (("要目視（ロボット対策の可能性）", warn), ("リンク切れ", bad)):
    if lst:
        print("\n## " + title)
        for u, c, where in lst:
            print("- [%s] %s  （%s）" % (c, u, "、".join(sorted(where))))
if not bad and not warn:
    print("問題は見つかりませんでした。")
sys.exit(1 if bad else 0)
