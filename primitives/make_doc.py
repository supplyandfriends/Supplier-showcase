"""Builds docs/primitives.html: the Supplier Showcase primitives, shown on the CUT&SOLD primitives-doc shell.
Screenshots come from a capture run of the live prototype (one per kept variant), inlined as webp."""
import base64, io, json, os, sys, html
from PIL import Image

SHOTS = sys.argv[1]  # folder with <id>.jpg, shots.json
HERE = os.path.dirname(os.path.abspath(__file__))
SHELL = os.path.join(HERE, "primitives-shell.css")
OUT = os.path.join(HERE, "..", "docs", "primitives.html")
e = html.escape

shots = json.load(open(os.path.join(SHOTS, "shots.json")))
SH = {s["id"]: s for s in shots}

def b64(id_, w=1120, q=60):
    im = Image.open(os.path.join(SHOTS, id_ + ".jpg")).convert("RGB")
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, "WEBP", quality=q, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()

# ---------------- what to use where: guidance per variant (only from what each variant does) ----------------
USE = {
 # main home
 "mh-film": ("Default. The supplier has one strong film that says who they are.", "The films are dark, shaky or under ten seconds."),
 "mh-scenes": ("Walking a first-time buyer through the parts in order: Production, Office & showroom, People, Product, Explore.", "There are fewer than four parts with pictures."),
 "mh-mosaic": ("Many good pictures and no single hero. The black centre carries the name.", "Fewer than seven usable pictures."),
 "mh-landing": ("A browsing visit: full-screen opening, then bento, film wall, process, the owner and product.", "A supplier with little material: the page will look empty."),
 # explore
 "vw-strip": ("Default. Films one after another in a strip: the calmest way to watch.", ""),
 "vw-wall": ("Seeing every film at once, 3 across and 2 down, the ones in view playing.", "Fewer than six films."),
 "vw-columns": ("A mixed set of vertical and square films; columns keep each film's own shape.", ""),
 "vw-feed": ("Watching one at a time with a title and a call to action, like a feed; the parts listed on the left.", ""),
 "vw-theatre": ("One film large on black, the others queued below.", "Short clips that need context."),
 # people
 "pe-faces": ("Default. Works with any photos: faces, names and roles.", ""),
 "pe-mosaic": ("Good portraits of different sizes.", "Phone snapshots or mixed backgrounds."),
 "pe-mosaicc": ("Same as Mosaic with the owner or team lead in the centre.", ""),
 "pe-fzwl": ("A wall of portraits, edge to edge.", "Portraits that aren't 4 : 5."),
 "pe-fztm": ("Showing who works in which team, as cards.", "One-team suppliers."),
 "pe-sheet": ("Many people, small photos: a contact sheet.", ""),
 # listing
 "pl-funi": ("Default. Browsing and comparing: every garment on a frame, one size, 3 across at most, 4px apart.", ""),
 "pl-mosaic": ("Showing make and finish: each garment large with three close-ups.", "Styles without close-ups (crops only)."),
 "pl-c_v10": ("A short, chosen set, one per screen with a fabric magnifier.", "The whole catalogue."),
 "pl-c_v01": ("A chosen set presented on a lit stage that slides sideways.", "The whole catalogue."),
 "pl-c_a1": ("A chosen set walking past by itself.", "The whole catalogue; anything a buyer needs to compare."),
 # pdp
 "pdp-studio3": ("Default. One screen: close-ups left, garment centre, facts right.", ""),
 "pdp-takeover": ("When the pictures need a row of their own.", ""),
}
SECUSE = {
 "prodhome:hero": "Film, split when there is a product film; Quiet when the photos are plain; Four doors to send buyers straight to a part.",
 "prodhome:gen": "Pinned for two departments of similar size; Line-up when one is much bigger.",
 "prodhome:cats": "Grid for up to 8 categories; Index or Shelf for more; Tinted when the garments are colourful.",
 "prodhome:cols": "Bento for 3–6 collections with close-ups; Sideways or Moving rows for many.",
 "hub:men": "Grid, full screen is the default. Index when names matter more than pictures. Shelves to browse garments without leaving.",
 "hub:categories": "Same set as Menswear and Womenswear, so the pages feel the same.",
 "hub:collections": "Bento, full screen is the default. Sample cards when every collection has a close-up.",
 "sechome:hero": "The opening of Production or Office: the film beside the words.",
 "sechome:topics": "Bento for 3–6 topics with good photos; Index when there are many.",
 "sechome:films": "Wall for many short films; Feature for one strong one.",
 "secall": "Every photo and film of the part. Grid is the default; Full bleed for a few strong pictures.",
 "sectopics": "All topics of the part. Rooms is calm and full screen; Carousel and Morph are lively.",
 "sectopic": "One topic. Grid by default; Reels to watch films one after another.",
}

# ---------------- pages ----------------
FOUND = [
 ("principles", "Principles", "Start"),
 ("colour", "Colour", "How it works"), ("type", "Typography", "How it works"), ("shape", "Shapes & ratios", "How it works"),
 ("space", "Space, depth & motion", "How it works"), ("units", "Units", "How it works"), ("controls", "Controls", "How it works"),
 ("expansion", "Expansion & detail", "How it works"),
]
WHERE = [
 ("home", "Main home", [("Opening", "home")]),
 ("prodhome", "Product home", [("Opening", "prodhome:hero"), ("Menswear & Womenswear", "prodhome:gen"), ("Categories", "prodhome:cats"), ("Collections", "prodhome:cols")]),
 ("hubs", "Hubs", [("Menswear · Womenswear", "hub:men"), ("Categories", "hub:categories"), ("Collections", "hub:collections")]),
 ("listing", "Product listing", [("Layouts", "listing")]),
 ("pdp", "Product detail", [("Opens as", "pdp")]),
 ("section", "Production & Office", [("Home: Opening", "sechome:hero"), ("Home: Topics", "sechome:topics"), ("Home: Films", "sechome:films"),
                                     ("Explore all", "secall"), ("By topic", "sectopics"), ("One topic", "sectopic")]),
 ("people", "People", [("Layouts", "people")]),
 ("explore", "Explore", [("Layouts", "explore")]),
]
LEDE = {
 "home": "The first screen a buyer sees. Four kept ways to open; Film is the default.",
 "prodhome": "One page, four sections. Each section picks one variant; the corner button switches them.",
 "hubs": "Menswear, Womenswear, Categories and Collections share their layouts so the four pages feel the same.",
 "listing": "One list of garments, five ways to look at it. Category, filters and spacing survive a change of layout.",
 "pdp": "How a garment opens from any list. Facts are only the ones recorded.",
 "section": "Production and Office are built the same way: a full-screen home, every picture, the topics, one topic.",
 "people": "Six kept layouts. Casting, Editorial and the maps are out of v1 (they need better photos or more work).",
 "explore": "Every film of the supplier in one place, filtered by part. Film strip is the default.",
}
DEFAULTS = {"mh-film", "vw-strip", "pe-faces", "pl-funi", "pdp-studio3", "hv-hero-1", "hv-gen-1", "hv-cats-1", "hv-cols-1",
            "hub-men-gridf", "hub-categories-gridf", "hub-collections-bentof", "sx-hero-1", "sx-topics-1", "sx-films-1",
            "sxa-grid", "sxc-cards3d", "sxt-grid"}

def frame(s, n, total):
    sid = s["id"]; use = USE.get(sid)
    tag = '<i class="tag d">Default</i>' if sid in DEFAULTS else '<i class="tag">Kept</i>'
    groups = ""
    if use:
        groups += f'<div class="s-grp"><span class="sk">Use when</span><p>{e(use[0])}</p></div>'
        if use[1]: groups += f'<div class="s-grp not"><span class="sk">Don\'t</span><p>{e(use[1])}</p></div>'
    return f'''<section class="sec" id="v-{sid}"><div class="frame"><div class="demo"><div class="shot"><img loading="lazy" src="{b64(sid)}" alt="{e(s["name"])}"></div></div>
<aside class="study"><div class="stop"><div><h3>{e(s["name"])}</h3><span class="sgrp">{pad(n)} / {pad(total)} · {tag}</span></div>
<button type="button" class="fs-btn" data-fs="{sid}" aria-label="See it larger"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button></div>
<div class="sbody"><p class="sdesc">{e(s["desc"])}</p>{groups}</div></aside></div></section>'''

pad = lambda n: f"{n:02d}"

def where_page(key, title, tabs):
    body, tabbar = "", ""
    for ti, (tname, grp) in enumerate(tabs):
        L = [s for s in shots if s["grp"] == grp]
        if not L: continue
        tid = f"{key}-{ti}"
        tabbar += f'<button type="button" data-tab="{tid}">{e(tname)} <small>{len(L)}</small></button>'
        intro = SECUSE.get(grp)
        body += f'<div class="tgrp" id="{tid}">' + (f'<p class="tnote"><b>{e(tname)}</b> · {e(intro)}</p>' if intro else "")
        body += "".join(frame(s, i + 1, len(L)) for i, s in enumerate(L)) + "</div>"
    n = sum(1 for (_, g) in tabs for s in shots if s["grp"] == g)
    return f'''<div class="pgv" data-page="{key}" hidden><div class="pg"><header class="pg-h"><span class="eb">Where we use it · {n} variants</span><h1>{e(title)}</h1><p>{e(LEDE[key])}</p></header>
<div class="stabs-w"><div class="stabs" role="tablist">{tabbar}</div></div>{body}</div></div>'''

# ---------------- foundations, built live ----------------
SW = [("--ink", "#111111", "Titles, names, the black of film grounds"), ("--body", "#3d3d3d", "Running text, notes"),
      ("--label", "#6e6e6e", "Counts, places, captions"), ("--deco", "#9a9a9a", "Sequence numbers, quiet marks"),
      ("--page", "#ffffff", "The page"), ("--sh1", "#f7f7f7", "Behind a garment or a card"), ("--sh2", "#f2f2f2", "Hover, a tile in a shaded block"),
      ("--hair", "#ececec", "The one hairline: index rows"), ("--wash", "#ffe8d7", "Quiet highlight. Never text"), ("--rust", "#99483f", "Down / negative, with a word")]

def study(title, grp, desc, items=(), spec=()):
    g = "".join(f'<div class="s-grp{" not" if k.startswith("Don") else ""}"><span class="sk">{e(k)}</span><p>{e(v)}</p></div>' for k, v in items)
    sp = ('<dl class="spec" style="margin-top:14px">' + "".join(f"<dt>{e(a)}</dt><dd>{b}</dd>" for a, b in spec) + "</dl>") if spec else ""
    return f'<aside class="study"><div class="stop"><div><h3>{e(title)}</h3><span class="sgrp">{e(grp)}</span></div></div><div class="sbody"><p class="sdesc">{e(desc)}</p>{g}{sp}</div></aside>'

def fsec(id_, demo, st):
    return f'<section class="sec" id="{id_}"><div class="frame"><div class="demo">{demo}</div>{st}</div></section>'

def fpage(key, title, lede, secs, eb="How it works"):
    return f'<div class="pgv" data-page="{key}" hidden><div class="pg"><header class="pg-h"><span class="eb">{eb}</span><h1>{e(title)}</h1><p>{e(lede)}</p></header><div class="no-tabs"></div>{"".join(secs)}</div></div>'

pages = []
# principles
PR = [("Only what the supplier gave us", "Every word, number, photo and film is theirs. Missing close-ups become labelled crops of the catalogue photo, never stand-ins."),
      ("Light, and the clothes carry the colour", "White page, neutral type. Black only behind films. A tile may take a garment's own colour, faintly."),
      ("Square pictures, round controls", "No radius on pictures, cards or sheets. Pills for actions, circles for faces and icon buttons."),
      ("No borders", "Separate with a shade step or with space. A hairline gap between pictures is fine."),
      ("Flat, unless it floats", "A shadow means “this sits above the page”: the filter tab, the sheet, the detail window, the owner chip."),
      ("Quiet motion", "Reveal on scroll, slow crossfades, hover zoom up to 1.05. Films play muted, only while in view."),
      ("One screen, one job", "An opening, a set to browse, or one thing in detail. Never two at once."),
      ("Every unit opens something", "A card leads to a list, a person, a film or a product. Nothing is a dead picture.")]
prin = "".join(f'<li><span class="n">{pad(i+1)}</span><b>{e(a)}</b><p>{e(b)}</p></li>' for i, (a, b) in enumerate(PR))
wl = "".join(f'<a href="#{k}" data-go="{k}"><span>{e(LEDE[k])}</span><b>{e(t)} →</b></a>' for k, t, _ in WHERE)
pages.append(f'''<div class="pgv" data-page="principles" hidden><div class="pg"><header class="pg-h"><span class="eb">Supplier Showcase · primitives · first draft</span><h1>Build a supplier's page from these, and only these</h1>
<p>Taken from the Istanbul Tekstil prototype as it stands. "How it works" gives the parts; "Where we use it" shows every kept variant of every page, screenshotted from the live build, with when to use it.</p></header>
<div class="no-tabs"></div><ul class="prin">{prin}</ul><h2 class="sub">Where we use it</h2><p class="lede">Eight page types. Each lists only the variants kept after review; the default is marked.</p><div class="where">{wl}</div></div></div>''')

# colour
sw = "".join(f'<div class="sw-c"><div class="sw" style="background:{h};box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)"></div><b>{t}</b><code>{h}</code><span>{e(u)}</span></div>' for t, h, u in SW)
tint = "".join(f'<div class="tn"><div style="background:color-mix(in srgb,{c} {p}%,#fff)"></div><code>{c} · {p}%</code></div>' for c, p in [("#2f4b7c", 14), ("#2f4b7c", 26), ("#b5462f", 14), ("#b5462f", 26), ("#3f6b4f", 20)])
pages.append(fpage("colour", "Colour", "The showcase is neutral. The garments and the films carry the colour.", [
 fsec("c-pal", f'<div class="pad"><div class="sh"><h3>Palette</h3><span>app.css :root</span></div><div class="sw-g">{sw}</div></div>',
      study("Ten tokens", "Neutrals · one highlight · one status", "Nothing else is a colour on a supplier page.",
            [("Use", "Ink for names and titles, label for counts and places, deco for 01 / 05."), ("Don't", "Wash as text, rust without a word, any new grey.")])),
 fsec("c-tint", f'<div class="pad"><div class="sh"><h3>Garment tint</h3><span>a tile takes its garment\'s colour</span></div><div class="tns">{tint}</div></div>',
      study("Tint, 14–26 %", "Allowed case", "Behind a category or a trio of garments, the ground may take the first garment's colour, mixed into white.",
            [("Use", "Tinted categories, Three on a tint."), ("Don't", "Tint text, buttons or headers.")])),
 fsec("c-ground", '<div class="pad"><div class="sh"><h3>Grounds</h3><span>one per section</span></div><div class="grs"><div style="background:#fff;box-shadow:inset 0 0 0 1px #eee"><b>White</b><span>garments, lists, people</span></div><div style="background:#f7f7f7"><b>Shade 1</b><span>behind cutouts and cards</span></div><div style="background:#111;color:#fff"><b>Black</b><span>films only: Explore, Mosaic centre, full-screen film</span></div></div></div>',
      study("Three grounds", "Rule", "White by default. Shade 1 behind a garment. Black only where films play.",
            [("Don't", "Stack two shades in one block, or put garments on black.")])),
]))
# type
RAMP = [("Display", "clamp(56px,7vw,124px)", 300, "Istanbul Tekstil", "Full-screen openings"),
        ("Section", "clamp(36px,4vw,64px)", 300, "From yarn to the cutting room", "A section's opening line, Index names"),
        ("Page title", "36px", 400, "Categories", "Hub, listing and people headers"),
        ("Card title", "16px", 500, "Knit polos", "Category, collection, person, film"),
        ("Body", "15px", 400, "Notes the supplier wrote, set at the body grey, about sixty characters a line.", "Notes, the owner's words"),
        ("Meta", "12px", 400, "24 styles · Menswear", "Counts, place, role, caption"),
        ("Eyebrow", "10.5px", 500, "PRODUCTION · 01 / 05", "Above a title")]
rows = "".join(f'<div class="row"><div style="font-size:{s};font-weight:{w};line-height:1.05;letter-spacing:{"-.03em" if w==300 else "0"};{"text-transform:uppercase;letter-spacing:.18em;" if n=="Eyebrow" else ""}{"color:#6e6e6e;" if n=="Meta" else ""}{"color:#3d3d3d;" if n=="Body" else ""}">{e(t)}</div><div class="num">{e(n)}<b>{e(s.replace("clamp","").strip("()"))} · {w}</b></div></div>' for n, s, w, t, _ in RAMP)
pages.append(fpage("type", "Typography", "Helvetica Neue, three weights. Big and light for openings, small and medium for names.", [
 fsec("t-ramp", f'<div class="pad"><div class="sh"><h3>Ramp, as used</h3></div>{rows}</div>',
      study("Seven sizes", "Helvetica Neue · 300 · 400 · 500", "Counted from app.css and shop.css: 11–13px meta and 300-weight display are the two ends.",
            [("Use", "One display line per screen. Counts under their names in meta."), ("Don't", "Bold numbers in a sequence; uppercase outside eyebrows.")])),
]))
# shapes
RAT = [("Film", "9/16", "Explore, Feed, Reels"), ("Portrait", "4/5", "People"), ("Garment", "3/4", "Cards, listing"), ("Category", "4/5", "Hubs, product home"),
       ("Close-up", "1/1", "Swatches, Mosaic"), ("Place", "4/3", "Production, Office")]
rat = "".join(f'<div class="rt"><div style="aspect-ratio:{r}"></div><b>{e(n)}</b><code>{r.replace("/", " : ")}</code><span>{e(u)}</span></div>' for n, r, u in RAT)
pages.append(fpage("shape", "Shapes & ratios", "Each subject keeps its own shape. Pictures are square-cornered; only controls and faces are round.", [
 fsec("s-rat", f'<div class="pad"><div class="sh"><h3>Ratio by subject</h3></div><div class="rts">{rat}</div></div>',
      study("Six ratios", "By subject", "Films stay vertical, places stay landscape.", [("Don't", "Crop a film to a landscape box or cut a garment's sides."), ("Use", "In a mixed wall, keep each item's own ratio and fill with columns.")])),
 fsec("s-corner", '<div class="pad"><div class="sh"><h3>Corners</h3></div><div class="cn"><div class="sq"></div><span class="pill">View all styles <i>→</i></span><span class="circ">IT</span><span class="ibx">⋯</span></div></div>',
      study("Square, pill, circle", "Three families", "Square for every picture and surface. Pill for an action. Circle for a face or an icon button.", [("Don't", "Round a picture, a card or a sheet.")])),
]))
# space
SP = [4, 8, 12, 16, 24, 32, 48, 80]
spr = "".join(f'<div class="row"><div><i class="bar" style="width:{v*3}px"></i></div><div class="num">--s{i+1}<b>{v}px</b></div></div>' for i, v in enumerate(SP))
pages.append(fpage("space", "Space, depth & motion", "Eight spacing numbers, a flat page, one easing.", [
 fsec("sp-scale", f'<div class="pad"><div class="sh"><h3>Spacing</h3><span>--s1 … --s8</span></div>{spr}</div>',
      study("Eight numbers", "Nothing between them", "Listing spacing options are Original, Edge, 4, 8, 16, 24 and 32.",
            [("Use", "Edge to edge with a 4px gap, or an even margin all round."), ("Don't", "A margin on one side only.")],
            [("Side rail", "72px · 248 open"), ("Header", "76px"), ("Page pad", "24px")])),
 fsec("sp-depth", '<div class="pad"><div class="sh"><h3>Depth</h3></div><div class="dp"><div class="flat">Flat<br><span>everything on the page</span></div><div class="flt">Floats<br><span>filter tab, sheet, detail window</span></div><div class="own"><i></i>Owner chip<br><span>white ring + shadow, on a picture</span></div></div></div>',
      study("Flat unless it floats", "Shadow = above the page", "--float: 0 4px 68px rgba(0,0,0,.1), 0 1px 1px rgba(0,0,0,.1), with --glass behind.", [("Don't", "Shadow a card or a tile that sits on the page.")])),
 fsec("sp-motion", '<div class="pad"><div class="sh"><h3>Motion</h3><span>hover the tiles</span></div><div class="mo"><div class="z"><b>Hover zoom</b><span>1.04–1.05</span></div><div class="rv"><b>Reveal</b><span>rise 16–24px + fade</span></div><div class="xf"><b>Crossfade</b><span>full-screen layers</span></div></div></div>',
      study("One easing", "cubic-bezier(.22,.8,.24,1)", "Reveal on scroll, slow crossfades, draggable shelves, films playing only in view.", [("Don't", "Bounce, spin, colour animation; sound on by default.")])),
]))
# units
UN = [("Garment tile", "3 / 4", "Cutout on shade 1 · name · category", "sh1"), ("Category card", "4 / 5", "1–3 garments · name · N styles", "sh1"),
      ("Collection card", "4 / 5", "Close-up or bento · name · note", "ph"), ("Film tile", "9 / 16", "Poster, plays in view · title · part", "dk"),
      ("Topic / place", "4 / 3", "Photo · topic · count", "ph"), ("Person", "4 / 5", "Portrait · name · role · team", "ph"),
      ("Entry card", "4 / 5", "Picture · part · one line · arrow", "ph"), ("Fact tile", "", "One recorded number + its label", "fact")]
un = "".join(f'<div class="un"><div class="uv {c}" style="{"aspect-ratio:"+r if r else ""}">{"<b>00</b><span>label</span>" if c=="fact" else ""}</div><b>{e(n)}</b><span>{e(t)}</span></div>' for n, r, t, c in UN)
pages.append(fpage("units", "Units", "Nine units make every page. Same unit, same look, everywhere.", [
 fsec("u-all", f'<div class="pad"><div class="sh"><h3>The units</h3><span>schematic · see them in use under "Where we use it"</span></div><div class="uns">{un}</div><div class="own2"><span class="circ"></span><div><b>Owner chip</b><span>face 42px, name, role · opens the person · top right on every home</span></div></div></div>',
      study("At most three lines", "Name · one meta · one action", "Every unit opens something: a list, a person, a film or a product.",
            [("Use", "The fact tile only for numbers the supplier recorded (window.FACTS)."), ("Don't", "Add a fourth line of text, or a badge.")])),
]))
# controls
pages.append(fpage("controls", "Controls", "Few controls, always in the same place.", [
 fsec("k-all", '<div class="pad"><div class="ctl"><span class="pill">View all styles <i>→</i></span><span class="pill gh">Watch larger</span><span class="ibx">←</span><span class="ibx">▦</span>'
      '<span class="ftab"><b>All</b><span>Product</span><span>Office</span><span>Production</span></span><span class="tog"><b>Grid</b><span>Reels</span></span><span class="dots"><i class="on"></i><i></i><i></i><i></i></span>'
      '<div class="snav"><b>Production</b><span>Office &amp; showroom</span><span>People</span><span>Product</span><span>Explore</span></div></div></div>',
      study("Eight controls", "Pill · ghost pill · icon · filter tab · toggle · dots · side nav · sheet",
            "Back top left, layout top right, filter tab bottom centre (hides on scroll; fixed on Theatre).",
            [("Use", "Only filter options that have content (no empty Showroom)."), ("Don't", "Let navigation cover a face or a garment.")])),
]))
pages.append(fpage("expansion", "Expansion & detail", "Four ways something opens. Esc closes; the page keeps its scroll.", [
 fsec("x-pdp", f'<div class="shot"><img loading="lazy" src="{b64("pdp-studio3")}" alt=""></div>',
      study("Centre takeover", "Product · default", "Close-ups left, garment centre, facts right, on one screen.", [("Use", "Every product, from every list.")])),
 fsec("x-list", '<div class="pad"><div class="xl"><div><b>Full takeover</b><span>a product whose pictures need a row</span></div><div><b>Side sheet</b><span>layout options, filters, a person</span></div><div><b>Full-screen film</b><span>any film tile</span></div></div></div>',
      study("The other three", "Sheet · takeover · film", "A side sheet never hides the whole page; a takeover does.", [("Don't", "Open a page in a new tab, or a sheet from a sheet.")])),
]))
for k, t, tabs in WHERE: pages.append(where_page(k, t, tabs))

rail = '<div class="brand"><span>CUT&amp;SOLD</span><b>Supplier Showcase</b></div><nav>'
cur = None
for k, t, g in FOUND:
    if g != cur: rail += f'<div class="grp">{g}</div>'; cur = g
    rail += f'<a href="#{k}" data-go="{k}">{e(t)}</a>'
rail += '<div class="grp">Where we use it</div>' + "".join(f'<a href="#{k}" data-go="{k}">{e(t)}</a>' for k, t, _ in WHERE) + "</nav>"

EXTRA = """
.brand b{display:block;font-size:15px;font-weight:500;letter-spacing:-.01em;color:var(--ink)}
.shot{position:relative;background:#f2f2f2;overflow:hidden;box-shadow:0 0 0 1px #F1F1F1}
.shot img{display:block;width:100%;height:auto}
.stabs small{font-size:11px;color:#BDBDBD;margin-left:3px}
.tgrp{scroll-margin-top:96px}
.tnote{max-width:var(--read);margin:6px auto 22px;font-size:13px;line-height:1.55;color:#6E6E6E;text-align:center}
.tnote b{color:var(--ink);font-weight:500}
.sgrp .tag{color:#BDBDBD}.sgrp .tag.d{color:var(--ink)}
.fsw-b img{display:block;max-width:100%;max-height:100%;margin:0 auto;object-fit:contain}
.tns{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.tn div{aspect-ratio:4/5}.tn code{display:block;margin-top:8px;font-size:10.5px;color:var(--deco)}
.grs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.grs div{height:150px;padding:16px;display:flex;flex-direction:column;justify-content:flex-end}.grs b{font-weight:500}.grs span{font-size:12px;opacity:.65}
.rts{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;align-items:end}.rt div{background:#f2f2f2}.rt b{display:block;margin-top:9px;font-size:12.5px;font-weight:500}.rt code{display:block;font-size:10.5px;color:var(--deco)}.rt span{display:block;font-size:11.5px;color:#6E6E6E}
.cn,.ctl{display:flex;flex-wrap:wrap;align-items:center;gap:18px}.cn .sq{width:120px;height:150px;background:#f2f2f2}
.pill{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 6px 0 20px;border-radius:999px;background:#111;color:#fff;font-size:14px}
.pill i{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fff;color:#111;font-style:normal}
.pill.gh{padding:0 18px;background:rgba(255,255,255,.72);color:#111;box-shadow:0 4px 68px rgba(0,0,0,.1),0 1px 1px rgba(0,0,0,.1)}
.circ{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#d9d9d9;color:#fff;font-size:13px;box-shadow:0 0 0 2px #fff,0 6px 16px rgba(0,0,0,.18)}
.ibx{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.72);box-shadow:0 4px 68px rgba(0,0,0,.1),0 1px 1px rgba(0,0,0,.1);color:#111}
.ftab{display:inline-flex;gap:4px;padding:5px;border-radius:999px;background:rgba(255,255,255,.72);box-shadow:0 4px 68px rgba(0,0,0,.1),0 1px 1px rgba(0,0,0,.1)}
.ftab>*{height:32px;padding:0 14px;display:grid;place-items:center;border-radius:999px;font-size:13px;color:#6e6e6e;font-weight:400}.ftab b{background:#111;color:#fff}
.tog{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:#f2f2f2}.tog>*{padding:6px 14px;border-radius:999px;font-size:12.5px;color:#6e6e6e;font-weight:400}.tog b{background:#fff;color:#111}
.dots{display:inline-flex;gap:6px}.dots i{width:6px;height:6px;border-radius:3px;background:#cfcfcf}.dots i.on{width:18px;background:#111}
.snav{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#6e6e6e}.snav b{color:#111;font-weight:500}
.bar{display:block;height:12px;background:#111}
.dp,.mo,.xl{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.dp>div,.mo>div,.xl>div{min-height:130px;padding:16px;font-size:13px;font-weight:500;display:flex;flex-direction:column;justify-content:flex-end}
.dp span,.mo span,.xl span{display:block;font-size:11.5px;font-weight:400;color:#6e6e6e}
.dp .flat{background:#f7f7f7}.dp .flt{background:rgba(255,255,255,.9);box-shadow:0 4px 68px rgba(0,0,0,.1),0 1px 1px rgba(0,0,0,.1)}
.dp .own{background:#8d8d8d;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.4)}.dp .own span{color:#fff}.dp .own i{width:42px;height:42px;border-radius:50%;background:#ccc;box-shadow:0 0 0 2px #fff,0 6px 16px rgba(0,0,0,.25);margin-bottom:auto}
.mo>div{background:#f2f2f2;transition:transform .6s cubic-bezier(.22,.8,.24,1),opacity .6s}.mo .z:hover{transform:scale(1.05)}.mo .rv:hover{transform:translateY(-16px)}.mo .xf:hover{opacity:.45}
.xl>div{background:#f7f7f7}
.uns{display:grid;grid-template-columns:repeat(8,1fr);gap:14px;align-items:end}.un b{display:block;margin-top:9px;font-size:12.5px;font-weight:500}.un span{display:block;font-size:11px;line-height:1.4;color:#6E6E6E}
.uv{background:#e9e9e9}.uv.sh1{background:#f7f7f7;box-shadow:inset 0 0 0 1px #eee}.uv.dk{background:#111}.uv.fact{aspect-ratio:4/5;background:#f7f7f7;display:flex;flex-direction:column;justify-content:flex-end;padding:10px}.uv.fact b{margin:0;font-size:28px;font-weight:300}
.own2{display:flex;align-items:center;gap:12px;margin-top:22px}.own2 b{display:block;font-size:13px;font-weight:500}.own2 span{font-size:11.5px;color:#6e6e6e}
"""

JS = """
const pages=[...document.querySelectorAll('.pgv')],links=[...document.querySelectorAll('.rail a')];
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
function show(k){if(!pages.some(p=>p.dataset.page===k))k='principles';pages.forEach(p=>p.hidden=p.dataset.page!==k);links.forEach(a=>a.setAttribute('aria-current',a.dataset.go===k));
 const pg=pages.find(p=>p.dataset.page===k);pg.querySelectorAll('.sec').forEach(s=>io.observe(s));scrollTo(0,0);spy(pg)}
let spyIO;function spy(pg){const tabs=[...pg.querySelectorAll('[data-tab]')];if(spyIO)spyIO.disconnect();if(!tabs.length)return;
 const set=id=>tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.tab===id));set(tabs[0].dataset.tab);
 spyIO=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)set(x.target.id)}),{rootMargin:'-30% 0px -60% 0px'});tabs.forEach(t=>spyIO.observe(document.getElementById(t.dataset.tab)))}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-tab]');if(t){document.getElementById(t.dataset.tab).scrollIntoView({behavior:'smooth'});return}
 const f=ev.target.closest('[data-fs]');if(f){const s=f.closest('.frame');document.querySelector('.fsw-h b').textContent=s.querySelector('h3').textContent;document.querySelector('.fsw-b').innerHTML='';document.querySelector('.fsw-b').append(s.querySelector('.shot img').cloneNode());document.body.classList.add('fs');return}
 if(ev.target.closest('.fsw-x'))document.body.classList.remove('fs')});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')document.body.classList.remove('fs')});
addEventListener('hashchange',()=>show(location.hash.slice(1)));show(location.hash.slice(1));
"""

doc = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Supplier Showcase — primitives (first draft)</title><style>{open(SHELL).read()}{EXTRA}</style></head><body>
<aside class="rail">{rail}</aside><main>{"".join(pages)}</main>
<div class="fsw"><div class="fsw-h"><div><b></b><span>1440 × 900, as built</span></div><button type="button" class="fsw-x">Close</button></div><div class="fsw-b"></div></div>
<script>{JS}</script></body></html>"""
open(OUT, "w").write(doc)
print("wrote", OUT, round(len(doc) / 1e6, 2), "MB", len(shots), "shots")
