  /* =================== Product home: the Journal, and helpers the home layouts share ===================
     Small type, numbered pages, captions. Motion stays quiet: things fade or slide in, never turn or spin. */
  const LK_KEYS = ["journal"];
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

  /* ---------- wiring ---------- */
  let lkAC = null;
  function looksWire(pg) {
    if (lkAC) lkAC.abort(); lkAC = new AbortController(); const sig = lkAC.signal, RM = SRM, obs = [];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -6% 0px" });
    $$(".lv, .kf:not(.in)", pg).forEach((el) => io.observe(el)); obs.push(io);

    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); obs.forEach((o) => o.disconnect()); lkAC.abort(); } }).observe($("#main"), { childList: true }); }

  const LOOK_FN = { journal };
  const edStDuo = P.collection;
  P.collection = (r) => { const k = curHome(); if (!LK_KEYS.includes(k)) return edStDuo(r);
    const pg = LOOK_FN[k](); pg.classList.add("lk-" + k); requestAnimationFrame(() => looksWire(pg, k)); requestAnimationFrame(hswSync); return pg; };
