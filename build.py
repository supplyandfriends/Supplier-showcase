import base64, json, os, re, shutil, sys
H = os.path.dirname(os.path.abspath(__file__)); ST = f"{H}/stage"; MED = f"{ST}/f"; OUT = f"{H}/docs"; os.makedirs(OUT, exist_ok=True)
rd = lambda p: open(p, encoding="utf-8").read()
# "web": media stay as files in docs/media and load on demand (the hosted site).
# "single": every photo and film is embedded, so one HTML file works offline.
MODE = sys.argv[1] if len(sys.argv) > 1 else "web"
SITE = "https://supplier-showcase.vercel.app/"
def MODE_WEB_COPY(p):
    rel = "media/" + os.path.relpath(p, ST).replace(os.sep, "/"); dst = f"{OUT}/{rel}"
    if not os.path.exists(dst): os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(p, dst)
def uri(p):
    if MODE == "web":
        rel = "media/" + os.path.relpath(p, ST).replace(os.sep, "/"); dst = f"{OUT}/{rel}"
        if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(p) or os.path.getsize(dst) != os.path.getsize(p):
            os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(p, dst)
        return rel
    # one file: films stream from the hosted site; photos use their lighter copy when there is one
    if p.endswith(".mp4"): MODE_WEB_COPY(p); return SITE + "media/" + os.path.relpath(p, ST).replace(os.sep, "/")
    lite = p[:-5] + ".lite.webp" if p.endswith(".webp") else None
    if lite and os.path.exists(lite): p = lite
    t = {"webp": "image/webp", "mp4": "video/mp4", "jpg": "image/jpeg"}[p.rsplit(".", 1)[1]]
    return f"data:{t};base64," + base64.b64encode(open(p, "rb").read()).decode()
def load(path): s = rd(path); return json.loads(s[s.index("["):s.rindex("]") + 1])
media = load(f"{MED}/assets/media.js")
for m in media:
    for k in ("src", "thumb", "poster"):
        if k in m: m[k] = uri(f"{MED}/{m[k]}")
prods = load(f"{ST}/c/assets/products.js")
for p in prods:
    for k in ("src", "thumb"): p[k] = uri(f"{ST}/c/{p[k]}")
    for d in p.get("shots", []):
        for k in ("src", "poster"):
            if k in d: d[k] = uri(f"{ST}/c/{d[k]}")
    if "crops" in p: p["crops"] = {k: uri(f"{ST}/c/{v}") for k, v in p["crops"].items()}
    if "spec" in p:
        p["spec"]["swatch"] = uri(f"{ST}/c/{p['spec']['swatch']}")
        for d in p["spec"]["shots"]: d["src"] = uri(f"{ST}/c/{d['src']}")
pages, lib = {}, {}
for fn in sorted(os.listdir(f"{ST}/c")):
    if not fn.endswith(".html"): continue
    html = rd(f"{ST}/c/{fn}")
    def css(mo): key = f"c/{mo.group(1)}"; lib.setdefault(key, rd(f"{ST}/c/assets/{mo.group(1)}")); return f"@@CSS:{key}@@"
    def js(mo):
        key = f"c/{mo.group(1)}"
        if not key.endswith("products.js"): lib.setdefault(key, rd(f"{ST}/c/assets/{mo.group(1)}").replace("</script", "<\\/script"))
        return f"@@JS:{key}@@"
    html = re.sub(r'<link rel="stylesheet" href="assets/([^"]+)">', css, html)
    html = re.sub(r'<script src="assets/([^"]+)"></script>', js, html)
    assert 'assets/' not in html, fn
    pages[f"c/{fn[:-5]}"] = html
J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
bundle = f"<script>window.__MEDIA = {J(media)};\nwindow.__PRODUCTS = {J(prods)};\nwindow.__LIB = {J(lib)};\nwindow.__PAGES = {J(pages)};</script>"
app = "\n".join(rd(f"{H}/js/{f}") for f in sorted(os.listdir(f"{H}/js")) if f.endswith(".js"))
html = rd(f"{H}/index.html")
html = html.replace('<link rel="stylesheet" href="app.css">', "<style>\n" + rd(f"{H}/app.css") + "\n" + rd(f"{H}/skins.css") + "\n" + rd(f"{H}/home.css") + "\n" + rd(f"{H}/home2.css") + "\n" + rd(f"{H}/home3.css") + "\n" + rd(f"{H}/stream.css") + "\n" + rd(f"{H}/polish.css") + "\n" + rd(f"{H}/mix.css") + "\n" + rd(f"{H}/explore.css") + "\n" + rd(f"{H}/pdp.css") + "\n" + rd(f"{H}/shop.css") + "\n" + rd(f"{H}/wave.css") + "\n</style>")
html = html.replace('<script src="supplier.js"></script>', bundle + "\n<script>\n" + rd(f"{H}/supplier.js") + "\n</script>")
html = html.replace('<script src="logo.js"></script>', "<script>\n" + rd(f"{H}/logo.js") + "\n</script>")
html = html.replace('<script src="app.js"></script>', "<script>\n" + app.replace("</script", "<\\/script") + "\n</script>")
out = f"{OUT}/index.html" if MODE == "web" else f"{OUT}/istanbul-tekstil-showcase.html"; open(out, "w", encoding="utf-8").write(html)
print(out, round(os.path.getsize(out) / 1e6, 1), "MB", len(pages), "product views")
