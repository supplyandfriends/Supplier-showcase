  /* =================== Explore: the video wall ===================
     Only films: the garment films from the catalogue and the films from the offices, showroom and factory.
     Filter by All, Product, Offices & showroom or Production; ten ways to lay them out. Every film opens full
     screen, with a way on to its product or its topic. Films load only when they are about to play. */
  OPEN.push("explore");
  const VWK = [["all", "All"], ["product", "Product"], ["office", "Office"], ["showroom", "Showroom"], ["production", "Production"]];
  let VWA = null; const vwAll = () => VWA || (VWA = (() => { const P0 = [], O = [], Pr = [];
    PRODUCTS.forEach((p) => (p.shots || []).forEach((s, j) => { if (s.type !== "video" || !s.src) return; const g = p.group === "Mens" ? "men" : "women";
      P0.push({ id: `${p.id}-${j}`, k: "product", src: s.src, poster: s.poster || p.src, w: s.w || 720, h: s.h || 1280, t: p.name, sub: `${gname(p)} · ${p.cat}`, grp: p.cat, go: `#/product/${p.id}/${g}`, gol: "Open the product" }); }));
    MEDIA.filter((m) => m.type === "video").forEach((m) => { const d = placeOfM[m.id]; if (!d) return;
      const o = { id: m.id, k: d.id === "showroom" ? "showroom" : d.sec === "office" ? "office" : "production", src: m.src, poster: m.poster, w: m.w, h: m.h, t: m.caption, sub: d.label, grp: d.label, go: `#/${d.sec}/${d.id}`, gol: `Open ${d.label.toLowerCase()}` };
      (o.k === "production" ? Pr : O).push(o); });
    /* All: the garment films, with a film from the factory or the offices every few */
    const site = []; for (let i = 0; i < Math.max(O.length, Pr.length); i++) { if (Pr[i]) site.push(Pr[i]); if (O[i]) site.push(O[i]); }
    const all = [], every = Math.max(2, Math.floor(P0.length / Math.max(1, site.length))); let s = 0;
    P0.forEach((x, i) => { all.push(x); if ((i + 1) % every === 0 && site[s]) all.push(site[s++]); }); while (s < site.length) all.push(site[s++]);
    return { all, product: P0, office: O.filter((x) => x.k === "office"), showroom: O.filter((x) => x.k === "showroom"), production: Pr }; })());
  const vwKind = { product: "Product", office: "Office", showroom: "Showroom", production: "Production" };

  /* a film tile: the poster shows at once; the film itself is fetched only when it plays */
  const vwV = (x, auto = true) => `<video muted loop playsinline preload="none" poster="${x.poster}" data-src="${x.src}"${auto ? " data-vwa" : ""}></video>`;
  const vwT = (x, i, { cls = "", style = "", cap = true, auto = true } = {}) => `<button type="button" class="vw-t ${cls}" data-i="${i}" style="${style}" aria-label="${esc(x.t)}"><img src="${x.poster}" alt="" loading="lazy" decoding="async">${vwV(x, auto)}${cap ? `<span class="vw-c"><small>${esc(x.sub)}</small><b>${esc(x.t)}</b></span>` : ""}</button>`;
  const vwPlayV = (v) => { if (!v) return; if (!v.src) v.src = v.dataset.src; v.play().then(() => v.parentNode.classList.add("on")).catch(() => {}); };
  const vwStopV = (v) => { if (v && v.src) v.pause(); };
  /* films that should play by themselves do so while they are well in view; the rest play while pointed at */
  function vwAuto(pg, root = null) {
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? vwPlayV(e.target) : vwStopV(e.target))), { root, threshold: .55 });
    $$("video[data-vwa]", pg).forEach((v) => io.observe(v));
    $$(".vw-t", pg).forEach((t) => { const v = $("video", t); if (!v || v.hasAttribute("data-vwa")) return; t.addEventListener("pointerenter", () => vwPlayV(v)); t.addEventListener("pointerleave", () => vwStopV(v)); });
    return io; }

  /* ---------- the ten layouts ---------- */
  const vwCols = (W) => W >= 1600 ? 6 : W >= 1200 ? 5 : W >= 860 ? 4 : 3;
  const VWL = [
    ["wall", "Wall", "Every film in an even wall, edge to edge; the films in view play", (L) => `<div class="vw-wall">${L.map((x, i) => vwT(x, i)).join("")}</div>`],
    ["columns", "Gliding columns", "Columns of different heights that trail a little behind your scrolling", (L) => `<div class="vw-cols" data-vwcols></div>`, (pg, L) => {
      const box = $("[data-vwcols]", pg), AR = ["9/16", "4/5", "3/4", "9/16", "1/1", "4/5"];
      const draw = () => { const n = vwCols(box.clientWidth || innerWidth), cols = Array.from({ length: n }, () => []), hs = new Array(n).fill(0);
        L.forEach((x, i) => { const ar = AR[(i * 7) % AR.length], [a, b] = ar.split("/").map(Number), c = hs.indexOf(Math.min(...hs)); hs[c] += b / a; cols[c].push(vwT(x, i, { style: `aspect-ratio:${ar}` })); });
        box.innerHTML = cols.map((c) => `<div class="vw-col">${c.join("")}</div>`).join(""); };
      draw(); silk(pg); trail(pg, () => $$(".vw-col", box)); }],
    /* Feed: a real feed. The kinds of film as a text list down the left; posts one under another in the middle,
       each with who posted it, the film and its caption; where you are in the feed on the right. */
    ["feed", "Feed", "Posts one under another, like a feed; the kinds of film listed down the left", (L) => { const f = VWK.some((x) => x[0] === S.L.vwf) ? S.L.vwf : "all";
      return `<div class="vw-fe"><nav class="vw-fe-n" aria-label="Show films from"><small>Explore films</small>${VWK.filter(([k]) => k === "all" || vwAll()[k].length).map(([k, l]) => `<button type="button" data-vwf="${k}" aria-pressed="${k === f}">${l}<small>${vwAll()[k].length}</small></button>`).join("")}</nav>
      <div class="vw-fe-l">${L.map((x, i) => `<article class="vw-fe-p" data-fi="${i}"><header><span class="vw-fe-a" aria-hidden="true">IT</span><span><b>Istanbul Tekstil</b><small>${esc(x.sub)}</small></span><em>${vwKind[x.k]}</em></header>
        <div class="vw-fe-m">${vwT(x, i, { cap: false })}</div><footer><b>${esc(x.t)}</b><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button></footer></article>`).join("")}</div>
      <aside class="vw-fe-r"><span class="vw-k" data-fen>01 / ${pad2(L.length)}</span><div class="vw-pg"><i data-fep></i></div><b data-fet>${esc(L[0] ? L[0].t : "")}</b></aside></div>`; }, (pg, L) => {
      const n = $("[data-fen]", pg), t = $("[data-fet]", pg), bar = $("[data-fep]", pg);
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const i = +e.target.dataset.fi; n.textContent = `${pad2(i + 1)} / ${pad2(L.length)}`; t.textContent = L[i].t; bar.style.transform = `scaleX(${(i + 1) / L.length})`; }), { rootMargin: "-45% 0px -45% 0px" });
      $$(".vw-fe-p", pg).forEach((a) => io.observe(a)); }],
    ["spotlight", "Spotlight", "One film large on the left; every other film beside it, point to preview, click to bring it over", (L) => `<div class="vw-sp"><div class="vw-sp-l"><div class="vw-sp-m"></div><div class="vw-sp-c"></div></div>
      <div class="vw-sp-r">${L.map((x, i) => vwT(x, i, { auto: false, cap: false, cls: "vw-sm" })).join("")}</div></div>`, (pg, L) => {
      const m = $(".vw-sp-m", pg), c = $(".vw-sp-c", pg); let cur = -1;
      const show = (i) => { cur = i; const x = L[i]; m.innerHTML = `<video muted loop playsinline autoplay poster="${x.poster}" src="${x.src}"></video><button type="button" class="vw-sp-o" data-vwo="${i}" aria-label="Full screen">${ico("fit")}</button>`;
        c.innerHTML = `<span class="vw-k">${vwKind[x.k]}</span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button>`;
        $$(".vw-sp-r .vw-t", pg).forEach((t) => t.classList.toggle("cur", +t.dataset.i === i)); };
      show(0); pg._vwPick = (i) => { show(i); return true; }; }],
    ["theatre", "Theatre", "A dark stage: the film in the middle plays large, its neighbours wait either side", (L) => `<div class="vw-th" tabindex="0"><div class="vw-th-t">${L.map((x, i) => vwT(x, i, { auto: false, cap: false })).join("")}</div>
      <div class="vw-th-c"></div><button type="button" class="vw-th-a" data-thd="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="vw-th-a nx" data-thd="1" aria-label="Next">${ico("r")}</button></div>`, (pg, L) => {
      const st = $(".vw-th", pg), T = $$(".vw-th-t .vw-t", pg), cap = $(".vw-th-c", pg); let k = 0, wl = 0;
      const to = (n) => { k = Math.max(0, Math.min(L.length - 1, n)); T.forEach((t, i) => { const d = i - k, a = Math.abs(d); t.style.transform = `translate(calc(-50% + ${d * 96}%), -50%) scale(${a ? .76 : 1})`; t.classList.toggle("cur", !d); t.style.opacity = a > 3 ? 0 : a ? (.55 - a * .1).toFixed(2) : 1; t.style.zIndex = 10 - a; const v = $("video", t); if (!d) vwPlayV(v); else vwStopV(v); });
        const x = L[k]; cap.innerHTML = `<span class="vw-k">${vwKind[x.k]} · ${pad2(k + 1)} / ${pad2(L.length)}</span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button>`; };
      st.addEventListener("click", (e) => { const a = e.target.closest("[data-thd]"); if (a) { e.stopPropagation(); to(k + +a.dataset.thd); } }, true);
      st.addEventListener("wheel", (e) => { e.preventDefault(); const t = Date.now(); if (t - wl < 420 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 8) return; wl = t; to(k + (e.deltaY + e.deltaX > 0 ? 1 : -1)); }, { passive: false });
      pg._vwPick = (i) => { if (i === k) return false; to(i); return true; };
      pg._keys2 = (e) => { if (e.key === "ArrowRight") to(k + 1); if (e.key === "ArrowLeft") to(k - 1); };
      to(0); }],
    ["sheet", "Contact sheet", "Small frames, many at a glance; point at one to play it", (L) => `<div class="vw-cs">${L.map((x, i) => `<div class="vw-cs-i">${vwT(x, i, { auto: false, cap: false })}<p><b>${esc(x.t)}</b><small>${esc(x.sub)}</small></p></div>`).join("")}</div>`],
    ["rows", "Rows", "A row for each category or topic; drag or scroll sideways along a row", (L) => { const G = []; L.forEach((x, i) => { let g = G.find((y) => y.t === x.grp); if (!g) G.push(g = { t: x.grp, k: x.k, L: [] }); g.L.push([x, i]); });
      return `<div class="vw-rows">${G.map((g) => `<section class="vw-row"><header><b>${esc(g.t)}</b><small>${vwKind[g.k]} · ${g.L.length} film${g.L.length === 1 ? "" : "s"}</small></header><div class="vw-row-r" data-noscroll-x>${g.L.map(([x, i]) => vwT(x, i, { cap: false })).join("")}</div></section>`).join("")}</div>`; },
      (pg) => $$(".vw-row-r", pg).forEach((r) => shelfDrag(r))],
    ["drift", "Drifting wall", "Columns drifting slowly up and down by themselves; point at the wall to stop it", (L) => { const n = 5, cols = Array.from({ length: n }, () => []);
      L.forEach((x, i) => cols[i % n].push(vwT(x, i)));
      return `<div class="vw-dr">${cols.map((c, j) => `<div class="vw-dr-c${j % 2 ? " up" : ""}" style="--s:${70 + j * 9}s"><div class="vw-dr-t">${c.join("")}${c.join("").replace(/data-vwa/g, "")}</div></div>`).join("")}</div>`; }],
    ["mosaic", "Mosaic", "Films of different sizes fitted together edge to edge, a few large", (L) => `<div class="vw-mz">${L.map((x, i) => vwT(x, i, { cls: ["big", "", "", "tall", "", "", "", "big", "", "tall", "", ""][i % 12] })).join("")}</div>`],
    ["index", "Index", "A list of every film; point at a name to play it large beside the list", (L) => `<div class="vw-ix"><ol class="vw-ix-l">${L.map((x, i) => `<li><button type="button" data-vwi="${i}"><small>${pad2(i + 1)}</small><b>${esc(x.t)}</b><span>${esc(x.sub)}</span></button></li>`).join("")}</ol><div class="vw-ix-r"><div class="vw-ix-m"></div><div class="vw-ix-c"></div></div></div>`, (pg, L) => {
      const m = $(".vw-ix-m", pg), c = $(".vw-ix-c", pg), B = $$("[data-vwi]", pg); let cur = -1;
      const show = (i) => { if (i === cur) return; cur = i; const x = L[i]; m.innerHTML = `<video muted loop playsinline autoplay poster="${x.poster}" src="${x.src}"></video>`; c.innerHTML = `<span class="vw-k">${vwKind[x.k]}</span><b>${esc(x.t)}</b><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button>`; B.forEach((b) => b.classList.toggle("on", +b.dataset.vwi === i)); };
      B.forEach((b) => { b.addEventListener("pointerenter", () => show(+b.dataset.vwi)); b.addEventListener("focus", () => show(+b.dataset.vwi)); b.addEventListener("click", () => vwOpen(L, +b.dataset.vwi)); }); show(0); }]];

  /* ---------- the full-screen player ---------- */
  function vwOpen(L, i) { dtOpen(L.map((x) => ({ views: [{ video: x.src, poster: x.poster, src: x.poster }], eye: `${vwKind[x.k]} · ${x.sub}`, title: x.t,
    facts: [["Kind", "Film"], ["From", vwKind[x.k]], [x.k === "product" ? "Category" : "Topic", x.grp]], go: x.go, gol: x.gol })), i); }

  /* ---------- the page ---------- */
  /* the layouts sheet, from the round button bottom right, as on the other pages */
  function vwSheet() { const vi = Math.max(0, VWL.findIndex((x) => x[0] === S.L.vw));
    sheet({ title: "Explore", body: `<section class="hs-g"><h3>Layout</h3><div class="los">${VWL.map(([k, nm, d], i) => `<button type="button" class="lo${i === vi ? " on" : ""}" data-vwl="${i}" aria-pressed="${i === vi}"><b>${pad2(i + 1)} · ${esc(nm)}</b><small>${esc(d)}</small></button>`).join("")}</div></section>`
        + `<section class="hs-g"><h3>Display</h3><button type="button" class="hs-sw${!NAV_OFF.on ? " on" : ""}" data-hs="nav" aria-pressed="${!NAV_OFF.on}"><span><b>Menu</b><small>Off: the cutandsold mark, top left, brings it back</small></span><i aria-hidden="true"></i></button></section>`,
      onClick: (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.vwl) { const k = VWL[+b.dataset.vwl][0]; closeSheet(); if (S.L.vw !== k) { S.L.vw = k; save(); route(); } return; }
        if (b.dataset.hs === "nav") { NAV_OFF.on = !NAV_OFF.on; navMode(); renderNav(parse()); b.classList.toggle("on", !NAV_OFF.on); b.setAttribute("aria-pressed", !NAV_OFF.on); } } }); }
  const vwsOn = () => root.classList.toggle("vws-on", parse().name === "explore");
  addEventListener("hashchange", () => requestAnimationFrame(vwsOn)); requestAnimationFrame(vwsOn);

  /* ---------- the page ---------- */
  P.explore = () => { const f = VWK.some((x) => x[0] === S.L.vwf) ? S.L.vwf : "all", vi = Math.max(0, VWL.findIndex((x) => x[0] === S.L.vw)), V = VWL[vi], L = vwAll()[f];
    const pg = page(`<div class="vw-ffw"><nav class="vw-ff" aria-label="Show films from">${VWK.filter(([k]) => k === "all" || vwAll()[k].length).map(([k, l]) => `<button type="button" data-vwf="${k}" aria-pressed="${k === f}">${l}<small>${vwAll()[k].length}</small></button>`).join("")}</nav></div>
      <div class="vw-b vwb-${V[0]}">${L.length ? V[3](L) : `<p class="vw-none">No films here yet.</p>`}</div>`, "vw-page vwp-" + V[0]);
    pg.addEventListener("click", (e) => {
      const fb = e.target.closest("[data-vwf]"); if (fb) { if (S.L.vwf !== fb.dataset.vwf) { S.L.vwf = fb.dataset.vwf; save(); route(); } return; }
      const o = e.target.closest("[data-vwo]"); if (o) return vwOpen(L, +o.dataset.vwo);
      const t = e.target.closest(".vw-t"); if (t && !e.target.closest("[data-go]")) { if (performance.now() - (pg._drag || 0) < 200) return; if (pg._vwPick && pg._vwPick(+t.dataset.i)) return; vwOpen(L, +t.dataset.i); } });
    pg._keys = (e) => { if (pg._keys2) pg._keys2(e); };
    /* the filter tab slips away while you scroll and comes back once you stop */
    const ff = $(".vw-ff", pg), fixed = /^theatre/.test(V[0]), t0 = performance.now(); let tm = 0;
    const moving = () => { if (!pg.isConnected) { removeEventListener("scroll", moving, true); removeEventListener("wheel", moving, true); return; }
      if (fixed || performance.now() - t0 < 900) return;
      ff.classList.add("away"); clearTimeout(tm); tm = setTimeout(() => ff.classList.remove("away"), 700); };
    addEventListener("scroll", moving, { capture: true, passive: true }); addEventListener("wheel", moving, { capture: true, passive: true });
    requestAnimationFrame(() => { if (V[4]) V[4](pg, L); vwAuto(pg); });
    return pg; };
