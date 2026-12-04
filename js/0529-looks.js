  /* =================== Product home: five more layouts ===================
     Minimal, Scroll, Journal, Mixed (stories + editorial) and Index.
     Each shows every category and every collection at once, as a set. Motion stays quiet:
     things fade or slide in, never turn or spin. */
  LAYOUTS.prodHome.push(
    ["minimal", "Minimal", "Lots of space, small type, a few garments at a time"],
    ["scroll", "Scroll", "The page moves with your scroll: a sideways gallery and stacked collections"],
    ["journal", "Journal", "A fashion magazine: small captions, numbered pages, an asymmetric layout"],
    ["mixed", "Mixed", "Stories with editorial pages: garment films and big pictures together"],
    ["index", "Index", "Everything listed: categories with a preview, collections as contact sheets"]);
  const LK_KEYS = ["minimal", "scroll", "journal", "mixed", "index"];
  const tn = (p) => p.thumb || p.src;
  const nn = (i) => String(i + 1).padStart(2, "0");
  const pick = (ids) => (ids || []).map((id) => PR[id]).filter(Boolean);
  const leadOf = (g) => g === "men" ? (PR[PICK.manLead] || setOf("men").list[0]) : (PR[PICK.womanLead] || setOf("women").list[0]);
  const catSet = () => CATS.map((c) => { const L = PRODUCTS.filter((p) => p.cat === c); return { c, L, n: L.length, p: L.find((p) => (PICK.feat || []).includes(p.id)) || L[0], h: `#/set/cat-${slug(c)}` }; });
  const colSet = () => { const used = new Set(); return colItems().map((c) => { const L = setOf(c.h.replace("#/set/", "")).list;
    const p = L.find((q) => !used.has(q.id) && detailOf(q)) || L.find((q) => !used.has(q.id)) || L[0]; used.add(p.id); return { ...c, L, p, d: detailOf(p) || { src: p.src } }; }); };
  const featured = () => { const F = pick(PICK.feat); return F.length ? F : PRODUCTS.slice(0, 8); };
  const gallery = () => { const seen = new Set(), out = []; [...pick(PICK.feat), ...pick(PICK.all3), ...pick(PICK.trio), ...pick(PICK.trio2), ...pick(PICK.men3), ...pick(PICK.women3)].forEach((p) => { if (!seen.has(p.id)) { seen.add(p.id); out.push(p); } }); return out.length >= 6 ? out : PRODUCTS.slice(0, 12); };
  const lv = (i) => `class="lv" style="--i:${i}"`;

  /* ---------- 1 · Minimal ---------- */
  const minimal = () => { const F = featured(), cats = catSet(), cols = colSet();
    return page(`<div class="lk-in mn">
      <header class="mn-top lv"><span class="lk-k">Istanbul Tekstil</span><h1>${HTITLE}</h1><span class="lk-k">${PRODUCTS.length} styles</span></header>
      <section class="mn-pair">${["men", "women"].map((g, i) => { const p = leadOf(g), n = setOf(g).list.length;
        return `<button type="button" class="mn-g lv" style="--i:${i}" data-go="#/set/${g}"><span class="mn-m"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></span><span class="mn-c"><b>${g === "men" ? "Menswear" : "Womenswear"}</b><small>${n} styles</small></span></button>`; }).join("")}</section>
      <section class="mn-sec"><h2 class="lk-k lv">Categories</h2>
        <div class="mn-cats lv" data-pvz>${cats.map((k) => `<button type="button" data-go="${k.h}" data-pv="${tn(k.p)}">${esc(k.c)}<sup>${k.n}</sup></button>`).join("")}</div>
        <span class="mn-pv" aria-hidden="true"><img alt=""></span></section>
      <section class="mn-sec"><h2 class="lk-k lv">Collections</h2>
        <div class="mn-cols">${cols.map((c, i) => `<button type="button" ${lv(i % 4)} data-go="${c.h}"><span class="mn-cm">${c.L.slice(0, 3).map((p) => `<img src="${tn(p)}" alt="" loading="lazy">`).join("")}</span><b>${esc(c.label)}</b><small>${c.n} styles</small></button>`).join("")}</div></section>
      <section class="mn-sec"><h2 class="lk-k lv">Selected</h2>
        <div class="mn-grid">${F.map((p, i) => `<button type="button" ${lv(i % 4)} data-go="#/product/${p.id}/all"><span class="mn-gm"><img src="${tn(p)}" alt="${esc(p.name)}" loading="lazy"></span><small>${esc(p.name)}</small></button>`).join("")}</div></section>
      <footer class="mn-end lv"><button type="button" data-go="#/set/all">All ${PRODUCTS.length} styles ${ico("arrow")}</button></footer>
    </div>`, "lk"); };

  /* ---------- 2 · Scroll ---------- */
  const scrollL = () => { const G = gallery().slice(0, 14), cats = catSet(), cols = colSet(), m = leadOf("men"), w = leadOf("women"), half = Math.ceil(cats.length / 2);
    const marq = (L, dir) => `<div class="sc-mq" data-mq="${dir}">${[...L, ...L].map((k) => `<span>${esc(k.c)}<sup>${k.n}</sup></span>`).join("")}</div>`;
    return page(`<div class="lk-in sc">
      <section class="sc-open" data-scopen><div class="sc-pin">
        <img class="sc-a" src="${m.src}" alt="${esc(m.name)}"><img class="sc-b" src="${w.src}" alt="${esc(w.name)}">
        <div class="sc-t"><span class="lk-k">Istanbul Tekstil · ${PRODUCTS.length} styles</span><h1>${HTITLE}</h1>${heroOwn()}</div>
        <span class="sc-cue" aria-hidden="true">Scroll</span></div></section>
      <section class="sc-gal" data-scgal><div class="sc-pin">
        <div class="sc-gh"><span class="lk-k">Selected styles</span><b data-scn>01 / ${nn(G.length - 1)}</b></div>
        <div class="sc-track">${G.map((p) => `<button type="button" class="sc-it" data-go="#/product/${p.id}/all" style="--c:${p.color}"><span class="sc-im"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></span><small>${esc(p.name)}</small></button>`).join("")}</div>
        <div class="sc-bar"><i></i></div></div></section>
      <section class="sc-cats"><div class="sc-mqs" aria-hidden="true">${marq(cats.slice(0, half), 1)}${marq(cats.slice(half), -1)}</div>
        <div class="sc-cg">${cats.map((k, i) => `<button type="button" ${lv(i % 6)} data-go="${k.h}"><span><img src="${tn(k.p)}" alt="" loading="lazy"></span><b>${esc(k.c)}</b><small>${k.n}</small></button>`).join("")}</div></section>
      <section class="sc-cols"><span class="lk-k sc-ch">Collections — ${cols.length}</span>${cols.map((c, i) => `<button type="button" class="sc-cc" style="--k:${i}" data-go="${c.h}">
        <img src="${c.d.src}" alt="" loading="lazy"><span class="sc-cct"><small>${nn(i)}</small><b>${esc(c.label)}</b><em>${c.n} styles ${ico("arrow")}</em></span></button>`).join("")}</section>
      <footer class="sc-end lv"><button type="button" data-go="#/set/all">All ${PRODUCTS.length} styles ${ico("arrow")}</button></footer>
    </div>`, "lk"); };

  /* ---------- 3 · Journal ---------- */
  const journal = () => { const F = featured().slice(0, 7), cats = catSet(), cols = colSet(), m = leadOf("men"), w = leadOf("women");
    const fig = (p, n) => `<figcaption><span>Fig. ${n}</span> ${esc(p.name)}</figcaption>`;
    return page(`<div class="lk-in jr">
      <header class="jr-mast lv"><span>Istanbul Tekstil</span><span>The range</span><span>${PRODUCTS.length} styles</span></header>
      <section class="jr-open"><div class="jr-intro lv"><span class="lk-k">No. 01 — Introduction</span><h1>${HTITLE}</h1>${heroOwn()}</div>
        <figure class="jr-f jr-f1 lv" style="--c:${m.color}"><button type="button" data-go="#/set/men"><img src="${m.src}" alt="${esc(m.name)}"></button>${fig(m, 1)}</figure>
        <figure class="jr-f jr-f2 lv" style="--i:2;--c:${w.color}"><button type="button" data-go="#/set/women"><img src="${w.src}" alt="${esc(w.name)}"></button>${fig(w, 2)}</figure>
        <div class="jr-pair lv" style="--i:3"><button type="button" data-go="#/set/men">Menswear <sup>${setOf("men").list.length}</sup></button><button type="button" data-go="#/set/women">Womenswear <sup>${setOf("women").list.length}</sup></button></div></section>
      <section class="jr-toc"><div class="jr-sh lv"><span class="lk-k">No. 02</span><h2>Contents</h2><p>Every category in the range, with the number of styles in each.</p></div>
        <ol>${cats.map((k, i) => `<li ${lv(i % 8)}><button type="button" data-go="${k.h}"><span>${nn(i)}</span><b>${esc(k.c)}</b><i></i><small>${k.n}</small></button></li>`).join("")}</ol></section>
      <section class="jr-spread"><div class="jr-sh lv"><span class="lk-k">No. 03</span><h2>Selected</h2></div>
        ${F.map((p, i) => `<figure class="jr-s jr-s${i} lv" style="--i:${i % 3};--c:${p.color}"><button type="button" data-go="#/product/${p.id}/all"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></button>${fig(p, i + 3)}</figure>`).join("")}</section>
      <section class="jr-cols"><div class="jr-sh lv"><span class="lk-k">No. 04</span><h2>Collections</h2></div>
        ${cols.map((c, i) => `<button type="button" class="jr-c lv" style="--i:${i % 2}" data-go="${c.h}"><span class="jr-cm"><img src="${c.d.src}" alt="" loading="lazy"></span><span class="jr-ct"><small>${nn(i)}</small><b>${esc(c.label)}</b>${c.note ? `<em>${esc(c.note)}</em>` : ""}<small>${c.n} styles</small></span></button>`).join("")}</section>
      <footer class="jr-end lv"><button type="button" data-go="#/set/all">Read on — all ${PRODUCTS.length} styles ${ico("arrow")}</button></footer>
    </div>`, "lk"); };

  /* ---------- 4 · Mixed: stories + editorial ---------- */
  const mixed = () => { const used = new Set(), cats = catSet(), cols = colSet();
    const mv = fresh(used, vidsOf(setOf("men").list), 4), wv = fresh(used, vidsOf(setOf("women").list), 4);
    const both = mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5);
    const chap = (g, V, i) => { const p = leadOf(g), t = g === "men" ? "Menswear" : "Womenswear", n = setOf(g).list.length;
      return `<section class="mx-ch mx-ch-${i ? "r" : "l"} kf" style="--c:${p.color}"><div class="mx-sto">${story(`#/set/${g}`, t, `${n} styles`, V, "sto-big", 0)}</div>
        <div class="mx-t"><span class="ed-ey">${nn(i)} — ${n} styles</span><h2>${edLines(t)}</h2><p>${esc(p.name)}</p><button class="ed-go" type="button" data-go="#/set/${g}">View ${t.toLowerCase()} ${ico("arrow")}</button></div></section>`; };
    return page(`<div class="lk-in mx">
      <section class="mx-hero">${story("#/set/all", "The range", `${PRODUCTS.length} styles`, both, "mx-hs", 0)}
        <div class="mx-ht kf in"><span class="ed-ey">Istanbul Tekstil · ${PRODUCTS.length} styles</span><h1>${edLines(HTITLE)}</h1>${heroOwn()}</div></section>
      ${chap("men", mv, 0)}${chap("women", wv, 1)}
      <section class="mx-sec"><div class="mx-sh kf"><span class="ed-ey">03 — Categories</span><h2>${edLines(`${cats.length} categories,<br>${PRODUCTS.length} styles`)}</h2></div>
        <div class="mx-cats">${cats.map((k, i) => `<button type="button" class="rv" style="--i:${i % 6};--c:${k.p.color}" data-go="${k.h}"><span><img src="${tn(k.p)}" alt="" loading="lazy"></span><small>${nn(i)}</small><b>${esc(k.c)}</b><em>${k.n}</em></button>`).join("")}</div></section>
      <section class="mx-sec"><div class="mx-sh kf"><span class="ed-ey">04 — Collections</span><h2>${edLines("Collections")}</h2></div>
        <div class="mx-cols">${cols.map((c, i) => story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(c.L), 3), "sto-col", i)).join("")}</div></section>
      <section class="ed-end kf"><span class="ed-ey">The full range</span><button type="button" class="ed-all" data-go="#/set/all">${edLines(`All ${PRODUCTS.length}<br>styles`)}</button></section>
    </div>`, "lk st"); };

  /* ---------- 5 · Index ---------- */
  const indexL = () => { const cats = catSet(), cols = colSet(), CAP = 23;
    const sheet = (L, h) => `${L.slice(0, CAP).map((p) => `<button type="button" data-go="#/product/${p.id}/all" title="${esc(p.name)}"><img src="${tn(p)}" alt="${esc(p.name)}" loading="lazy"></button>`).join("")}${L.length > CAP ? `<button type="button" class="ix-more" data-go="${h}">+${L.length - CAP}</button>` : ""}`;
    return page(`<div class="lk-in ix">
      <header class="ix-top lv"><span class="lk-k">Istanbul Tekstil — Index</span><h1>${HTITLE}</h1>
        <div class="ix-gs">${["men", "women", "all"].map((g) => `<button type="button" data-go="#/set/${g}"><b>${g === "men" ? "Menswear" : g === "women" ? "Womenswear" : "All styles"}</b><small>${setOf(g).list.length}</small></button>`).join("")}</div></header>
      <section class="ix-cat" data-ixcat><div class="ix-l"><span class="lk-k lv">Categories — ${cats.length}</span>
        <ol>${cats.map((k, i) => `<li ${lv(i % 8)}><button type="button" class="ix-r${i ? "" : " on"}" data-go="${k.h}" data-ix="${i}"><small>${nn(i)}</small><b>${esc(k.c)}</b><em>${k.n}</em></button>
          <div class="ix-strip">${k.L.slice(0, 6).map((p) => `<img src="${tn(p)}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol></div>
        <div class="ix-pv" aria-hidden="true"><div class="ix-pvg"></div><span class="ix-pvc"></span></div></section>
      <section class="ix-cols"><span class="lk-k lv">Collections — contact sheets</span>
        ${cols.map((c, i) => `<div class="ix-cs lv" style="--i:${i % 3}"><div class="ix-csh"><small>${nn(i)}</small><b>${esc(c.label)}</b><em>${c.n} styles</em><button type="button" data-go="${c.h}">Open ${ico("arrow")}</button></div><div class="ix-sh">${sheet(c.L, c.h)}</div></div>`).join("")}</section>
    </div>`, "lk"); };

  /* ---------- wiring ---------- */
  let lkAC = null;
  function looksWire(pg, kind) {
    if (lkAC) lkAC.abort(); lkAC = new AbortController(); const sig = lkAC.signal, RM = SRM, obs = [];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -6% 0px" });
    $$(".lv, .kf:not(.in)", pg).forEach((el) => io.observe(el)); obs.push(io);
    const onScroll = (f) => { let raf = 0; const run = () => { raf = 0; f(); }; pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig }); addEventListener("resize", run, { signal: sig }); run(); };
    const prog = (el) => { const vh = pg.clientHeight, r = el.getBoundingClientRect(), pt = pg.getBoundingClientRect().top; return Math.min(1, Math.max(0, (pt - r.top) / Math.max(1, el.offsetHeight - vh))); };

    if (kind === "minimal") { /* a small picture of the category follows the name you point at */
      const z = $("[data-pvz]", pg), pv = $(".mn-pv", pg), im = pv && $("img", pv);
      if (z && pv && matchMedia("(hover: hover)").matches) {
        z.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-pv]"); if (!b) return; im.src = b.dataset.pv; const r = b.getBoundingClientRect(), s = pv.parentElement.getBoundingClientRect(); pv.style.transform = `translate(${(r.left - s.left + r.width / 2).toFixed(0)}px, ${(r.top - s.top).toFixed(0)}px)`; pv.classList.add("on"); }, { signal: sig });
        z.addEventListener("pointerleave", () => pv.classList.remove("on"), { signal: sig }); } }

    if (kind === "scroll") {
      const op = $("[data-scopen]", pg), gal = $("[data-scgal]", pg), tr = gal && $(".sc-track", gal), cnt = gal && $("[data-scn]", gal), items = tr ? $$(".sc-it", tr) : [], mqs = $$("[data-mq]", pg);
      const fit = () => { if (gal && tr) gal.style.height = `${pg.clientHeight + Math.max(0, tr.scrollWidth - pg.clientWidth)}px`; };
      fit(); addEventListener("resize", fit, { signal: sig }); $$("img", tr || pg).forEach((i) => i.addEventListener("load", fit, { once: true, signal: sig }));
      onScroll(() => { if (RM) return;
        if (op) op.style.setProperty("--p", prog(op).toFixed(4));
        if (gal && tr) { const q = prog(gal), x = Math.max(0, tr.scrollWidth - pg.clientWidth) * q; tr.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`; gal.style.setProperty("--p", q.toFixed(4));
          if (cnt && items.length) cnt.textContent = `${nn(Math.min(items.length - 1, Math.round(q * (items.length - 1))))} / ${nn(items.length - 1)}`; }
        const y = pg.scrollTop; mqs.forEach((m) => { const half = m.scrollWidth / 2, o = (y * .25) % Math.max(1, half); m.style.transform = `translate3d(${(m.dataset.mq > 0 ? -o : o - half).toFixed(1)}px,0,0)`; }); });
      if (RM && tr) { gal.style.height = "auto"; gal.classList.add("sc-static"); } }

    if (kind === "index") { /* the preview shows the garments of the category you point at, or the one passing the middle of the screen */
      const sec = $("[data-ixcat]", pg), rows = sec ? $$(".ix-r", sec) : [], g = sec && $(".ix-pvg", sec), cap = sec && $(".ix-pvc", sec); let cur = -1;
      const show = (i) => { if (i === cur || !rows[i]) return; rows.forEach((r, j) => r.classList.toggle("on", j === i)); cur = i;
        const st = rows[i].parentElement.querySelector(".ix-strip"); g.innerHTML = st ? st.innerHTML : ""; g.classList.remove("in"); void g.offsetWidth; g.classList.add("in");
        cap.textContent = `${$("b", rows[i]).textContent} · ${$("em", rows[i]).textContent} styles`; };
      if (g) { show(0); let hov = false;
        sec.addEventListener("pointerover", (e) => { const r = e.target.closest(".ix-r"); if (r) { hov = true; show(+r.dataset.ix); } }, { signal: sig });
        sec.addEventListener("pointerleave", () => { hov = false; }, { signal: sig });
        onScroll(() => { if (hov) return; const mid = pg.getBoundingClientRect().top + pg.clientHeight * .45; let best = cur, bd = 1e9; rows.forEach((r, j) => { const b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - mid); if (d < bd) { bd = d; best = j; } }); if (best >= 0) show(best); }); } }

    if (kind === "mixed") storiesWire(pg); /* the films: only stories on screen play, one film after another */
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); obs.forEach((o) => o.disconnect()); lkAC.abort(); } }).observe($("#main"), { childList: true }); }

  const LOOK_FN = { minimal, scroll: scrollL, journal, mixed, index: indexL };
  const edStDuo = P.collection;
  P.collection = (r) => { const k = curHome(); if (!LK_KEYS.includes(k)) return edStDuo(r);
    const pg = LOOK_FN[k](); pg.classList.add("lk-" + k); requestAnimationFrame(() => looksWire(pg, k)); requestAnimationFrame(hswSync); return pg; };
