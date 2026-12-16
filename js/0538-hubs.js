  /* =================== Sub-home pages: Menswear, Womenswear, Categories, Collections ===================
     Each lists its categories (or collections); every item opens its product list. Five ways to show them,
     shared by all four pages: Plates, Shelves, Rail, Stage and Index. A page title opens the same switcher
     everywhere, so you can move between the four pages, and between the lists inside one. */
  const HUBK = ["men", "women", "categories", "collections"];
  const HUBT = { men: "Menswear", women: "Womenswear", categories: "Categories", collections: "Collections" };
  LAYOUTS.hub = [
    ["gridf", "Grid, full screen", "Every item on one screen, edge to edge, fine lines between; the garments take turns, each on a soft shadow"],
    ["gridm", "Grid, framed", "The same grid with an even margin all round and open space between"],
    ["plates", "Plates", "Every item as a picture with its name, in a grid"],
    ["shelves", "Shelves", "A shelf of garments for each item, scroll sideways"],
    ["rail", "Rail", "Big pictures in one sideways rail"],
    ["stage", "Stage", "One item at a time, large, step through them"],
    ["index", "Index", "Names in large type; point at one to see its garments"],
    ["list", "List", "Quiet rows: a small picture, the name, the count"],
    ["words", "Words", "Only the names, set as one paragraph"],
    ["strips", "Strips", "Tall strips side by side; the one you point at opens up"],
    ["pairs", "Pairs", "Two large pictures to a row, staggered, lots of air"],
    ["slides", "Slides", "One item per screen, scroll down through them"]];
  if (!S.L.hub) S.L.hub = "plates";
  const deptLine = (L) => [["Mens", "Menswear"], ["Womens", "Womenswear"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");
  /* the items of a sub-home page, each with its list, a few faces and where it leads */
  const hubItems = (k) => {
    if (k === "men" || k === "women") { const G = k === "men" ? "Mens" : "Womens";
      return CATS.map((c) => ({ t: c, sub: HUBT[k], L: PRODUCTS.filter((p) => p.group === G && p.cat === c), h: `#/set/${k}~cat-${slug(c)}` })).filter((x) => x.L.length); }
    if (k === "categories") return CATS.map((c) => { const L = PRODUCTS.filter((p) => p.cat === c); return { t: c, sub: deptLine(L), L, h: `#/set/cat-${slug(c)}` }; });
    return [...EDITS.map((e) => ({ t: e.label, sub: e.note, L: setOf("edit-" + e.id).list, show: e.show, h: `#/set/edit-${e.id}` })),
      { t: "All styles", sub: "Every style in the catalogue.", L: PRODUCTS, h: "#/set/all" }]; };
  const facesOf = (x, n) => { const F = (x.show || []).map((i) => PR[i]).filter(Boolean), feat = (PICK.feat || []).map((i) => PR[i]).filter((p) => p && x.L.includes(p));
    const out = []; [...F, ...feat, ...x.L].forEach((p) => { if (out.length < n && !out.includes(p)) out.push(p); }); return out; };
  /* which sub-home page a product list belongs to */
  const hubOfSet = (s) => { const id = s.id || ""; if (id.startsWith("edit-") || id === "all") return "collections";
    if (id === "men" || id.startsWith("men~")) return "men"; if (id === "women" || id.startsWith("women~")) return "women"; return "categories"; };

  /* ---------- the switcher: in the middle of the page over a radial blur. The four pages on top; point at one
     to see its lists below, click to open it. ---------- */
  let NVP = null;
  const nvpClose = (now) => { if (!NVP) return; const { w, key } = NVP; NVP = null; removeEventListener("keydown", key, true);
    if (now) return w.remove(); w.classList.remove("on"); setTimeout(() => w.remove(), 320); };
  addEventListener("hashchange", () => nvpClose(true));
  function navPop(hub, curH) { nvpClose(true);
    const list = (k) => { const I = hubItems(k), all = [];
      return [...all, ...I].map((x) => `<button type="button" class="nvp-i${x.h === curH ? " on" : ""}" data-go="${x.h}">${esc(x.t)}<sup>${x.L.length}</sup></button>`).join(""); };
    const w = document.createElement("div"); w.className = "nvp";
    w.innerHTML = `<div class="nvp-veil" data-x></div><div class="nvp-in" role="dialog" aria-modal="true" aria-label="Browse">
      <nav class="nvp-hs">${HUBK.map((k) => `<button type="button" class="nvp-h${k === hub ? " on" : ""}" data-go="#/hub/${k}" data-nvh="${k}">${HUBT[k]}</button>`).join("")}</nav>
      <div class="nvp-is" data-nvl>${list(hub)}</div>
      <button type="button" class="nvp-x" data-x aria-label="Close">${ico("x")}</button></div>`;
    document.body.append(w); requestAnimationFrame(() => w.classList.add("on"));
    const show = (k) => { const l = $("[data-nvl]", w); if (l.dataset.k === k) return; l.dataset.k = k; l.innerHTML = list(k); $$(".nvp-h", w).forEach((b) => b.classList.toggle("on", b.dataset.nvh === k));
      if (!SRM) l.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" }); };
    $("[data-nvl]", w).dataset.k = hub;
    $$(".nvp-h", w).forEach((b) => { b.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && show(b.dataset.nvh)); b.addEventListener("focus", () => show(b.dataset.nvh)); });
    w.addEventListener("click", (e) => { if (e.target.closest("[data-x]")) return nvpClose(); if (e.target.closest("[data-go]")) nvpClose(true); });
    const key = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); nvpClose(); } }; addEventListener("keydown", key, true);
    NVP = { w, key }; setTimeout(() => $(".nvp-h.on", w)?.focus({ preventScroll: true }), 80); }
  /* a title that opens the switcher */
  const ttlBtn = (t) => `<span class="ttl ttl-off">${esc(t)}</span>`; /* titles are plain text: no switcher dropdown */
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-ttl]"); if (!t) return; e.preventDefault(); const [hub, h] = t.dataset.ttl.split("|"); navPop(hub, h); });

  /* ---------- the five ways ---------- */
  const HL5 = {};
  const pic = (p, cls = "") => `<span class="hx-f ${cls}" style="--c:${p.color}"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span>`;
  const cap = (x, n = true) => `<span class="hx-c"><b>${esc(x.t)}</b><small>${n ? `${x.L.length} styles` : esc(x.sub || "")}</small></span>`;
  HL5.plates = (I) => `<div class="hx-pl">${I.map((x, i) => `<button type="button" class="hx-pi lv" style="--i:${i % 5}" data-go="${x.h}">${pic(facesOf(x, 1)[0])}<span class="hx-pc"><b>${esc(x.t)}</b><small>${x.sub && !I.every((y) => y.sub === I[0].sub) ? esc(x.sub.replace(/Menswear/g, "Men").replace(/Womenswear/g, "Women")) + " · " : ""}${x.L.length} styles</small></span></button>`).join("")}</div>`;
  HL5.shelves = (I) => I.map((x) => `<section class="hx-sh lv"><header><button type="button" class="hx-sht" data-go="${x.h}"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></button><button type="button" class="hx-all" data-go="${x.h}">View all ${ico("arrow")}</button></header>
      <div class="hx-row">${x.L.slice(0, 14).map((p) => `<button type="button" class="hx-g" data-go="#/product/${p.id}/${x.h.split("/").pop()}" aria-label="${esc(p.name)}">${pic(p)}</button>`).join("")}<button type="button" class="hx-more" data-go="${x.h}"><span>All ${x.L.length}</span>${ico("arrow")}</button></div></section>`).join("");
  HL5.rail = (I) => `<div class="hx-rail">${I.map((x) => `<button type="button" class="hx-ri" data-go="${x.h}">${pic(facesOf(x, 1)[0])}${cap(x)}</button>`).join("")}</div>`;
  HL5.stage = (I) => `<div class="hx-st" data-st="0">${I.map((x, i) => `<button type="button" class="hx-sti${i ? "" : " on"}" data-go="${x.h}" aria-label="${esc(x.t)}">${facesOf(x, 3).map((p, j) => pic(p, "hx-s" + j)).join("")}</button>`).join("")}
      <div class="hx-stc"><span class="hx-stn">01 / ${String(I.length).padStart(2, "0")}</span><b class="hx-stt">${esc(I[0].t)}</b><small class="hx-sts">${I[0].L.length} styles</small></div>
      <button type="button" class="ib hx-stb hx-stp" data-stp="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="ib hx-stb hx-stx" data-stp="1" aria-label="Next">${ico("r")}</button>
      <nav class="hx-sdots">${I.map((x, i) => `<button type="button" class="${i ? "" : "on"}" data-sto="${i}" aria-label="${esc(x.t)}"><span>${esc(x.t)}</span></button>`).join("")}</nav></div>`;
  HL5.index = (I) => `<div class="hx-ix"><ol style="--r:${Math.ceil(I.length / 2)}">${I.map((x, i) => `<li><button type="button" data-go="${x.h}" data-ixi="${i}"><b>${esc(x.t)}</b><sup>${x.L.length}</sup></button></li>`).join("")}</ol>
      <div class="hx-ixp" aria-hidden="true">${I.map((x, i) => `<span data-ixp="${i}">${facesOf(x, 3).map((p, j) => pic(p, "hx-x" + j)).join("")}</span>`).join("")}</div></div>`;

  const face1 = (x) => facesOf(x, 1)[0];
  const det = (x) => { for (const p of facesOf(x, 4)) { const d = (p.shots || []).filter((q) => q.type !== "video" && q.src); if (d.length) return d[0].src; } return face1(x).src; };
  HL5.list = (I) => `<ol class="hx-ls">${I.map((x, i) => `<li class="lv" style="--i:${i % 6}"><button type="button" data-go="${x.h}"><span class="hx-lsn">${String(i + 1).padStart(2, "0")}</span>${pic(face1(x))}<b>${esc(x.t)}</b><small>${x.L.length} styles</small>${ico("arrow")}</button></li>`).join("")}</ol>`;
  HL5.words = (I) => `<p class="hx-wd">${I.map((x) => `<button type="button" data-go="${x.h}">${esc(x.t)}<sup>${x.L.length}</sup></button>`).join(`<i>/</i>`)}</p>`;
  HL5.strips = (I) => `<div class="hx-sp">${I.map((x, i) => `<button type="button" class="hx-spi" data-go="${x.h}" style="--i:${i}"><span class="hx-spm"><img src="${det(x)}" alt="" loading="lazy" decoding="async"></span><span class="hx-spc"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`).join("")}</div>`;
  HL5.pairs = (I) => `<div class="hx-pr">${I.map((x, i) => `<button type="button" class="hx-pri lv" data-go="${x.h}" style="--i:${i % 2}">${pic(face1(x))}<span class="hx-c"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`).join("")}</div>`;
  HL5.slides = (I) => `<div class="hx-sl">${I.map((x, i) => `<section class="hx-sli"><button type="button" data-go="${x.h}">${pic(face1(x))}<span class="hx-slc"><small>${String(i + 1).padStart(2, "0")} / ${String(I.length).padStart(2, "0")}</small><b>${esc(x.t)}</b><small>${x.L.length} styles${x.sub ? ` · ${esc(x.sub)}` : ""}</small></span></button></section>`).join("")}</div>`;
  /* ---------- Collections only: a bento board that always fits the screen. One column per collection, its pictures
     turning in a slow loop like a live board; the name and the count sit in the picture. Edge to edge, or with an even margin. ---------- */
  const BENTO = [["bentof", "Bento, full screen", "Edge to edge, no margins; the header sits inverted on the pictures"], ["bentom", "Bento, framed", "The same space all round as between the header and the pictures"]];
  const BSPL = [[1, 1], [7, 3], [1, 1, 1], [1, 1], [3, 2], [2, 3, 2]];
  /* close-ups only (a zoomed-in crop of the photo where a style has none); they drift slowly closer while shown */
  const bFrames = (x) => { const D = [], Z = []; facesOf(x, 10).forEach((p) => { (p.shots || []).filter((q) => q.type !== "video" && q.src).slice(0, 2).forEach((q) => D.push({ src: q.src })); Z.push({ src: p.src, z: 1 }); });
    return (D.length >= 3 ? D : [...D, ...Z]).slice(0, 6); };
  /* five arrangements on a 6 × 4 board; each letter is one collection's frame */
  const BGA = [["feature", "Feature", ["AABCDD", "AAEFDD", "GHHIJK", "GLMINN"]], ["columns", "Columns", ["ABBCDE", "AFGCHE", "IFJKHL", "IMJKNL"]],
    ["centre", "Centre", ["ABCCDE", "FBCCDG", "HIJKLG", "HIMMLN"]], ["rows", "Rows", ["AAABBC", "DEEEFF", "GGHIII", "JKKLMN"]], ["even", "Even", ["ABCDEFG", "HIJKLMN"]]];
  if (!BGA.some((x) => x[0] === S.L.bga)) S.L.bga = "feature";
  const areas = (rows) => { const R0 = {}; rows.forEach((r, y) => [...r].forEach((ch, x) => { const a = R0[ch] || (R0[ch] = { x0: x, y0: y, x1: x, y1: y }); a.x1 = Math.max(a.x1, x); a.y1 = Math.max(a.y1, y); })); return Object.keys(R0).sort().map((k) => R0[k]); };
  const bento = (I) => { const g = BGA.find((x) => x[0] === S.L.bga), rows = g[2], A = areas(rows);
    return `<div class="hx-bn hx-bn-${g[0]}" style="--bc:${rows[0].length};--br:${rows.length}">${I.slice(0, A.length).map((x, i) => { const F = bFrames(x), a = A[i];
      return `<button type="button" class="hx-bt" data-go="${x.h}" style="grid-area:${a.y0 + 1} / ${a.x0 + 1} / ${a.y1 + 2} / ${a.x1 + 2}" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="hx-bm" data-cy>${F.map((f, k) => `<img class="${f.z ? "bz" : "bd"}${k ? "" : " on"}" ${k ? "data-src" : "src"}="${f.src}" alt="" decoding="async">`).join("")}</span><span class="hx-bl"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`; }).join("")}</div>`; };
  /* rows and columns that fill one screen: 2 rows up to 16 items, 3 above; spare cells go to the first items, which stand two rows tall */
  const fitRC = (n) => { const r = n <= 6 ? 1 : n <= 16 ? 2 : 3, c = Math.ceil(n / r); return { r, c, x: r > 1 ? r * c - n : 0 }; };
  /* the full-screen grid: garments only, no frame behind them, a soft shadow under each; they take turns */
  /* Categories keep to five columns at most */
  const hubGrid = (I) => { const { r, c, x } = I.some((y) => y.h.startsWith("#/set/cat-")) && fitRC(I.length).c > 5 ? (() => { const c0 = 5, r0 = Math.ceil(I.length / c0); return { r: r0, c: c0, x: r0 * c0 - I.length }; })() : fitRC(I.length);
    return `<div class="hx-gd" style="--gc:${c};--gr:${r}">${I.map((it, i) => `<button type="button" class="hx-gc${i < x ? " tall" : ""}${i === (x ? 0 : (r - 1) * c) ? " bl" : ""}" data-go="${it.h}" aria-label="${esc(it.t)}, ${it.L.length} styles"><span class="hx-gm" data-cy>${facesOf(it, 4).map((p, k) => `<img class="${k ? "" : "on"}" ${k ? "data-src" : "src"}="${p.src}" alt="" decoding="async">`).join("")}</span><span class="hx-gl"><b>${esc(it.t)}</b><small>${it.L.length} styles</small></span></button>`).join("")}</div>`; };
  /* the close-up board for any set of items (Collections keep their own arrangements) */
  const hubBoard = (I) => { const { r, c, x } = fitRC(I.length);
    return `<div class="hx-bn hx-bn-fit" style="--bc:${c};--br:${r}">${I.map((it, i) => `<button type="button" class="hx-bt" data-go="${it.h}"${i < x ? ' style="grid-row: span 2"' : ""} aria-label="${esc(it.t)}, ${it.L.length} styles"><span class="hx-bm" data-cy>${bFrames(it).map((f, k) => `<img class="${f.z ? "bz" : "bd"}${k ? "" : " on"}" ${k ? "data-src" : "src"}="${f.src}" alt="" decoding="async">`).join("")}</span><span class="hx-bl"><b>${esc(it.t)}</b><small>${it.L.length} styles</small></span></button>`).join("")}</div>`; };
  const isCols = (I) => I.some((x) => x.h.startsWith("#/set/edit-"));
  HL5.bentof = (I) => isCols(I) ? bento(I) : hubBoard(I); HL5.bentom = HL5.bentof;
  const isLong = (it) => /Dress|Pant|Jumpsuit/.test(it.t);
  const hubGrid2 = (I) => { const t = I.filter(isLong).length, n = I.length + t;
    let best = null; [5, 4, 6].forEach((c) => { const h = (c - n % c) % c; if (!best || h < best.h) best = { c, h }; });
    const g = (I[0] || {}).h || "", gg = g.match(/^#\/set\/(men|women)~/);
    const allH = gg ? "#/set/" + gg[1] : "#/set/all", allN = gg ? (groups().find((x) => x.g === gg[1]) || {}).n : PRODUCTS.length;
    const T = I.filter(isLong), colOf = (it) => Math.max(1, Math.min(best.c, Math.round((T.indexOf(it) + 1) * (best.c + 1) / (T.length + 1))));
    return `<div class="hx-g2" style="--gc:${best.c}">${I.map((it) => `<button type="button" class="hx-g2c${isLong(it) ? " tall" : ""}" data-go="${it.h}"${isLong(it) ? ` style="grid-area: 1 / ${colOf(it)} / span 2 / span 1"` : ""} aria-label="${esc(it.t)}, ${it.L.length} styles"><span class="hx-gm" data-cy>${facesOf(it, 4).map((p, k) => `<img class="${k ? "" : "on"}" ${k ? "data-src" : "src"}="${p.src}" alt="" decoding="async">`).join("")}</span><span class="hx-g2l"><b>${esc(it.t)}</b><small>${it.L.length} styles</small></span></button>`).join("")}
      ${best.h ? `<button type="button" class="hx-g2c hx-g2all" data-go="${allH}" style="grid-column: span ${best.h}"><span class="hx-g2l"><b>All ${allN} styles</b>${ico("arrow")}</span></button>` : ""}</div>`; };
  HL5.gridf = hubGrid2; HL5.gridm = hubGrid2;
  function hubWire(pg, v, I) {
    if (v === "bentof" || v === "bentom" || v === "gridf" || v === "gridm") { const hv = new Set(), io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { hv.add(e.target); $$("img[data-src]", e.target).forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); } else hv.delete(e.target); }));
      $$("[data-cy]", pg).forEach((m) => io.observe(m)); let rr = 0;
      const tk = SRM ? 0 : setInterval(() => { if (!pg.isConnected) { clearInterval(tk); io.disconnect(); return; } const L = [...hv]; if (!L.length) return; const m = L[(rr += 3) % L.length], t = Date.now(); if (t - (m._t || 0) < 3000) return; m._t = t;
        const im = $$("img", m), at = im.findIndex((i) => i.classList.contains("on")), nx = im[(at + 1) % im.length]; if (nx === im[at] || !nx.complete || !nx.naturalWidth) return; im[at].classList.remove("on"); nx.classList.add("on"); }, 450); }
    if (v === "rail") { const r = $(".hx-rail", pg); r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) { e.preventDefault(); r.scrollBy({ left: e.deltaY * 1.2, behavior: "auto" }); } }, { passive: false }); shelfDrag(r); }
    if (v === "shelves") $$(".hx-row", pg).forEach(shelfDrag);
    if (v === "strips") { const sp = $(".hx-sp", pg); sp.addEventListener("wheel", (e) => { if (innerWidth > 760 && Math.abs(e.deltaY) > Math.abs(e.deltaX) && sp.scrollWidth > sp.clientWidth + 4) { e.preventDefault(); sp.scrollBy({ left: e.deltaY }); } }, { passive: false }); }
    if (v === "stage") { const st = $(".hx-st", pg), its = $$(".hx-sti", st), dots = $$("[data-sto]", st); let k = 0;
      const to = (n) => { k = (n + I.length) % I.length; its.forEach((x, i) => x.classList.toggle("on", i === k)); dots.forEach((x, i) => x.classList.toggle("on", i === k));
        $(".hx-stt", st).textContent = I[k].t; $(".hx-sts", st).textContent = `${I[k].L.length} styles`; $(".hx-stn", st).textContent = `${String(k + 1).padStart(2, "0")} / ${String(I.length).padStart(2, "0")}`; };
      st.addEventListener("click", (e) => { const b = e.target.closest("[data-stp]"), d = e.target.closest("[data-sto]"); if (b) { e.stopPropagation(); to(k + +b.dataset.stp); } else if (d) { e.stopPropagation(); to(+d.dataset.sto); } }, true);
      pg._keys = (e) => { if (e.key === "ArrowRight") to(k + 1); if (e.key === "ArrowLeft") to(k - 1); if (e.key === "Enter") go(I[k].h); };
      let wl = 0; st.addEventListener("wheel", (e) => { e.preventDefault(); const t = Date.now(); if (t - wl < 650 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 12) return; wl = t; to(k + (e.deltaY + e.deltaX > 0 ? 1 : -1)); }, { passive: false }); }
    if (v === "index") { const ix = $(".hx-ix", pg), ps = $$("[data-ixp]", ix);
      const bs = $$("[data-ixi]", ix), show = (i) => { if (i == null) return; ix.classList.add("hov"); ps.forEach((x) => x.classList.toggle("on", x.dataset.ixp === String(i))); bs.forEach((b) => b.classList.toggle("cur", b.dataset.ixi === String(i))); };
      show("0");
      $$("[data-ixi]", ix).forEach((b) => { b.addEventListener("pointerenter", () => show(b.dataset.ixi)); b.addEventListener("focus", () => show(b.dataset.ixi)); b.addEventListener("pointerleave", () => show(null)); b.addEventListener("blur", () => show(null)); }); }
    if (MVK[v]) mvWire(pg);
    if (v[0] === "k" && !MVK[v]) mvWire(pg); hvKWire(pg);
    looksWire(pg); }

  P.hub = (r) => { const k = HUBK.includes(r.a) ? r.a : "categories", I = hubItems(k), HL = hubList(k), vk = k === "collections" ? "hubc" : k === "categories" ? "hubk" : "hub";
    if (k === "collections" && !S.L.hubc) S.L.hubc = "bentof"; if (k === "categories" && !S.L.hubk) S.L.hubk = "plates"; if (!S.L.hubg) { S.L.hub = "plates"; S.L.hubg = 1; save(); } const v = HL.some((x) => x[0] === S.L[vk]) ? S.L[vk] : HL[0][0];
    const n = k === "collections" ? `${I.length} collections` : `${I.length} categories`;
    const pg = page(`<header class="ph gph hbh"><div class="gph-l"><button type="button" class="gnav gnav-back" data-gback aria-label="Back" title="Back">${ico("back")}</button></div><h1>${k === "collections" ? `<span class="ttl ttl-off">${HUBT[k]}</span>` : ttlBtn(HUBT[k], k, "#/hub/" + k)}</h1>
        <div class="ph-r"><span class="hbh-n">${n}</span><button class="ib" type="button" data-hubl aria-label="Layout" title="Layout">${ico("layout")}</button></div></header>
      <div class="hx hx-${v}">${HL5[v](I)}</div>${["stage", "slides", "bentof", "bentom", "fzss", "fzix", "fzcp"].includes(v) || v === "index" || k !== "collections" ? "" : `<footer class="hx-end"><button type="button" data-go="${k === "men" || k === "women" ? "#/set/" + k : "#/set/all"}">All ${k === "men" || k === "women" ? HUBT[k].toLowerCase() : "styles"} ${ico("arrow")}</button></footer>`}
      <button type="button" class="gnav gnav-menu gnav-fab" data-gmenu aria-label="Menu" title="Menu"><i></i><i></i></button>`, "gpage hbp hbp-" + v + " hbk-" + k);
    pg.addEventListener("click", (e) => { if (!e.target.closest("[data-hubl]")) return;
      sheet({ title: "Layout", body: `<section class="hs-g"><h3>${k === "collections" ? "Collections" : k === "categories" ? "Categories" : "Menswear and Womenswear"}</h3><div class="los">${HL.map(([x, nm, d]) => `<button type="button" class="lo${x === v ? " on" : ""}" data-hv="${x}" aria-pressed="${x === v}"><b>${nm}</b><small>${d}</small></button>`).join("")}</div></section>${v.startsWith("bento") && k === "collections" ? `<section class="hs-g"><h3>Bento arrangement</h3><div class="bga">${BGA.map(([x, nm, rows]) => `<button type="button" class="bga-b${x === S.L.bga ? " on" : ""}" data-bga="${x}" aria-pressed="${x === S.L.bga}"><span class="bga-m" style="--bc:${rows[0].length};--br:${rows.length}">${areas(rows).map((a) => `<i style="grid-area:${a.y0 + 1} / ${a.x0 + 1} / ${a.y1 + 2} / ${a.x1 + 2}"></i>`).join("")}</span><b>${nm}</b></button>`).join("")}</div></section>` : ""}`,
        onClick: (ev) => { const ga = ev.target.closest("[data-bga]"); if (ga) { S.L.bga = ga.dataset.bga; closeSheet(true); route(); return; } const b = ev.target.closest("[data-hv]"); if (!b) return; S.L[vk] = b.dataset.hv; save(); closeSheet(true); route(); } }); });
    const hd = $(".gph", pg); pg.addEventListener("scroll", () => hd.classList.toggle("stuck", pg.scrollTop > 6), { passive: true });
    requestAnimationFrame(() => hubWire(pg, v, I));
    return pg; };
