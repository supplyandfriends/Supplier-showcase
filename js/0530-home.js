  /* =================== Product home: ten layouts built from the pieces that worked ===================
     Pieces: the Editorial opening film, the Cover opening, the Journal pages (intro, contents, selected),
     the Plates catalogue, collections as garment films (square corners), and collections as
     full-screen cards that stack as you scroll. One typeface throughout. Every category and every
     collection is shown at once. */
  LAYOUTS.prodHome = [
    ["edition", "Edition", "The opening film, then the journal: garments, contents, collection films"],
    ["journal", "Journal", "The journal as it was: small type, numbered pages, captions"],
    ["jplates", "Plates", "A catalogue of numbered plates"],
    ["cover", "Cover", "A magazine cover on garment films, then the journal"],
    ["stack", "Stack", "The opening film, contents, then collections as full-screen films that stack"],
    ["platecover", "Cover + Plates", "The magazine cover, the plates, then full-screen collections"],
    ["reel", "Reel", "The magazine cover, collection films edge to edge, then the plates"],
    ["catalogue", "Catalogue", "The opening film, then the catalogue table and plates"],
    ["chapters", "Chapters", "The opening film, the journal garments, full-screen collections, contents"],
    ["films", "Films", "Opens straight on the collections as full-screen films"]];

  /* shared pieces */
  const GN = (p) => p.group === "Mens" ? "Menswear" : "Womenswear";
  const J = {
    k: (n, t) => `<span class="j-k">${n ? `No. ${nn(n - 1)} — ` : ""}${t}</span>`,
    g: (p, opt = {}) => `<button type="button" class="j-g ${opt.cls || ""}" style="--c:${p.color}${opt.ar ? `;--ar:${opt.ar}` : ""}" data-go="${opt.h || `#/product/${p.id}/all`}" aria-label="${esc(opt.label || p.name)}"><img src="${p.src}" alt="" loading="lazy"></button>`,
    d: (c, cls = "") => `<button type="button" class="j-d ${cls}" data-go="${c.h}" aria-label="${esc(c.label)}"><img src="${c.d.src}" alt="" loading="lazy"></button>`,
    go: (h, t) => `<button type="button" class="j-go" data-go="${h}">${t} ${ico("arrow")}</button>`,
  };
  const groups = () => ["men", "women"].map((g) => { const L = setOf(g).list; return { g, t: g === "men" ? "Menswear" : "Womenswear", L, n: L.length, p: leadOf(g), h: `#/set/${g}` }; });
  const W = (html, cls = "") => `<div class="n2-w ${cls}">${html}</div>`;

  /* ---------- openings ---------- */
  const heroEd = (i = 0) => { const F = ALLV.filter((v) => (PICK.feat || []).includes(v.p.id)), hv = F[i % Math.max(1, F.length)] || ALLV[i] || ALLV[0];
    return `<section class="ed-hero"><div class="ed-hero-m" data-plx=".35">${hv ? `<video muted loop playsinline autoplay preload="auto" poster="${hv.s.poster}" src="${hv.s.src}"></video>` : ""}</div>
      <div class="ed-hero-t kf in"><span class="ed-ey">Istanbul Tekstil · ${PRODUCTS.length} styles</span><h1>${edLines(HTITLE)}</h1>${heroOwn()}</div>
      <span class="ed-cue" aria-hidden="true"></span></section>`; };
  const heroCover = (used) => { const G = groups(), cats = catSet(), cols = colSet();
    const mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3), both = mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5);
    return `<section class="cv-cover">${story("#/set/all", "The range", `${PRODUCTS.length} styles`, both, "cv-s", 0)}
      <div class="cv-t"><h1 class="cv-mh">Istanbul Tekstil</h1>
        <ul class="cv-lines">${G.map((x) => `<li><b>${x.t}</b><small>${x.n} styles</small></li>`).join("")}<li><b>${cats.length} categories</b><small>${PRODUCTS.length} styles</small></li><li><b>${cols.length} collections</b><small>${cols.map((c) => esc(c.label)).join(" · ")}</small></li></ul>
        <div class="cv-hl"><p>${HTITLE}</p>${heroOwn()}</div></div></section>`; };

  /* ---------- journal pages ---------- */
  const jfig = (p, n) => `<figcaption><span>Fig. ${n}</span> ${esc(p.name)}</figcaption>`;
  const jMast = (t = "The range") => W(`<header class="jr-mast lv"><span>Istanbul Tekstil</span><span>${t}</span><span>${PRODUCTS.length} styles</span></header>`, "jr n2-jr");
  const jOpen = (n, intro = true) => { const m = leadOf("men"), w = leadOf("women");
    return W(`<section class="jr-open${intro ? "" : " jr-open-x"}">${intro ? `<div class="jr-intro lv"><span class="lk-k">No. ${nn(n - 1)} — Introduction</span><h1>${HTITLE}</h1>${heroOwn()}</div>` : `<div class="jr-intro lv"><span class="lk-k">No. ${nn(n - 1)} — The range</span><p class="jr-lede">Menswear and womenswear, ${PRODUCTS.length} styles in all.</p></div>`}
      <figure class="jr-f jr-f1 lv" style="--c:${m.color}"><button type="button" data-go="#/set/men"><img src="${m.src}" alt="${esc(m.name)}" loading="lazy"></button>${jfig(m, 1)}</figure>
      <figure class="jr-f jr-f2 lv" style="--i:2;--c:${w.color}"><button type="button" data-go="#/set/women"><img src="${w.src}" alt="${esc(w.name)}" loading="lazy"></button>${jfig(w, 2)}</figure>
      <div class="jr-pair lv" style="--i:3"><button type="button" data-go="#/set/men">Menswear <sup>${setOf("men").list.length}</sup></button><button type="button" data-go="#/set/women">Womenswear <sup>${setOf("women").list.length}</sup></button></div></section>`, "jr n2-jr"); };
  const jToc = (n) => { const cats = catSet();
    return W(`<section class="jr-toc"><div class="jr-sh lv"><span class="lk-k">No. ${nn(n - 1)}</span><h2>Contents</h2><p>Every category in the range, with the number of styles in each.</p></div>
      <ol>${cats.map((k, i) => `<li ${lv(i % 8)}><button type="button" data-go="${k.h}"><span>${nn(i)}</span><b>${esc(k.c)}</b><i></i><small>${k.n}</small></button></li>`).join("")}</ol></section>`, "jr n2-jr n2-sec"); };
  const jSel = (n) => { const F = featured().slice(0, 7);
    return W(`<section class="jr-spread"><div class="jr-sh lv"><span class="lk-k">No. ${nn(n - 1)}</span><h2>Selected</h2></div>
      ${F.map((p, i) => `<figure class="jr-s jr-s${i} lv" style="--i:${i % 3};--c:${p.color}"><button type="button" data-go="#/product/${p.id}/all"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></button>${jfig(p, i + 3)}</figure>`).join("")}</section>`, "jr n2-jr n2-sec"); };

  /* ---------- plates ---------- */
  const plOpen = (n) => W(`<section class="jpl-open lv">${J.k(n, "A catalogue in plates")}<h1>${HTITLE}</h1>${heroOwn()}</section>`, "jv n2-jv");
  const plGrid = (n, head = true) => { const P0 = gallery().slice(0, 12);
    return W(`${head ? `<div class="j-sh lv">${J.k(n, "Plates")}<h2>${P0.length} garments</h2></div>` : ""}<section class="jpl-grid">${P0.map((p, i) => `<figure class="jpl-p lv" style="--i:${i % 4}"><span class="jpl-no">Pl. ${nn(i)}</span>${J.g(p, { ar: "3/4" })}<figcaption><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${GN(p)}</small></figcaption></figure>`).join("")}</section>`, `jv n2-jv${head ? " n2-sec" : ""}`); };
  const plTable = (n) => { const cats = catSet();
    return W(`<section class="jpl-sec"><div class="j-sh lv">${J.k(n, "Sections of the catalogue")}<h2>${cats.length} categories</h2></div>
      <table class="jpl-tb"><tbody>${cats.map((k, i) => `<tr class="lv" style="--i:${i % 6}" data-go="${k.h}"><td class="jpl-tn">${nn(i)}</td><td class="jpl-tc"><button type="button" data-go="${k.h}">${esc(k.c)}</button></td><td class="jpl-tth">${k.L.slice(0, 5).map((p) => `<img src="${tn(p)}" alt="" loading="lazy">`).join("")}</td><td class="jpl-tg">${["Mens", "Womens"].map((g) => k.L.filter((p) => p.group === g).length).map((c, j) => c ? `<span>${j ? "Women" : "Men"} ${c}</span>` : "").join("")}</td><td class="jpl-tt">${k.n}</td></tr>`).join("")}</tbody></table></section>`, "jv n2-jv n2-sec"); };
  const plDep = () => W(`<section class="jpl-dep">${groups().map((x, i) => `<button type="button" class="lv" style="--i:${i};--c:${x.p.color}" data-go="${x.h}"><span class="jpl-dm"><img src="${x.p.src}" alt="" loading="lazy"></span><span><span class="j-k">${x.n} styles</span><b>${x.t}</b></span></button>`).join("")}</section>`, "jv n2-jv n2-sec");
  const plCols = (n) => { const cols = colSet();
    return W(`<section class="jpl-cols"><div class="j-sh lv">${J.k(n, "Collections")}<h2>${cols.length} collections</h2></div>
      <div class="jpl-cg">${cols.map((c, i) => `<figure class="lv" style="--i:${i}"><span class="jpl-no">Pl. ${String.fromCharCode(65 + i)}</span>${J.d(c)}<figcaption><b>${esc(c.label)}</b>${c.note ? `<small>${esc(c.note)}</small>` : ""}${J.go(c.h, `${c.n} styles`)}</figcaption></figure>`).join("")}</div></section>`, "jv n2-jv n2-sec"); };

  /* ---------- collections ---------- */
  /* as garment films: each collection plays its own films, one after another, with a bar for each */
  const colFilms = (used, n, full = false) => { const cols = colSet();
    const cards = cols.map((c, i) => `<article class="n2-cf rv" style="--i:${i}">${story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(c.L), 4), "sto-col n2-sto", i)}${full ? "" : `<p class="n2-cn">${c.note ? esc(c.note) : ""}</p>`}</article>`).join("");
    return full ? `<section class="n2-cfs n2-full n2-sec">${W(`<div class="n2-sh lv">${J.k(n, "Collections")}<h2>${cols.length} collections</h2></div>`)}<div class="n2-cfg">${cards}</div></section>`
      : W(`<section class="n2-cfs"><div class="n2-sh lv">${J.k(n, "Collections")}<h2>${cols.length} collections</h2></div><div class="n2-cfg">${cards}</div></section>`, "n2-sec"); };
  /* as full-screen cards: each one fills the screen and the next slides up over it */
  const colStack = (used, mode, n, open = false) => { const cols = colSet();
    const text = (c, i) => `<div class="n2-skt"><span class="j-k">${open && !i ? `Istanbul Tekstil · ${PRODUCTS.length} styles — ` : ""}Collection ${nn(i)} / ${nn(cols.length - 1)}</span><h2>${esc(c.label)}</h2>${c.note ? `<p>${esc(c.note)}</p>` : ""}<span class="n2-skg">${c.n} styles ${ico("arrow")}</span></div>`;
    return `<section class="n2-stk${open ? " n2-stk-open" : " n2-sec"}">${open ? "" : W(`<div class="n2-sh lv">${J.k(n, "Collections")}<h2>${cols.length} collections</h2></div>`)}
      ${cols.map((c, i) => mode === "film"
        ? `<div class="n2-sk" style="--k:${i}">${story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(c.L), 4), "n2-skf", 0)}${text(c, i)}</div>`
        : `<div class="n2-sk" style="--k:${i}"><button type="button" class="n2-ski" data-go="${c.h}" aria-label="${esc(c.label)}, ${c.n} styles"><img src="${c.d.src}" alt="" loading="lazy"></button>${text(c, i)}</div>`).join("")}</section>`; };
  const end = () => W(`<footer class="jr-end lv"><button type="button" data-go="#/set/all">All ${PRODUCTS.length} styles ${ico("arrow")}</button></footer>`, "jr n2-jr");

  /* ---------- the ten ---------- */
  const N2 = {
    edition: (u) => [heroEd(0), jMast(), jOpen(1, false), jToc(2), colFilms(u, 3), jSel(4), end()],
    jplates: () => [jMast("Plates"), plOpen(1), plGrid(0, false), plTable(2), plDep(), plCols(3), end()],
    cover: (u) => [heroCover(u), jMast("In this issue"), jToc(1), jSel(2), colFilms(u, 3), end()],
    stack: (u) => [heroEd(1), jMast(), jToc(1), colStack(u, "film", 2), end()],
    platecover: (u) => [heroCover(u), jMast("Plates"), plGrid(1), plTable(2), colStack(u, "image", 3), end()],
    reel: (u) => [heroCover(u), colFilms(u, 1, true), plGrid(2), jToc(3), end()],
    catalogue: (u) => [heroEd(2), jMast("Catalogue"), plTable(1), plGrid(2), plCols(3), end()],
    chapters: (u) => [heroEd(3), jMast(), jOpen(1, false), jSel(2), colStack(u, "image", 3), jToc(4), end()],
    films: (u) => [colStack(u, "film", 1, true), jMast(), jToc(1), plGrid(2), end()],
  };

  const n2Prev = P.collection;
  P.collection = (r) => { const k = curHome(); if (!N2[k]) return n2Prev(r);
    const pg = page(`<div class="lk-in n2 n2-${k}">${N2[k](new Set()).join("")}</div>`, "lk n2p st");
    requestAnimationFrame(() => { looksWire(pg); storiesWire(pg); editorialWire(pg);
      /* a full-screen collection's words rise in once it has filled most of the screen */
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, threshold: .4 });
      $$(".n2-sk", pg).forEach((el) => io.observe(el));
      new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); io.disconnect(); } }).observe($("#main"), { childList: true }); });
    requestAnimationFrame(hswSync); return pg; };
