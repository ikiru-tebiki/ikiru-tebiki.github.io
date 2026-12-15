# sitemap.xml（検索エンジン向けのページ一覧）を作り直します。
#   python3 tools/build_sitemap.py
# 公開しているHTMLページをすべて載せ、更新日は各ファイルの最後のコミット日（未コミット・gitがない場合は今日）にします。
import datetime, glob, os, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://ikiru-tebiki.github.io/"
SKIP = {"404.html"}
ORDER = ["index.html", "help.html", "nayami.html", "dougu.html", "shikumi.html", "ijin.html", "shisou.html", "hon.html", "about.html"]


def lastmod(path):
    try:
        dirty = subprocess.run(["git", "status", "--porcelain", path], cwd=ROOT, capture_output=True, text=True).stdout.strip()
        if not dirty:
            out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", path], cwd=ROOT, capture_output=True, text=True).stdout.strip()
            if out:
                return out
    except OSError:
        pass
    return datetime.date.today().isoformat()


pages = [os.path.basename(p) for p in glob.glob(os.path.join(ROOT, "*.html"))]
pages = [p for p in pages if p not in SKIP]
pages.sort(key=lambda p: (ORDER.index(p) if p in ORDER else len(ORDER), p))
lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for p in pages:
    loc = BASE + ("" if p == "index.html" else p)
    lines += ["  <url>", "    <loc>%s</loc>" % loc, "    <lastmod>%s</lastmod>" % lastmod(p), "  </url>"]
lines.append("</urlset>")
with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(lines) + "\n")
print(len(pages), "pages")
