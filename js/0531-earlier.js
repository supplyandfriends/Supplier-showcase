  /* =================== Product home: the earlier layouts the ten were built from ===================
     Stories, Editorial, Scroll and the Journal Cover, as they were. They sit in a second row under
     "Earlier" in the switch. Stories and Editorial are still drawn by 0527 and 0528. */
  LAYOUTS.prodHome.push(
    ["stories", "Stories", "Garment films as stories, then categories and collections", "earlier"],
    ["editorial", "Editorial", "Full-bleed pictures, one idea per screen", "earlier"],
    ["scroll", "Scroll", "The page moves with your scroll: a sideways gallery and stacked collections", "earlier"],
    ["jcover", "Journal Cover", "A magazine cover on garment films, then the journal", "earlier"]);

  /* ---------- Scroll ---------- */
  const scrollL = () => { const G = gallery().slice(0, 14), cats = catSet(), cols = colSet(), m = leadOf("men"), w = leadOf("women"), half = Math.ceil(cats.length / 2);
    const marq = (L, dir) => `<div class="sc-mq" data-mq="${dir}">${[...L, ...L].map((k) => `<span>${esc(k.c)}<sup>${k.n}</sup></span>`).join("")}</div>`;
    return `<div class="lk-in sc">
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
    </div>`; };
  let scAC = null;
  function scrollWire(pg) {
    if (scAC) scAC.abort(); scAC = new AbortController(); const sig = scAC.signal, RM = SRM;
    const prog = (el) => { const vh = pg.clientHeight, r = el.getBoundingClientRect(), pt = pg.getBoundingClientRect().top; return Math.min(1, Math.max(0, (pt - r.top) / Math.max(1, el.offsetHeight - vh))); };
    const op = $("[data-scopen]", pg), gal = $("[data-scgal]", pg), tr = gal && $(".sc-track", gal), cnt = gal && $("[data-scn]", gal), items = tr ? $$(".sc-it", tr) : [], mqs = $$("[data-mq]", pg);
    const fit = () => { if (gal && tr && !RM) gal.style.height = `${pg.clientHeight + Math.max(0, tr.scrollWidth - pg.clientWidth)}px`; };
    fit(); addEventListener("resize", fit, { signal: sig }); $$("img", tr || pg).forEach((i) => i.addEventListener("load", fit, { once: true, signal: sig }));
    let raf = 0;
    const run = () => { raf = 0; if (RM) return;
      if (op) op.style.setProperty("--p", prog(op).toFixed(4));
      if (gal && tr) { const q = prog(gal), x = Math.max(0, tr.scrollWidth - pg.clientWidth) * q; tr.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`; gal.style.setProperty("--p", q.toFixed(4));
        if (cnt && items.length) cnt.textContent = `${nn(Math.min(items.length - 1, Math.round(q * (items.length - 1))))} / ${nn(items.length - 1)}`; }
      const y = pg.scrollTop; mqs.forEach((m) => { const half = m.scrollWidth / 2, o = (y * .25) % Math.max(1, half); m.style.transform = `translate3d(${(m.dataset.mq > 0 ? -o : o - half).toFixed(1)}px,0,0)`; }); };
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig }); addEventListener("resize", run, { signal: sig }); run();
    if (RM && gal) { gal.style.height = "auto"; gal.classList.add("sc-static"); }
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); scAC.abort(); } }).observe($("#main"), { childList: true }); }

  /* ---------- Journal Cover ---------- */
  const jcover = () => { const used = new Set(), G = groups(), cats = catSet(), cols = colSet();
    const catsIn = (L) => CATS.map((c) => [c, L.filter((p) => p.cat === c).length]).filter((x) => x[1]);
    const cover = heroCover(used), mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3);
    return `<div class="lk-in jv jv-jcover">${cover}
      <div class="cv-in"><header class="j-mast lv"><span>Istanbul Tekstil</span><span>In this issue</span><span>${PRODUCTS.length} styles</span></header>
      <section class="cv-toc"><div class="j-sh lv">${J.k(1, "In this issue")}<h2>Categories</h2></div>
        <div class="cv-tg">${cats.map((k, i) => `<button type="button" ${lv(i % 5)} data-go="${k.h}" style="--c:${k.p.color}"><span><img src="${tn(k.p)}" alt="" loading="lazy"></span><small>${nn(i)}</small><b>${esc(k.c)}</b><em>${k.n}</em></button>`).join("")}</div></section>
      ${G.map((x, i) => `<section class="cv-ft cv-ft-${i ? "r" : "l"} kf"><div class="cv-sto">${story(x.h, x.t, `${x.n} styles`, i ? wv : mv, "sto-big", 0)}</div>
        <div class="cv-fx">${J.k(i + 2, "Feature")}<h2>${edLines(x.t)}</h2><p>${x.n} styles across ${catsIn(x.L).length} categories.</p><ul>${catsIn(x.L).slice(0, 8).map(([c, n]) => `<li>${esc(c)} <small>${n}</small></li>`).join("")}</ul>${J.go(x.h, `View ${x.t.toLowerCase()}`)}</div></section>`).join("")}
      <section class="cv-cols"><div class="j-sh lv">${J.k(4, "Collections")}<h2>${cols.length} collections</h2></div>
        <div class="cv-cg">${cols.map((c, i) => `<article class="lv" style="--i:${i}">${story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(c.L), 3), "sto-col", i)}<h3>${esc(c.label)}</h3>${c.note ? `<p>${esc(c.note)}</p>` : ""}</article>`).join("")}</div></section>
      <footer class="j-end lv">${J.go("#/set/all", `All ${PRODUCTS.length} styles`)}</footer></div></div>`; };

  const ERL = { scroll: scrollL, jcover };
  const erPrev = P.collection;
  P.collection = (r) => { const k = curHome(); if (!ERL[k]) return erPrev(r);
    const pg = page(ERL[k](), `lk${k === "jcover" ? " st" : ""}`);
    requestAnimationFrame(() => { looksWire(pg); if (k === "scroll") scrollWire(pg); else { storiesWire(pg); editorialWire(pg); } });
    requestAnimationFrame(hswSync); return pg; };
