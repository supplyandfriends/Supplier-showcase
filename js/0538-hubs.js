  /* =================== Sub-home pages: Menswear, Womenswear, Categories, Collections ===================
     Each lists its categories (or collections); every item opens its product list. Five ways to show them,
     shared by all four pages: Plates, Shelves, Rail, Stage and Index. A page title opens the same switcher
     everywhere, so you can move between the four pages, and between the lists inside one. */
  const HUBK = ["men", "women", "categories", "collections"];
  const HUBT = { men: "Menswear", women: "Womenswear", categories: "Categories", collections: "Collections" };
  LAYOUTS.hub = [
    ["plates", "Plates", "Every item as a picture with its name, in a grid"],
    ["shelves", "Shelves", "A shelf of garments for each item, scroll sideways"],
    ["rail", "Rail", "Big pictures in one sideways rail"],
    ["stage", "Stage", "One item at a time, large, step through them"],
    ["index", "Index", "Names in large type; point at one to see its garments"]];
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

  /* ---------- the switcher: the four pages, then the lists of the current one ---------- */
  function navSheet(hub, curH) {
    const hx = (k) => `<button type="button" class="nv-h${k === hub ? " on" : ""}" data-go="#/hub/${k}"><b>${HUBT[k]}</b><small>${hubItems(k).length} ${k === "collections" ? "collections" : "categories"}</small></button>`;
    const it = (x) => `<button type="button" class="nv-i${x.h === curH ? " on" : ""}" data-go="${x.h}"><span class="nv-p" style="--c:${facesOf(x, 1)[0].color}"><img src="${facesOf(x, 1)[0].thumb}" alt="" loading="lazy"></span><span><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`;
    const extra = hub === "men" || hub === "women" ? `<button type="button" class="nv-i nv-all${curH === "#/set/" + hub ? " on" : ""}" data-go="#/set/${hub}"><span class="nv-p nv-pa">${ico("even")}</span><span><b>All ${HUBT[hub].toLowerCase()}</b><small>${setOf(hub).list.length} styles</small></span></button>` : "";
    sheet({ title: "Browse", body: `<section class="hs-g"><h3>Pages</h3><div class="nv-hs">${HUBK.map(hx).join("")}</div></section>
      <section class="hs-g"><h3><button type="button" class="nv-up" data-go="#/hub/${hub}">${HUBT[hub]} ${ico("arrow")}</button></h3><div class="nv-is">${extra}${hubItems(hub).map(it).join("")}</div></section>`,
      onClick: (e) => { if (e.target.closest("[data-go]")) closeSheet(true); } }); }
  /* a title that opens the switcher */
  const ttlBtn = (t, hub, h) => `<button type="button" class="ttl" data-ttl="${hub}|${h || ""}" aria-haspopup="dialog" title="Browse">${esc(t)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg></button>`;
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-ttl]"); if (!t) return; e.preventDefault(); const [hub, h] = t.dataset.ttl.split("|"); navSheet(hub, h); });

  /* ---------- the five ways ---------- */
  const HL5 = {};
  const pic = (p, cls = "") => `<span class="hx-f ${cls}" style="--c:${p.color}"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span>`;
  const cap = (x, n = true) => `<span class="hx-c"><b>${esc(x.t)}</b><small>${n ? `${x.L.length} styles` : esc(x.sub || "")}</small></span>`;
  HL5.plates = (I) => `<div class="hx-pl">${I.map((x, i) => `<button type="button" class="hx-pi lv" style="--i:${i % 5}" data-go="${x.h}">${pic(facesOf(x, 1)[0])}${cap(x)}</button>`).join("")}</div>`;
  HL5.shelves = (I) => I.map((x) => `<section class="hx-sh lv"><header><button type="button" class="hx-sht" data-go="${x.h}"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></button><button type="button" class="hx-all" data-go="${x.h}">View all ${ico("arrow")}</button></header>
      <div class="hx-row">${x.L.slice(0, 14).map((p) => `<button type="button" class="hx-g" data-go="#/product/${p.id}/${x.h.split("/").pop()}" aria-label="${esc(p.name)}">${pic(p)}</button>`).join("")}<button type="button" class="hx-more" data-go="${x.h}"><span>All ${x.L.length}</span>${ico("arrow")}</button></div></section>`).join("");
  HL5.rail = (I) => `<div class="hx-rail">${I.map((x) => `<button type="button" class="hx-ri" data-go="${x.h}">${pic(facesOf(x, 1)[0])}${cap(x)}</button>`).join("")}</div>`;
  HL5.stage = (I) => `<div class="hx-st" data-st="0">${I.map((x, i) => `<button type="button" class="hx-sti${i ? "" : " on"}" data-go="${x.h}" aria-label="${esc(x.t)}">${facesOf(x, 3).map((p, j) => pic(p, "hx-s" + j)).join("")}</button>`).join("")}
      <div class="hx-stc"><span class="hx-stn">01 / ${String(I.length).padStart(2, "0")}</span><b class="hx-stt">${esc(I[0].t)}</b><small class="hx-sts">${I[0].L.length} styles</small></div>
      <button type="button" class="ib hx-stb hx-stp" data-stp="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="ib hx-stb hx-stx" data-stp="1" aria-label="Next">${ico("r")}</button>
      <nav class="hx-sdots">${I.map((x, i) => `<button type="button" class="${i ? "" : "on"}" data-sto="${i}" aria-label="${esc(x.t)}"><span>${esc(x.t)}</span></button>`).join("")}</nav></div>`;
  HL5.index = (I) => `<div class="hx-ix"><ol>${I.map((x, i) => `<li><button type="button" data-go="${x.h}" data-ixi="${i}"><b>${esc(x.t)}</b><sup>${x.L.length}</sup></button></li>`).join("")}</ol>
      <div class="hx-ixp" aria-hidden="true">${I.map((x, i) => `<span data-ixp="${i}">${facesOf(x, 3).map((p, j) => pic(p, "hx-x" + j)).join("")}</span>`).join("")}</div></div>`;

  function hubWire(pg, v, I) {
    if (v === "rail") { const r = $(".hx-rail", pg); r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) { e.preventDefault(); r.scrollBy({ left: e.deltaY * 1.2, behavior: "auto" }); } }, { passive: false }); shelfDrag(r); }
    if (v === "shelves") $$(".hx-row", pg).forEach(shelfDrag);
    if (v === "stage") { const st = $(".hx-st", pg), its = $$(".hx-sti", st), dots = $$("[data-sto]", st); let k = 0;
      const to = (n) => { k = (n + I.length) % I.length; its.forEach((x, i) => x.classList.toggle("on", i === k)); dots.forEach((x, i) => x.classList.toggle("on", i === k));
        $(".hx-stt", st).textContent = I[k].t; $(".hx-sts", st).textContent = `${I[k].L.length} styles`; $(".hx-stn", st).textContent = `${String(k + 1).padStart(2, "0")} / ${String(I.length).padStart(2, "0")}`; };
      st.addEventListener("click", (e) => { const b = e.target.closest("[data-stp]"), d = e.target.closest("[data-sto]"); if (b) { e.stopPropagation(); to(k + +b.dataset.stp); } else if (d) { e.stopPropagation(); to(+d.dataset.sto); } }, true);
      pg._keys = (e) => { if (e.key === "ArrowRight") to(k + 1); if (e.key === "ArrowLeft") to(k - 1); if (e.key === "Enter") go(I[k].h); };
      let wl = 0; st.addEventListener("wheel", (e) => { e.preventDefault(); const t = Date.now(); if (t - wl < 650 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 12) return; wl = t; to(k + (e.deltaY + e.deltaX > 0 ? 1 : -1)); }, { passive: false }); }
    if (v === "index") { const ix = $(".hx-ix", pg), ps = $$("[data-ixp]", ix);
      const show = (i) => { ix.classList.toggle("hov", i != null); ps.forEach((x) => x.classList.toggle("on", x.dataset.ixp === String(i))); };
      $$("[data-ixi]", ix).forEach((b) => { b.addEventListener("pointerenter", () => show(b.dataset.ixi)); b.addEventListener("focus", () => show(b.dataset.ixi)); b.addEventListener("pointerleave", () => show(null)); b.addEventListener("blur", () => show(null)); }); }
    looksWire(pg); }

  P.hub = (r) => { const k = HUBK.includes(r.a) ? r.a : "categories", I = hubItems(k), v = curLayout("hub");
    const n = k === "collections" ? `${I.length} collections` : `${I.length} categories`;
    const pg = page(`<header class="ph gph hbh"><div class="gph-l"><button type="button" class="gnav gnav-back" data-gback aria-label="Back" title="Back">${ico("back")}</button></div><h1>${ttlBtn(HUBT[k], k, "#/hub/" + k)}</h1>
        <div class="ph-r"><span class="hbh-n">${n}</span><button class="ib" type="button" data-hubl aria-label="Layout" title="Layout">${ico("layout")}</button></div></header>
      <div class="hx hx-${v}">${HL5[v](I)}</div>${v === "stage" ? "" : `<footer class="hx-end"><button type="button" data-go="${k === "men" || k === "women" ? "#/set/" + k : "#/set/all"}">All ${k === "men" || k === "women" ? HUBT[k].toLowerCase() : "styles"} ${ico("arrow")}</button></footer>`}
      <button type="button" class="gnav gnav-menu gnav-fab" data-gmenu aria-label="Menu" title="Menu"><i></i><i></i></button>`, "gpage hbp hbp-" + v);
    pg.addEventListener("click", (e) => { if (!e.target.closest("[data-hubl]")) return;
      sheet({ title: "Layout", body: `<section class="hs-g"><h3>${HUBT[k]} and the other three pages</h3><div class="los">${LAYOUTS.hub.map(([x, nm, d]) => `<button type="button" class="lo${x === v ? " on" : ""}" data-hv="${x}" aria-pressed="${x === v}"><b>${nm}</b><small>${d}</small></button>`).join("")}</div></section>`,
        onClick: (ev) => { const b = ev.target.closest("[data-hv]"); if (!b) return; S.L.hub = b.dataset.hv; save(); closeSheet(true); route(); } }); });
    const hd = $(".gph", pg); pg.addEventListener("scroll", () => hd.classList.toggle("stuck", pg.scrollTop > 6), { passive: true });
    requestAnimationFrame(() => hubWire(pg, v, I));
    return pg; };
