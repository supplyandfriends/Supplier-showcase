  /* =================== Product home: ten Journal variants ===================
     All built on the Journal: small type, numbered pages, captions. Each one mixes words and pictures
     differently, and borrows from Minimal, Mixed or Index. Every category and every collection is shown at once. */
  const JV = [
    ["jfolio", "Folio", "Journal × Minimal: a quiet folio, one idea per page"],
    ["jcontents", "Contents", "An illustrated contents page and features for each collection"],
    ["jspread", "Spreads", "Two-page spreads: the words stay put while the pictures move past"],
    ["jbroad", "Broadsheet", "Journal × Index: newspaper columns with pictures set in the text"],
    ["jcover", "Cover", "Journal × Mixed: a magazine cover on garment films"],
    ["jlook", "Lookbook", "Journal × Minimal: numbered looks, each with its notes"],
    ["jatlas", "Atlas", "Journal × Index: categories from A to Z, collections as contact sheets"],
    ["jfilm", "Film", "Journal × Mixed: films set as plates in the pages"],
    ["jplates", "Plates", "A catalogue of numbered plates"],
    ["jmargin", "Margins", "Journal × Minimal: a narrow column with notes and pictures in the margin"]];
  JV.forEach(([k, nm, d]) => LAYOUTS.prodHome.push([k, nm, d, "journal"]));

  /* shared pieces */
  const GN = (p) => p.group === "Mens" ? "Menswear" : "Womenswear";
  const catsIn = (L) => CATS.map((c) => [c, L.filter((p) => p.cat === c).length]).filter((x) => x[1]);
  const J = {
    mast: (ed) => `<header class="j-mast lv"><span>Istanbul Tekstil</span><span>${ed}</span><span>${PRODUCTS.length} styles</span></header>`,
    k: (n, t) => `<span class="j-k">${n ? `No. ${nn(n - 1)} — ` : ""}${t}</span>`,
    g: (p, opt = {}) => `<button type="button" class="j-g ${opt.cls || ""}" style="--c:${p.color}${opt.ar ? `;--ar:${opt.ar}` : ""}" data-go="${opt.h || `#/product/${p.id}/all`}" aria-label="${esc(opt.label || p.name)}"><img src="${opt.thumb ? tn(p) : p.src}" alt="" loading="lazy"></button>`,
    t: (p) => `<button type="button" class="j-t" style="--c:${p.color}" data-go="#/product/${p.id}/all" title="${esc(p.name)}"><img src="${tn(p)}" alt="${esc(p.name)}" loading="lazy"></button>`,
    cap: (n, p, more = "") => `<figcaption class="j-cap"><span>${n}</span>${esc(p.name)}${more}</figcaption>`,
    d: (c, cls = "") => `<button type="button" class="j-d ${cls}" data-go="${c.h}" aria-label="${esc(c.label)}"><img src="${c.d.src}" alt="" loading="lazy"></button>`,
    go: (h, t) => `<button type="button" class="j-go" data-go="${h}">${t} ${ico("arrow")}</button>`,
    end: (t = `All ${PRODUCTS.length} styles`) => `<footer class="j-end lv">${J.go("#/set/all", t)}</footer>`,
    sw: (p) => `<i class="j-sw" style="--c:${p.color}"></i>`,
  };
  const groups = () => ["men", "women"].map((g) => { const L = setOf(g).list; return { g, t: g === "men" ? "Menswear" : "Womenswear", L, n: L.length, p: leadOf(g), h: `#/set/${g}` }; });
  const others = (L, not, n) => L.filter((p) => p.id !== not.id).slice(0, n);

  /* ---------- 1 · Folio ---------- */
  const jfolio = () => { const G = groups(), cats = catSet(), cols = colSet(), F = featured().slice(0, 4);
    return `${J.mast("Folio")}
      <section class="fo-open lv">${J.k(1, "Introduction")}<h1>${HTITLE}</h1>${heroOwn()}</section>
      <section class="fo-pair">${G.map((x, i) => `<figure class="lv" style="--i:${i}">${J.g(x.p, { h: x.h, label: x.t })}<figcaption><b>${x.t}</b><em>${x.n} styles</em></figcaption></figure>`).join("")}</section>
      <section class="fo-toc"><div class="j-sh lv">${J.k(2, "Contents")}<h2>Every category, at a glance</h2></div>
        <ol>${cats.map((k, i) => `<li ${lv(i % 7)}><button type="button" data-go="${k.h}"><span class="fo-n">${nn(i)}</span><span class="fo-tm" style="--c:${k.p.color}"><img src="${tn(k.p)}" alt="" loading="lazy"></span><b>${esc(k.c)}</b><i></i><small>${k.n}</small></button></li>`).join("")}</ol></section>
      <section class="fo-sel"><div class="j-sh lv">${J.k(3, "Selected")}<h2>Four garments</h2></div>
        ${F.map((p, i) => `<article class="fo-it lv"><figure>${J.g(p)}</figure><div><span class="j-k">Fig. ${i + 1}</span><h3>${esc(p.name)}</h3><p>${esc(p.cat)} · ${GN(p)}</p>${J.go(`#/product/${p.id}/all`, "View")}</div></article>`).join("")}</section>
      <section class="fo-cols"><div class="j-sh lv">${J.k(4, "Collections")}<h2>${cols.length} collections</h2></div>
        <div class="fo-cg">${cols.map((c, i) => `<article class="lv" style="--i:${i}">${J.d(c)}<span class="j-k">${nn(i)}</span><h3>${esc(c.label)}</h3>${c.note ? `<p>${esc(c.note)}</p>` : ""}${J.go(c.h, `${c.n} styles`)}</article>`).join("")}</div></section>
      ${J.end()}`; };

  /* ---------- 2 · Contents ---------- */
  const jcontents = () => { const G = groups(), cats = catSet(), cols = colSet();
    return `${J.mast("Contents")}
      <section class="co-open"><div class="lv"><h1 class="co-h">Contents</h1></div><div class="co-intro lv" style="--i:1"><p>${HTITLE}</p>${heroOwn()}</div></section>
      <section class="co-dep">${G.map((x, i) => `<article class="co-d lv" style="--i:${i};--c:${x.p.color}"><div class="co-dt"><span class="j-k">Department ${nn(i)}</span><h2>${x.t}</h2><p>${x.n} styles in ${catsIn(x.L).length} categories: ${catsIn(x.L).map(([c, n]) => `${esc(c)} ${n}`).join(", ")}.</p>${J.go(x.h, `View ${x.t.toLowerCase()}`)}</div>
          <div class="co-dg">${[x.p, ...others(x.L, x.p, 2)].map((p, j) => J.g(p, { cls: j ? "" : "co-big" })).join("")}</div></article>`).join("")}</section>
      <section class="co-toc"><div class="j-sh lv">${J.k(1, "In this range")}<h2>${cats.length} categories</h2></div>
        <div class="co-tg">${cats.map((k, i) => `<button type="button" ${lv(i % 4)} data-go="${k.h}" style="--c:${k.p.color}"><span class="co-pn">${nn(i)}</span><span class="co-tm"><img src="${tn(k.p)}" alt="" loading="lazy"></span><span class="co-tt"><b>${esc(k.c)}</b><small>${k.n} styles</small></span><span class="co-ts">${others(k.L, k.p, 3).map((p) => `<img src="${tn(p)}" alt="" loading="lazy">`).join("")}</span></button>`).join("")}</div></section>
      <section class="co-feat"><div class="j-sh lv">${J.k(2, "Features")}<h2>The collections</h2></div>
        ${cols.map((c, i) => `<article class="co-f lv">${J.d(c, "co-fm")}<div class="co-ft"><span class="j-k">Feature ${nn(i)}</span><h3>${esc(c.label)}</h3>${c.note ? `<p class="co-lede">${esc(c.note)}</p>` : ""}<div class="co-fs">${c.L.slice(0, 4).map(J.t).join("")}</div>${J.go(c.h, `All ${c.n} styles`)}</div></article>`).join("")}</section>
      ${J.end()}`; };

  /* ---------- 3 · Spreads ---------- */
  const jspread = () => { const G = groups(), cats = catSet(), cols = colSet();
    const spread = (n, side, text, pics) => `<section class="jsp jsp-s${side}"><div class="jsp-t"><div class="jsp-tin">${text}</div></div><div class="jsp-p">${pics}</div><span class="jsp-fo">${nn(n)}</span></section>`;
    return `${J.mast("Spreads")}
      <section class="jsp-open lv">${J.k(1, "Introduction")}<h1>${HTITLE}</h1>${heroOwn()}</section>
      ${G.map((x, i) => spread(i + 1, i ? "r" : "l", `${J.k(i + 2, x.t)}<h2>${x.t}</h2><p>${x.n} styles.</p><ul class="jsp-l">${catsIn(x.L).map(([c, n]) => `<li><span>${esc(c)}</span><small>${n}</small></li>`).join("")}</ul>${J.go(x.h, `View ${x.t.toLowerCase()}`)}`,
        [x.p, ...others(x.L, x.p, 3)].map((p, j) => `<figure class="lv">${J.g(p, { ar: j % 3 ? "4/5" : "5/6" })}${J.cap(`Fig. ${i * 4 + j + 1}`, p, ` · ${esc(p.cat)}`)}</figure>`).join(""))).join("")}
      ${spread(3, "l", `${J.k(4, "Categories")}<h2>${cats.length} categories</h2><ol class="jsp-cl" data-spl>${cats.map((k, i) => `<li><button type="button" data-go="${k.h}" data-i="${i}" class="${i ? "" : "on"}"><span>${nn(i)}</span>${esc(k.c)}<small>${k.n}</small></button></li>`).join("")}</ol>`,
        cats.map((k, i) => `<figure class="jsp-cf" data-spx="${i}">${J.g(k.p, { h: k.h, label: k.c, ar: "5/4" })}<figcaption class="j-cap"><span>${nn(i)}</span>${esc(k.c)} — ${k.n} styles</figcaption></figure>`).join(""))}
      ${spread(4, "r", `${J.k(5, "Collections")}<h2>${cols.length} collections</h2>${cols.map((c) => `<p class="jsp-cn"><b>${esc(c.label)}</b>${c.note ? ` ${esc(c.note)}` : ""} <small>${c.n} styles</small></p>`).join("")}`,
        cols.map((c, i) => `<figure class="lv">${J.d(c)}<figcaption class="j-cap"><span>${nn(i)}</span>${esc(c.label)} ${J.go(c.h, `${c.n} styles`)}</figcaption></figure>`).join(""))}
      ${J.end()}`; };

  /* ---------- 4 · Broadsheet ---------- */
  const jbroad = () => { const G = groups(), cats = catSet(), cols = colSet(), lead = featured()[0];
    return `<header class="bs-mast lv"><h1>Istanbul Tekstil</h1><p>The range · ${PRODUCTS.length} styles · ${cats.length} categories · ${cols.length} collections</p></header>
      <section class="bs-lead"><figure class="lv">${J.g(lead, { ar: "4/3" })}${J.cap("Fig. 1", lead, ` · ${esc(lead.cat)}`)}</figure>
        <div class="bs-lt lv" style="--i:1"><span class="j-k">The range</span><h2>${HTITLE}</h2>${heroOwn()}
          <div class="bs-gs">${G.map((x) => `<button type="button" data-go="${x.h}"><b>${x.t}</b><small>${x.n} styles</small><span>${x.L.slice(0, 4).map((p) => `<img src="${tn(p)}" alt="" loading="lazy">`).join("")}</span></button>`).join("")}</div></div></section>
      <section class="bs-cats"><div class="j-sh lv">${J.k(2, "Categories")}<h2>Every category, with its garments</h2></div>
        <div class="bs-cc">${cats.map((k, i) => `<article class="lv" style="--i:${i % 3}"><button type="button" class="bs-ch" data-go="${k.h}"><span>${nn(i)}</span><b>${esc(k.c)}</b><small>${k.n} styles</small></button><div class="bs-th">${k.L.slice(0, 8).map(J.t).join("")}</div></article>`).join("")}</div></section>
      <section class="bs-cols"><div class="j-sh lv">${J.k(3, "Collections")}<h2>Contact sheets</h2></div>
        ${cols.map((c, i) => `<article class="bs-cs lv"><div class="bs-cst">${J.d(c)}<span class="j-k">${nn(i)}</span><h3>${esc(c.label)}</h3>${c.note ? `<p>${esc(c.note)}</p>` : ""}${J.go(c.h, `${c.n} styles`)}</div><div class="bs-sheet">${c.L.slice(0, 20).map(J.t).join("")}${c.n > 20 ? `<button type="button" class="bs-more" data-go="${c.h}">+${c.n - 20}</button>` : ""}</div></article>`).join("")}</section>
      ${J.end()}`; };

  /* ---------- 5 · Cover ---------- */
  const jcover = () => { const used = new Set(), G = groups(), cats = catSet(), cols = colSet();
    const mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3), both = mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5);
    return `<section class="cv-cover">${story("#/set/all", "The range", `${PRODUCTS.length} styles`, both, "cv-s", 0)}
        <div class="cv-t"><h1 class="cv-mh">Istanbul Tekstil</h1>
          <ul class="cv-lines">${G.map((x) => `<li><b>${x.t}</b><small>${x.n} styles</small></li>`).join("")}<li><b>${cats.length} categories</b><small>${PRODUCTS.length} styles</small></li><li><b>${cols.length} collections</b><small>${cols.map((c) => esc(c.label)).join(" · ")}</small></li></ul>
          <div class="cv-hl"><p>${HTITLE}</p>${heroOwn()}</div></div></section>
      <div class="cv-in">${J.mast("In this issue")}
      <section class="cv-toc"><div class="j-sh lv">${J.k(1, "In this issue")}<h2>Categories</h2></div>
        <div class="cv-tg">${cats.map((k, i) => `<button type="button" ${lv(i % 5)} data-go="${k.h}" style="--c:${k.p.color}"><span><img src="${tn(k.p)}" alt="" loading="lazy"></span><small>${nn(i)}</small><b>${esc(k.c)}</b><em>${k.n}</em></button>`).join("")}</div></section>
      ${G.map((x, i) => `<section class="cv-ft cv-ft-${i ? "r" : "l"} kf"><div class="cv-sto">${story(x.h, x.t, `${x.n} styles`, i ? wv : mv, "sto-big", 0)}</div>
        <div class="cv-fx">${J.k(i + 2, "Feature")}<h2>${edLines(x.t)}</h2><p>${x.n} styles across ${catsIn(x.L).length} categories.</p><ul>${catsIn(x.L).slice(0, 8).map(([c, n]) => `<li>${esc(c)} <small>${n}</small></li>`).join("")}</ul>${J.go(x.h, `View ${x.t.toLowerCase()}`)}</div></section>`).join("")}
      <section class="cv-cols"><div class="j-sh lv">${J.k(4, "Collections")}<h2>${cols.length} collections</h2></div>
        <div class="cv-cg">${cols.map((c, i) => `<article class="lv" style="--i:${i}">${story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(c.L), 3), "sto-col", i)}<h3>${esc(c.label)}</h3>${c.note ? `<p>${esc(c.note)}</p>` : ""}</article>`).join("")}</div></section>
      ${J.end()}</div>`; };

  /* ---------- 6 · Lookbook ---------- */
  const jlook = () => { const G = groups(), cats = catSet(), cols = colSet(), F = featured().slice(0, 8);
    return `${J.mast("Lookbook")}
      <section class="jlb-open lv"><span class="j-k">Lookbook — ${F.length} looks</span><h1>${HTITLE}</h1>${heroOwn()}
        <div class="jlb-gs">${G.map((x) => J.go(x.h, `${x.t} <small>${x.n}</small>`)).join("")}</div></section>
      ${F.map((p, i) => `<article class="jlb-l jlb-${i % 2 ? "r" : "l"}"><figure class="lv">${J.g(p, { ar: "4/5" })}</figure>
        <div class="jlb-n lv" style="--i:1"><span class="jlb-no">${nn(i)}</span><span class="j-k">Look ${nn(i)}</span><h2>${esc(p.name)}</h2>
          <dl><dt>Category</dt><dd>${esc(p.cat)}</dd><dt>For</dt><dd>${GN(p)}</dd><dt>Colour</dt><dd>${J.sw(p)}</dd></dl>${J.go(`#/product/${p.id}/all`, "View the look")}</div></article>`).join("")}
      <section class="jlb-cats lv"><span class="j-k">Categories</span><p>${cats.map((k) => `<button type="button" data-go="${k.h}">${esc(k.c)}<sup>${k.n}</sup></button>`).join(" ")}</p></section>
      <section class="jlb-cols"><span class="j-k lv">Collections</span><div>${cols.map((c, i) => `<article class="lv" style="--i:${i}">${J.d(c)}<h3>${esc(c.label)}</h3><small>${c.n} styles</small></article>`).join("")}</div></section>
      ${J.end()}`; };

  /* ---------- 7 · Atlas ---------- */
  const jatlas = () => { const cats = catSet().sort((a, b) => a.c.localeCompare(b.c)), cols = colSet(), G = groups();
    const letters = [...new Set(cats.map((k) => k.c[0].toUpperCase()))];
    return `${J.mast("Atlas")}
      <section class="jat-open lv">${J.k(1, "Atlas of the range")}<h1>${HTITLE}</h1>
        <div class="jat-gs">${G.map((x) => `<button type="button" data-go="${x.h}">${x.t}<sup>${x.n}</sup></button>`).join("")}<button type="button" data-go="#/set/all">All styles<sup>${PRODUCTS.length}</sup></button></div></section>
      <section class="jat-idx"><nav class="jat-az lv" aria-label="Categories A to Z">${letters.map((l) => `<a href="#" data-az="${l}">${l}</a>`).join("")}</nav>
        <div class="jat-ls">${letters.map((l) => `<div class="jat-lt" data-azl="${l}"><span class="jat-big lv">${l}</span><div>${cats.filter((k) => k.c[0].toUpperCase() === l).map((k) => `<article class="jat-r lv"><button type="button" class="jat-rh" data-go="${k.h}"><b>${esc(k.c)}</b><small>${k.n} styles</small>${ico("arrow")}</button><div class="jat-strip">${k.L.slice(0, 9).map(J.t).join("")}</div></article>`).join("")}</div></div>`).join("")}</div></section>
      <section class="jat-cols"><div class="j-sh lv">${J.k(2, "Collections")}<h2>Contact sheets</h2></div>
        ${cols.map((c, i) => `<article class="jat-cs lv"><header><span class="j-k">${nn(i)}</span><h3>${esc(c.label)}</h3>${c.note ? `<p>${esc(c.note)}</p>` : ""}${J.go(c.h, `${c.n} styles`)}</header><div class="jat-sheet">${c.L.slice(0, 24).map(J.t).join("")}</div></article>`).join("")}</section>
      ${J.end()}`; };

  /* ---------- 8 · Film ---------- */
  const jfilm = () => { const used = new Set(), G = groups(), cats = catSet(), cols = colSet();
    const open = fresh(used, ALLV, 5), plates = ALLV.filter((v) => !used.has(v.p.id)).slice(0, 9); plates.forEach((v) => used.add(v.p.id));
    return `${J.mast("Film")}
      <section class="jfm-open"><div class="jfm-ot lv">${J.k(1, "Garment films")}<h1>${HTITLE}</h1>${heroOwn()}<div class="jfm-gs">${G.map((x) => J.go(x.h, `${x.t} <small>${x.n}</small>`)).join("")}</div></div>
        <div class="jfm-os lv" style="--i:1">${story("#/set/all", "The range", `${ALLV.length} garment films`, open, "sto-big", 0)}</div></section>
      <section class="jfm-pl"><div class="j-sh lv">${J.k(2, "Plates")}<h2>Up close, in motion</h2></div>
        <div class="jfm-pg">${plates.map((v, i) => `<figure class="jfm-p jfm-p${i} lv" style="--i:${i % 3}"><button type="button" class="stv" data-go="#/product/${v.p.id}/all" aria-label="${esc(v.p.name)}"><span class="stv-m">${stVid(v, false)}</span></button>${J.cap(`Pl. ${nn(i)}`, v.p, ` · ${esc(v.p.cat)}`)}</figure>`).join("")}</div></section>
      <section class="jfm-cats"><div class="j-sh lv">${J.k(3, "Categories")}<h2>${cats.length} categories</h2></div>
        <div class="jfm-cl">${cats.map((k, i) => `<button type="button" ${lv(i % 4)} data-go="${k.h}" style="--c:${k.p.color}"><span class="jfm-cm"><img src="${tn(k.p)}" alt="" loading="lazy"></span><span class="jfm-ct"><small>${nn(i)}</small><b>${esc(k.c)}</b><em>${k.n} styles</em></span></button>`).join("")}</div></section>
      <section class="jfm-cols"><div class="j-sh lv">${J.k(4, "Collections")}<h2>${cols.length} collections</h2></div>
        <div class="jfm-cg">${cols.map((c, i) => `<article class="lv" style="--i:${i}">${story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(c.L), 3), "sto-col", i)}<span class="j-k">${nn(i)}</span><h3>${esc(c.label)}</h3>${c.note ? `<p>${esc(c.note)}</p>` : ""}</article>`).join("")}</div></section>
      ${J.end()}`; };

  /* ---------- 9 · Plates ---------- */
  const jplates = () => { const G = groups(), cats = catSet(), cols = colSet(), P0 = gallery().slice(0, 12);
    return `${J.mast("Plates")}
      <section class="jpl-open lv">${J.k(1, "A catalogue in plates")}<h1>${HTITLE}</h1>${heroOwn()}</section>
      <section class="jpl-grid">${P0.map((p, i) => `<figure class="jpl-p lv" style="--i:${i % 4}"><span class="jpl-no">Pl. ${nn(i)}</span>${J.g(p, { ar: "3/4" })}<figcaption><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${GN(p)}</small></figcaption></figure>`).join("")}</section>
      <section class="jpl-sec"><div class="j-sh lv">${J.k(2, "Sections of the catalogue")}<h2>${cats.length} categories</h2></div>
        <table class="jpl-tb"><tbody>${cats.map((k, i) => `<tr class="lv" style="--i:${i % 6}" data-go="${k.h}"><td class="jpl-tn">${nn(i)}</td><td class="jpl-tc"><button type="button" data-go="${k.h}">${esc(k.c)}</button></td><td class="jpl-tth">${k.L.slice(0, 5).map((p) => `<img src="${tn(p)}" alt="" loading="lazy">`).join("")}</td><td class="jpl-tg">${["Mens", "Womens"].map((g) => k.L.filter((p) => p.group === g).length).map((n, j) => n ? `<span>${j ? "Women" : "Men"} ${n}</span>` : "").join("")}</td><td class="jpl-tt">${k.n}</td></tr>`).join("")}</tbody></table></section>
      <section class="jpl-dep">${G.map((x, i) => `<button type="button" class="lv" style="--i:${i};--c:${x.p.color}" data-go="${x.h}"><span class="jpl-dm"><img src="${x.p.src}" alt="" loading="lazy"></span><span><span class="j-k">${x.n} styles</span><b>${x.t}</b></span></button>`).join("")}</section>
      <section class="jpl-cols"><div class="j-sh lv">${J.k(3, "Collections")}<h2>${cols.length} collections</h2></div>
        <div class="jpl-cg">${cols.map((c, i) => `<figure class="lv" style="--i:${i}"><span class="jpl-no">Pl. ${String.fromCharCode(65 + i)}</span>${J.d(c)}<figcaption><b>${esc(c.label)}</b>${c.note ? `<small>${esc(c.note)}</small>` : ""}${J.go(c.h, `${c.n} styles`)}</figcaption></figure>`).join("")}</div></section>
      ${J.end()}`; };

  /* ---------- 10 · Margins ---------- */
  const jmargin = () => { const G = groups(), cats = catSet(), cols = colSet();
    const row = (main, side, cls = "") => `<div class="mg-row ${cls} lv"><div class="mg-m">${main}</div><aside class="mg-s">${side}</aside></div>`;
    return `${J.mast("Margins")}
      <div class="mg">
      ${row(`${J.k(1, "Introduction")}<h1>${HTITLE}</h1>`, `${heroOwn()}<p class="mg-note">${PRODUCTS.length} styles in ${cats.length} categories and ${cols.length} collections.</p>`)}
      ${G.map((x, i) => row(`${J.k(i + 2, x.t)}<h2>${x.t}</h2><p>${x.n} styles. ${catsIn(x.L).map(([c, n]) => `${esc(c)} <small>${n}</small>`).join(" · ")}</p>${J.go(x.h, `View ${x.t.toLowerCase()}`)}`,
        `<figure>${J.g(x.p, { h: x.h, label: x.t })}${J.cap(`Fig. ${i + 1}`, x.p)}</figure>`, "mg-dep")).join("")}
      ${row(`${J.k(4, "Categories")}<h2>${cats.length} categories</h2><ol class="mg-cl" data-mgl>${cats.map((k, i) => `<li><button type="button" data-go="${k.h}" data-mg="${i}"><span>${nn(i)}</span><b>${esc(k.c)}</b><small>${k.n} styles</small></button></li>`).join("")}</ol>`,
        `<figure class="mg-pv" aria-hidden="true">${cats.map((k, i) => `<img class="${i ? "" : "on"}" src="${k.p.src}" alt="" loading="lazy" style="--c:${k.p.color}">`).join("")}<figcaption class="j-cap" data-mgc>${esc(cats[0].c)} · ${cats[0].n} styles</figcaption></figure>`, "mg-cats")}
      </div>
      ${cols.map((c, i) => `<section class="mg-band lv">${J.d(c, "mg-bd")}<div class="mg"><div class="mg-row"><div class="mg-m">${J.k(5 + i, "Collection")}<h2>${esc(c.label)}</h2>${c.note ? `<p>${esc(c.note)}</p>` : ""}${J.go(c.h, `${c.n} styles`)}</div><aside class="mg-s"><div class="mg-th">${c.L.slice(0, 6).map(J.t).join("")}</div></aside></div></div></section>`).join("")}
      ${J.end()}`; };

  const JV_FN = { jfolio, jcontents, jspread, jbroad, jcover, jlook, jatlas, jfilm, jplates, jmargin };
  const VIDEO_JV = ["jcover", "jfilm"];

  let jvAC = null;
  function jvWire(pg, k) {
    if (jvAC) jvAC.abort(); jvAC = new AbortController(); const sig = jvAC.signal;
    if (VIDEO_JV.includes(k)) storiesWire(pg);
    /* Spreads: the category on screen lights up in the list beside it */
    const spl = $("[data-spl]", pg);
    if (spl) { const bs = $$("button", spl); const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = +e.target.dataset.spx; bs.forEach((b, j) => b.classList.toggle("on", j === i)); } }), { root: pg, rootMargin: "-45% 0px -45% 0px" });
      $$("[data-spx]", pg).forEach((f) => io.observe(f)); sig.addEventListener("abort", () => io.disconnect()); }
    /* Margins: pointing at a category shows it in the margin */
    const mgl = $("[data-mgl]", pg);
    if (mgl) { const imgs = $$(".mg-pv img", pg), cap = $("[data-mgc]", pg), bs = $$("button", mgl);
      const show = (i) => { imgs.forEach((im, j) => im.classList.toggle("on", j === i)); bs.forEach((b, j) => b.classList.toggle("on", j === i)); cap.textContent = `${$("b", bs[i]).textContent} · ${$("small", bs[i]).textContent}`; };
      show(0); mgl.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-mg]"); if (b) show(+b.dataset.mg); }, { signal: sig }); mgl.addEventListener("focusin", (e) => { const b = e.target.closest("[data-mg]"); if (b) show(+b.dataset.mg); }, { signal: sig }); }
    /* Atlas: the letters jump to their part of the index */
    pg.addEventListener("click", (e) => { const a = e.target.closest("[data-az]"); if (!a) return; e.preventDefault(); const t = $(`[data-azl="${a.dataset.az}"]`, pg); if (t) pg.scrollTo({ top: t.getBoundingClientRect().top - pg.getBoundingClientRect().top + pg.scrollTop - 24, behavior: SRM ? "auto" : "smooth" }); }, { signal: sig });
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); jvAC.abort(); } }).observe($("#main"), { childList: true }); }

  const looksOrOther = P.collection;
  P.collection = (r) => { const k = curHome(); if (!JV_FN[k]) return looksOrOther(r);
    const pg = page(`<div class="lk-in jv jv-${k}">${JV_FN[k]()}</div>`, `lk jvp${VIDEO_JV.includes(k) ? " st" : ""}`);
    requestAnimationFrame(() => { looksWire(pg, k); jvWire(pg, k); }); requestAnimationFrame(hswSync); return pg; };
