import base64, json, os, re
H = os.path.dirname(os.path.abspath(__file__)); ST = f"{H}/stage"; MED = f"{ST}/f"; OUT = f"{H}/dist"; os.makedirs(OUT, exist_ok=True)
rd = lambda p: open(p, encoding="utf-8").read()
def uri(p):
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
html = html.replace('<link rel="stylesheet" href="app.css">', "<style>\n" + rd(f"{H}/app.css") + "\n" + rd(f"{H}/skins.css") + "\n" + rd(f"{H}/home.css") + "\n" + rd(f"{H}/home2.css") + "\n" + rd(f"{H}/home3.css") + "\n" + rd(f"{H}/stream.css") + "\n" + rd(f"{H}/polish.css") + "\n" + rd(f"{H}/mix.css") + "\n" + rd(f"{H}/explore.css") + "\n</style>")
html = html.replace('<script src="supplier.js"></script>', bundle + "\n<script>\n" + rd(f"{H}/supplier.js") + "\n</script>")
html = html.replace('<script src="logo.js"></script>', "<script>\n" + rd(f"{H}/logo.js") + "\n</script>")
html = html.replace('<script src="app.js"></script>', "<script>\n" + app.replace("</script", "<\\/script") + "\n</script>")
out = f"{OUT}/istanbul-tekstil-app.html"; open(out, "w", encoding="utf-8").write(html)
print(out, round(os.path.getsize(out) / 1e6, 1), "MB", len(pages), "product views")
