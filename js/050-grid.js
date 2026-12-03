  /* =================== Product: home, listings, layouts and filters in side sheets =================== */
  /* One catalogue, many ways to look at it. Every layout reads the same filtered list and opens the same
     product page. The category, the filters and the display options survive a change of layout. */
  const orig = (p) => p.rep || p.id;
  const TONES = [["dark", "Dark"], ["mid", "Mid"], ["light", "Light"]];
  const toneOf = (p) => { const h = (p.color || "#888").replace("#", ""), [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), L = .2126 * r + .7152 * g + .0722 * b; return L < .28 ? "dark" : L > .62 ? "light" : "mid"; };
  const LOOKS = EDITS.map((e) => [e.id, e.label, new Set(e.ids)]);
  const CROPL = { neck: "Neckline", sleeve: "Shoulder & sleeve", fabric: "Fabric & print", hem: "Hem" };
  /* close-ups: recorded ones first, otherwise crops of the catalogue photo */
  const closeUps = (p) => p.spec ? p.spec.shots.map((d) => ({ src: d.src, label: d.label })) : Object.entries(p.crops || {}).map(([k, src]) => ({ src, label: CROPL[k] || k, crop: true }));

  LAYOUTS.prodList = [
    ["grid", "Card", "The reference grid: each style on its pad"],
    ["even", "Even", "A uniform grid, same size, same spacing"],
    ["bare", "Image only", "No pads, no text: just the garments"],
    ["large", "Large", "Three big images across, scroll for more"],
    ["uneven", "Non-even grid", "Large and small, mixed proportions"],
    ["motif", "Motif", "Editorial spreads: a hero, offsets and pairs"],
    ["story", "Product story", "Flat-lay, on model and two close-ups as one unit"],
    ["shelves", "Shelves", "A shelf for each category, scroll sideways"],
    ["c/v10", "Atelier", "One per screen on grey, with a fabric magnifier"],
    ["c/v02", "Ring", "A rainbow arc; scroll to move along"],
    ["c/v01", "Stage", "A lit stage, five across; scroll for more"],
    ["c/v04", "Rail", "One sideways rail"],
    ["c/a1", "Runway", "Walks past by itself; scroll to move along"]];
  const GRIDK = ["grid", "even", "bare", "large", "uneven", "motif", "story", "shelves"];
  /* small drawings of each layout for the sheet */
  const rc = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" opacity="${o}"/>`;
  const SCH = {
    grid: [0, 1, 2].map((c) => rc(5 + c * 19, 4, 16, 20) + rc(5 + c * 19, 26, 12, 2.5, .6)).join("") + [0, 1, 2].map((c) => rc(5 + c * 19, 32, 16, 10, .5)).join(""),
    bare: [0, 1, 2].flatMap((c) => [0, 1].map((rw) => `<path d="M${9 + c * 19} ${7 + rw * 19}h8l3 3-2 2v9h-10v-9l-2-2z" opacity=".9"/>`)).join(""),
    large: [0, 1, 2].map((c) => rc(4 + c * 19.5, 5, 17, 26)).join("") + [0, 1, 2].map((c) => rc(4 + c * 19.5, 34, 12, 2.5, .6)).join(""),
    "c/v04": [0, 1, 2, 3, 4].map((c) => rc(2 + c * 13, 11, 11, 18, c === 2 ? 1 : .55)).join(""),
    even: [0, 1, 2, 3].flatMap((c) => [0, 1].map((rw) => rc(4 + c * 14.5, 5 + rw * 18, 12, 15, .9))).join(""),
    uneven: rc(4, 5, 26, 34) + rc(33, 5, 12, 15) + rc(48, 5, 12, 21) + rc(33, 23, 12, 16) + rc(48, 29, 12, 10),
    motif: rc(4, 5, 24, 32) + rc(32, 9, 13, 17) + rc(48, 18, 12, 15) + rc(34, 30, 11, 9, .6),
    story: rc(4, 6, 20, 32) + rc(26, 6, 16, 32, .55) + rc(44, 6, 16, 15) + rc(44, 23, 16, 15),
    shelves: [0, 1].map((rw) => [0, 1, 2, 3, 4].map((c) => rc(4 + c * 12.5, 6 + rw * 18, 10, 13, c > 3 ? .4 : .9)).join("")).join(""),
    "c/v10": rc(4, 5, 30, 34) + rc(38, 10, 20, 3, .7) + rc(38, 16, 14, 2, .5) + rc(38, 27, 6, 6, .6) + rc(46, 27, 6, 6, .6) + rc(54, 27, 6, 6, .6),
    "c/v02": [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => { const a = k * Math.PI / 8, x = 32 + 24 * Math.sin(a), y = 34 - 26 * Math.cos(a); return `<rect x="${(x - 3).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="6" height="7" rx="1" opacity="${k ? .55 : 1}" transform="rotate(${k * 22.5} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join("") + rc(25, 20, 14, 17),
    "c/v01": [0, 1, 2, 3, 4].map((c) => rc(4 + c * 11.8, 9, 9.5, 12)).join("") + [0, 1, 2, 3, 4].map((c) => rc(4 + c * 11.8, 25, 9.5, 12, .45)).join(""),
    "c/a1": rc(2, 12, 14, 19, .4) + rc(22, 8, 20, 27) + rc(48, 12, 14, 19, .4) };
  const sch = (k) => `<svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${SCH[k] || ""}</g></svg>`;

  /* display options, remembered between visits */
  const optText = () => S.gtext !== "off", optBg = () => S.gbg !== "off";
  window.__GOPT = () => `${optText() ? "" : "g-notext "}${optBg() ? "" : "g-nobg"}`.trim();

  /* filters live per list, for this visit */
  const FL = {};
  const fOf = (id) => (FL[id] = FL[id] || { cat: null, g: null, look: null, tone: null, spec: false });
  const pass = (p, f) => (!f.cat || p.cat === f.cat) && (!f.g || p.group === f.g) && (!f.look || LOOKS.find((l) => l[0] === f.look)[2].has(orig(p))) && (!f.tone || toneOf(p) === f.tone) && (!f.spec || p.spec);
  const applyF = (s) => { const f = fOf(s.id); return s.list.filter((p) => pass(p, f)); };
  const countF = (s, k, v) => { const f = { ...fOf(s.id), [k]: v }; return s.list.filter((p) => pass(p, f)).length; };
  const nActive = (f) => (f.g ? 1 : 0) + (f.look ? 1 : 0) + (f.tone ? 1 : 0) + (f.spec ? 1 : 0);

  /* ---------- side sheet (primitives: min(440px, 94%), inset 8, radius 16; a bottom sheet on phones) ---------- */
  let SH = null;
  function sheet({ title, body, foot = "", onClick }) {
    closeSheet(true);
    const w = document.createElement("div"); w.className = "gsh-w";
    w.innerHTML = `<div class="gsh-veil" data-x></div><aside class="gsh" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><b>${esc(title)}</b><button class="ib" type="button" data-x aria-label="Close">${ico("x")}</button></header><div class="gsh-b">${body}</div>${foot ? `<footer>${foot}</footer>` : ""}</aside>`;
    document.body.append(w); requestAnimationFrame(() => w.classList.add("on"));
    w.addEventListener("click", (e) => { if (e.target.closest("[data-x]")) return closeSheet(); onClick && onClick(e, w); });
    const key = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); closeSheet(); } };
    addEventListener("keydown", key, true);
    SH = { w, key }; setTimeout(() => $("button:not([data-x])", w)?.focus({ preventScroll: true }), 60);
    return w;
  }
  function closeSheet(now) { if (!SH) return; const { w, key } = SH; SH = null; removeEventListener("keydown", key, true);
    if (now) { w.parentNode && w.parentNode.removeChild(w); return; } w.classList.remove("on"); setTimeout(() => w.parentNode && w.parentNode.removeChild(w), 300); }
  addEventListener("hashchange", () => closeSheet(true));

  /* ---------- pieces ---------- */
  const who = (p) => `${gname(p)} · ${p.cat}`;
  const gcard = (p, sid, cls = "", big = false) => { const sv = S.saved.includes(p.id);
    return `<div class="gc ${cls}"><button class="gc-o" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="gc-p"><img src="${big ? p.src : p.thumb}" alt="" loading="lazy" decoding="async"></span><span class="gc-t"><b>${esc(p.name)}</b><small>${esc(who(p))}</small></span></button><button type="button" class="heart${sv ? " on" : ""}" data-save="${p.id}" aria-label="${sv ? "Remove from saved" : "Save"}">${ico("heart")}</button></div>`; };
  const PERSON = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="12" cy="5.5" r="2.6"/><path d="M8 21v-6.5L6.5 10.8C6 9.4 7 8.6 8.6 8.6h6.8c1.6 0 2.6.8 2.1 2.2L16 14.5V21M10.5 21v-5M13.5 21v-5"/></g></svg>`;
  const modelSlot = (p, cls = "") => `<span class="mslot ${cls}" style="--c:${p.color}">${PERSON}<small>On model</small><em>Photo not supplied yet</em></span>`;
  /* Non-even and Motif: fixed rhythms, so the page reads as edited rather than random */
  const UNEVEN = ["L", "P", "P", "Q", "W", "P", "Q", "L", "P", "Q", "W", "P"];
  const RL = {};
  RL.grid = (L, sid) => `<div class="gx gx-grid">${L.map((p) => gcard(p, sid, "", true)).join("")}</div>`;
  RL.bare = (L, sid) => `<div class="gx gx-bare">${L.map((p) => gcard(p, sid, "", true)).join("")}</div>`;
  RL.large = (L, sid) => `<div class="gx gx-large">${L.map((p) => gcard(p, sid, "", true)).join("")}</div>`;
  RL.even = (L, sid) => `<div class="gx gx-even">${L.map((p) => gcard(p, sid)).join("")}</div>`;
  RL.uneven = (L, sid) => `<div class="gx gx-uneven">${L.map((p, i) => { const k = UNEVEN[i % UNEVEN.length]; return gcard(p, sid, "k-" + k, k === "L" || k === "W"); }).join("")}</div>`;
  RL.motif = (L, sid) => { const out = []; for (let i = 0; i < L.length; i += 5) { const g = L.slice(i, i + 5), t = "abc"[(i / 5) % 3];
      out.push(`<section class="mf mf-${t}">${g.map((p, j) => gcard(p, sid, "m" + j, j === 0)).join("")}</section>`); }
    return `<div class="gx gx-motif">${out.join("")}</div>`; };
  RL.story = (L, sid) => `<div class="gx gx-story">${L.map((p) => { const c = closeUps(p), sv = S.saved.includes(p.id);
    const det = (d, n) => d ? `<span class="st-d st-d${n}"><img src="${d.src}" alt="" loading="lazy" decoding="async"><i>${esc(d.label)}${d.crop ? " · crop" : ""}</i></span>` : `<span class="st-d st-d${n} st-x" style="background-image:url('${p.src}')"></span>`;
    return `<div class="gc st"><button class="gc-o" type="button" data-go="#/product/${p.id}/${sid}" aria-label="${esc(p.name)}"><span class="st-u"><span class="st-f gc-p"><img src="${p.src}" alt="" loading="lazy" decoding="async"><i>Flat-lay</i></span>${modelSlot(p, "st-m")}${det(c[0], 1)}${det(c[1], 2)}</span><span class="gc-t"><b>${esc(p.name)}</b><small>${esc(who(p))}</small></span></button><button type="button" class="heart${sv ? " on" : ""}" data-save="${p.id}" aria-label="${sv ? "Remove from saved" : "Save"}">${ico("heart")}</button></div>`; }).join("")}</div>`;
  RL.shelves = (L, sid) => CATS.map((c) => ({ c, l: L.filter((p) => p.cat === c) })).filter((g) => g.l.length).map((g) =>
    `<section class="gshelf"><header><h3>${esc(g.c)}</h3><small>${g.l.length} styles</small></header><div class="gx gx-shelf">${g.l.map((p) => gcard(p, sid)).join("")}</div></section>`).join("");

  /* category navigation: square pictures, the name below, All first */
  const repOf = (l, c) => l.find((p) => p.cat === c && !p.rep) || l.find((p) => p.cat === c);
  const cnav = (s, f) => { const cats = CATS.filter((c) => s.list.some((p) => p.cat === c)); if (cats.length < 2) return "";
    const four = cats.slice(0, 4).map((c) => repOf(s.list, c));
    const b = (c, pic, label) => `<button type="button" class="cn${(f.cat || "") === c ? " on" : ""}" data-cat="${esc(c)}" aria-pressed="${(f.cat || "") === c}"><span class="cn-i">${pic}</span><b>${esc(label)}</b></button>`;
    return `<nav class="cnav" aria-label="Categories">${b("", `<span class="cn-4">${four.map((p) => `<img src="${p.thumb}" alt="" loading="lazy">`).join("")}</span>`, "All")}${cats.map((c) => b(c, `<img src="${repOf(s.list, c).thumb}" alt="" loading="lazy">`, c)).join("")}</nav>`; };
  /* the filters in use, each one removable, under the categories */
  const actives = (s, f) => { const L = [];
    if (f.g) L.push(["g", f.g === "Mens" ? "Men" : "Women"]); if (f.look) L.push(["look", LOOKS.find((l) => l[0] === f.look)[1]]);
    if (f.tone) L.push(["tone", TONES.find((t) => t[0] === f.tone)[1] + " tones"]); if (f.spec) L.push(["spec", "Spec recorded"]);
    return L.length ? `<div class="fact">${L.map(([k, l]) => `<button type="button" class="fc on" data-fx="${k}">${esc(l)}${ico("x")}</button>`).join("")}<button type="button" class="fclr" data-fx="all">Clear all</button></div>` : ""; };

  const layoutSheet = (s, v) => { const opt = (k) => { const o = LAYOUTS.prodList.find((x) => x[0] === k); return `<button type="button" class="lo${k === v ? " on" : ""}" data-gl="${k}" aria-pressed="${k === v}">${sch(k)}<b>${esc(o[1])}</b><small>${esc(o[2])}</small></button>`; };
    const tg = (k, on, label, d) => `<button type="button" class="tgl" data-tg="${k}" aria-pressed="${on}"><span><b>${label}</b><small>${d}</small></span><span class="tgl-s"><span class="sw"><i></i></span><em>${on ? "On" : "Off"}</em></span></button>`;
    return `<span class="eyebrow">Grids</span><div class="los">${GRIDK.map(opt).join("")}</div>
      <span class="eyebrow">Views</span><div class="los">${LAYOUTS.prodList.filter((x) => !GRIDK.includes(x[0])).map((x) => opt(x[0])).join("")}</div>
      <span class="eyebrow">Display</span><div class="tgls">${tg("text", optText(), "Text", "Name and category with each image")}${tg("bg", optBg(), "Background", "A soft pad behind each garment")}</div>`; };
  const filterSheet = (s) => { const f = fOf(s.id), g2 = new Set(s.list.map((p) => p.group)).size > 1, cats = CATS.filter((c) => s.list.some((p) => p.cat === c));
    const chip = (k, v, label, extra = "") => { const on = f[k] === v, n = countF(s, k, on ? (k === "spec" ? false : null) : v);
      return `<button type="button" class="fc${on ? " on" : ""}" data-fk="${k}" data-fv="${v}" aria-pressed="${on}" ${!on && !n ? "disabled" : ""}>${extra}${esc(label)}${on ? "" : `<small>${n}</small>`}</button>`; };
    const grp = (h, body) => `<section class="fgp"><span class="eyebrow">${h}</span><div>${body}</div></section>`;
    return (g2 ? grp("Gender", chip("g", "Womens", "Women") + chip("g", "Mens", "Men")) : "") +
      (cats.length > 1 ? grp("Category", cats.map((c) => chip("cat", c, c)).join("")) : "") +
      grp("Look", LOOKS.map(([id, l]) => chip("look", id, l)).join("")) +
      grp("Tone", TONES.map(([id, l]) => chip("tone", id, l, `<i class="tn tn-${id}"></i>`)).join("")) +
      grp("Details", chip("spec", true, "Spec recorded")); };

  /* ---------- Product home: Women and Men, then categories, then collections ---------- */
  P.collection = () => { const W = WAYS().filter((w) => w.k === "g");
    const cats = CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c), g = l[0].group === "Mens" ? "men" : "women"; return { c, l, g, p: repOf(l, c) }; });
    const pg = page(head({ title: "Product", meta: `${PRODUCTS.length} styles` }) +
      `<div class="c-hero gdoors">${W.map((w, i) => tile(w, fan(setOf(w.h.split("/").pop()).list), "t-g t-g" + i)).join("")}</div>
      <section class="hsec"><header><h2>Categories</h2><small>${CATS.length}</small></header><div class="hcats">${cats.map((x) => `<button type="button" class="hcat" data-catgo="${x.g}|${esc(x.c)}"><span class="cn-i"><img src="${x.p.thumb}" alt="" loading="lazy"></span><b>${esc(x.c)}</b><small>${x.g === "men" ? "Men" : "Women"} · ${x.l.length} styles</small></button>`).join("")}</div></section>
      <section class="hsec"><header><h2>Collections</h2><small>${EDITS.length}</small></header><div class="hcols">${EDITS.map((e) => { const s = setOf("edit-" + e.id);
        return `<button type="button" class="hcol" data-go="#/set/edit-${e.id}"><span class="hcol-p">${e.show.map((i) => `<span><img src="${PR[i].thumb}" alt="" loading="lazy"></span>`).join("")}</span><span class="hcol-t"><b>${esc(e.label)}</b><small>${esc(e.note)}</small><em>${s.list.length} styles ${ico("arrow")}</em></span></button>`; }).join("")}</div></section>`, "phome");
    pg.addEventListener("click", (e) => { const t = e.target.closest("[data-catgo]"); if (!t) return; const [g, c] = t.dataset.catgo.split("|"); fOf(g).cat = c; go("#/set/" + g); });
    return pg; };

  /* ---------- Listing: title, layout and filter icons, categories, then the chosen layout ---------- */
  const SCR = {};
  addEventListener("hashchange", () => { if (cur && cur._setId) SCR[cur._setId] = cur.scrollTop; });
  P.set = (rt) => {
    const s = setOf(rt.a), f = fOf(s.id); ctxOf.prodList = s;
    if (f.cat && !s.list.some((p) => p.cat === f.cat)) f.cat = null;
    let v = curLayout("prodList", s);
    const isF = (k) => k.startsWith("c/");
    const right = `<button class="ib ib-lay" type="button" data-sheet="layout" aria-label="Layout and display" title="Layout">${ico("layout")}</button><button class="ib ib-flt" type="button" data-sheet="filter" aria-label="Filter" title="Filter">${ico("sliders")}<i class="ib-n" hidden></i></button>`;
    const pg = page(head({ crumb: [["Product", "#/collection"], [s.title]], title: s.title, meta: "", right }) + `<div class="gtop">${cnav(s, f)}<div class="gact"></div></div><div class="gbody"></div>`, "gpage" + (isF(v) ? " fp" : ""));
    pg._setId = s.id;
    const body = $(".gbody", pg);
    const opts = () => { body.classList.toggle("no-text", !optText()); body.classList.toggle("no-bg", !optBg());
      const fr = $("iframe", body); try { const d = fr && fr.contentDocument && fr.contentDocument.documentElement; if (d) { d.classList.toggle("g-notext", !optText()); d.classList.toggle("g-nobg", !optBg()); } } catch (e) {} };
    let lastKey = "";
    const draw = (anim) => { const L = applyF(s), key = v + "|" + L.length + "|" + JSON.stringify(f);
      const m = $(".ph h1 small", pg) || (() => { const x = document.createElement("small"); $(".ph h1", pg).append(x); return x; })();
      m.textContent = L.length === s.list.length ? `${s.list.length} styles` : `${L.length} of ${s.list.length} styles`;
      const n = nActive(f), bd = $(".ib-n", pg); bd.hidden = !n; bd.textContent = n; $(".ib-flt", pg).classList.toggle("on", !!n);
      $(".gact", pg).innerHTML = actives(s, f);
      pg.classList.toggle("fp", isF(v));
      if (key === lastKey) return opts(); lastKey = key;
      if (!L.length) body.innerHTML = `<div class="empty"><b>No styles match</b><p>Try another category or remove a filter.</p><button class="btn" type="button" data-fx="all">Clear filters</button></div>`;
      else if (isF(v)) { body.textContent = ""; const fe = frameEl(v, L.length === PRODUCTS.length ? null : L); body.append(fe); const fr = $("iframe", fe); fr.addEventListener("load", opts); }
      else { body.innerHTML = RL[v](L, s.id); if (v === "shelves") $$(".gx-shelf", body).forEach(hscroll); }
      opts();
      if (anim && !matchMedia("(prefers-reduced-motion: reduce)").matches) body.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" }); };
    draw(false);
    requestAnimationFrame(() => { pg.scrollTop = SCR[s.id] || 0; });
    const refreshFilterSheet = () => { if (SH && SH.w._kind === "filter") { $(".gsh-b", SH.w).innerHTML = filterSheet(s); $(".gsh-go", SH.w).textContent = `Show ${applyF(s).length} styles`; $(".gsh-clr", SH.w).disabled = !nActive(f) && !f.cat; } };
    const syncNav = () => { const nv = $(".cnav", pg); if (nv) $$(".cn", nv).forEach((b) => { const on = (f.cat || "") === b.dataset.cat; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); };
    const openLayout = () => { const w = sheet({ title: "Layout", body: layoutSheet(s, v), onClick: (e) => {
        const o = e.target.closest("[data-gl]"); if (o) { if (o.dataset.gl === v) return; v = o.dataset.gl; S.L.prodList = v; save(); $$(".lo", w).forEach((x) => { const on = x === o; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); pg.scrollTop = 0; draw(true); return; }
        const t = e.target.closest("[data-tg]"); if (t) { const k = t.dataset.tg === "text" ? "gtext" : "gbg"; S[k] = S[k] === "off" ? "on" : "off"; save(); const on = S[k] !== "off"; t.setAttribute("aria-pressed", on); $("em", t).textContent = on ? "On" : "Off"; opts(); } } }); w._kind = "layout"; };
    const openFilter = () => { const w = sheet({ title: "Filter", body: filterSheet(s), foot: `<button type="button" class="btn ghost gsh-clr" data-fx="all" ${!nActive(f) && !f.cat ? "disabled" : ""}>Clear all</button><button type="button" class="btn pri gsh-go" data-x>Show ${applyF(s).length} styles</button>`, onClick: (e) => {
        const c = e.target.closest("[data-fk]"); if (c && !c.disabled) { const k = c.dataset.fk; if (k === "spec") f.spec = !f.spec; else f[k] = f[k] === c.dataset.fv ? null : c.dataset.fv; syncNav(); draw(true); refreshFilterSheet(); return; }
        if (e.target.closest("[data-fx]")) { Object.assign(f, { cat: null, g: null, look: null, tone: null, spec: false }); syncNav(); draw(true); refreshFilterSheet(); } } }); w._kind = "filter"; };
    pg.addEventListener("click", (e) => {
      const sh = e.target.closest("[data-sheet]"); if (sh) return sh.dataset.sheet === "layout" ? openLayout() : openFilter();
      const c = e.target.closest(".cn"); if (c) { const k = c.dataset.cat || null; if (f.cat === k) return; f.cat = k; syncNav(); c.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }); draw(true); return; }
      const x = e.target.closest("[data-fx]"); if (x) { const k = x.dataset.fx; if (k === "all") Object.assign(f, { cat: null, g: null, look: null, tone: null, spec: false }); else if (k === "spec") f.spec = false; else f[k] = null; syncNav(); draw(true); } });
    return pg; };
  /* product views inside a frame open the same product page */
  window.__openProduct = (id) => go(`#/product/${id}/${(ctxOf.prodList && ctxOf.prodList.id) || "all"}`);
