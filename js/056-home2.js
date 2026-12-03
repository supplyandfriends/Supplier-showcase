  /* =================== search: one index of places, people and product, opened with ⌘K / Ctrl+K or "/" =================== */
  const SEARCH = [
    ...PLACES.map((d) => ({ k: "Place", t: d.label, s: `${SEC[d.sec].title} · ${media(d).length} photos`, h: "#/place/" + d.id, im: thumb(cover(d)) })),
    ...PEOPLE.map((p) => ({ k: "Person", t: p.name, s: p.role, h: "#/person/" + p.id, im: p.photo ? M[p.photo].thumb || M[p.photo].src : null, ini: initials(p.name) })),
    ...[["women", "Women"], ["men", "Men"], ["all", "All styles"], ...CATS.map((c) => ["cat-" + slug(c), c]), ...EDITS.map((e) => ["edit-" + e.id, e.label])].map(([id, l]) => ({ k: "Collection", t: l, s: `${setOf(id).list.length} styles`, h: "#/set/" + id, im: setOf(id).list[0].thumb })),
    ...PRODUCTS.map((p) => ({ k: "Style", t: p.name, s: `${gname(p)} · ${p.cat}`, h: `#/product/${p.id}/all`, im: p.thumb, pr: true })) ];
  const find = (q) => { q = q.trim().toLowerCase(); if (!q) return []; const w = q.split(/\s+/); return SEARCH.filter((x) => w.every((t) => (x.t + " " + x.s + " " + x.k).toLowerCase().includes(t))); };
  const resRow = (x, i) => `<button class="sr" type="button" data-go="${x.h}" data-i="${i}"><span class="sr-i${x.pr ? " pr" : ""}">${x.im ? `<img src="${x.im}" alt="" loading="lazy">` : `<i>${esc(x.ini || "")}</i>`}</span><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><em>${x.k}</em></button>`;
  const grouped = (L) => ["Place", "Person", "Collection", "Style"].map((k) => { const g = L.filter((x) => x.k === k); return g.length ? `<span class="eyebrow sr-g">${({ Place: "Places", Person: "People", Collection: "Collections", Style: "Styles" })[k]}</span>${g.map((x) => resRow(x, L.indexOf(x))).join("")}` : ""; }).join("");
  const SUGG = ["Cutting", "Sewing", "Trims", "Oğuzhan", "Polos", "Hoodies", "Women", "Stripes"];
  const pal = document.createElement("div"); pal.className = "pal"; pal.hidden = true;
  pal.innerHTML = `<div class="pal-bg"></div><div class="pal-c" role="dialog" aria-label="Search"><label class="pal-in">${ico("search")}<input type="search" placeholder="Search places, people and styles" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></label><div class="pal-r"></div></div>`;
  document.body.append(pal);
  const palIn = $("input", pal), palR = $(".pal-r", pal); let palSel = 0, palL = [];
  const palDraw = () => { const q = palIn.value; palL = q ? find(q).slice(0, 40) : [];
    palR.innerHTML = q ? (palL.length ? grouped(palL) : `<p class="pal-0">Nothing matches “${esc(q)}”.</p>`) : `<span class="eyebrow sr-g">Try</span><div class="chips pal-s">${SUGG.map((s) => `<button type="button" data-q="${esc(s)}">${esc(s)}</button>`).join("")}</div>
      <span class="eyebrow sr-g">Jump to</span>${[["Production", "#/production", "factory"], [OFFICE.title, "#/office", "office"], ["People", "#/people", "team"], ["Product", "#/collection", "coll"], ["Saved", "#/saved", "heart"]].map(([l, h, i]) => `<button class="sr" type="button" data-go="${h}"><span class="sr-i ic">${ico(i)}</span><span><b>${esc(l)}</b></span></button>`).join("")}`;
    palSel = 0; palMark(); };
  const palMark = () => $$(".sr", palR).forEach((b, i) => b.classList.toggle("on", i === palSel));
  function openSearch(q = "") { pal.hidden = false; palIn.value = q; palDraw(); requestAnimationFrame(() => palIn.focus()); }
  function closeSearch() { pal.hidden = true; }
  palIn.addEventListener("input", palDraw);
  palIn.addEventListener("keydown", (e) => { const n = $$(".sr", palR).length; if (e.key === "ArrowDown") { palSel = Math.min(n - 1, palSel + 1); palMark(); e.preventDefault(); $$(".sr", palR)[palSel]?.scrollIntoView({ block: "nearest" }); }
    if (e.key === "ArrowUp") { palSel = Math.max(0, palSel - 1); palMark(); e.preventDefault(); $$(".sr", palR)[palSel]?.scrollIntoView({ block: "nearest" }); }
    if (e.key === "Enter") { const b = $$(".sr", palR)[palSel]; if (b) { closeSearch(); go(b.dataset.go); } } if (e.key === "Escape") closeSearch(); });
  pal.addEventListener("click", (e) => { if (e.target.classList.contains("pal-bg")) return closeSearch(); const q = e.target.closest("[data-q]"); if (q) { palIn.value = q.dataset.q; palDraw(); palIn.focus(); return; } if (e.target.closest("[data-go]")) closeSearch(); });
  addEventListener("keydown", (e) => { if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !e.target.closest("input,textarea") && pal.hidden && $("#entry").hidden)) { e.preventDefault(); pal.hidden ? openSearch() : closeSearch(); } }, true);
  document.addEventListener("click", (e) => { if (e.target.closest('[data-act="search"]')) { e.preventDefault(); openSearch(); } });
  const searchBtn = (wide = false) => wide ? `<button class="sbar" type="button" data-act="search">${ico("search")}<span>Search places, people and styles</span><kbd>⌘K</kbd></button>` : `<button class="ib" type="button" data-act="search" aria-label="Search (⌘K)" title="Search  ⌘K">${ico("search")}</button>`;

  /* =================== Home: seven layouts =================== */
  LAYOUTS.home = [["overview", "Overview", "Search, key facts and every section at a glance"], ["bento", "Bento", "A visual board of tiles"], ["story", "Story", "One long scroll, chapter by chapter"],
    ["split", "Split", "Pinned index on the left, chapters on the right"], ["tabs", "Tabs", "Switch sections in place"], ["directory", "Directory", "Search first — find anything"], ["cinema", "Cinematic", "Full-screen chapters that snap"]];
  const prodP = inSec("production"), offP = inSec("office"), FEAT = ["p13", "p08", "p11", "p05", "p16", "p09", "p20", "p01"].map((i) => PR[i]);
  const totalMedia = (L) => L.reduce((n, d) => n + media(d).length, 0);
  const SECS = [{ k: "production", n: "01", l: "Production", d: "Sampling, cutting, sewing, finishing and packing.", c: `${prodP.length} places · ${totalMedia(prodP)} photos & films`, m: M["cutting-08"], icon: "factory" },
    { k: "office", n: "02", l: OFFICE.title, d: "Office, showroom, materials, prints and trims.", c: `${offP.length} places · ${totalMedia(offP)} photos & films`, m: M["showroom-04"], icon: "office" },
    { k: "people", n: "03", l: "People", d: "The team behind day-to-day production.", c: `${PEOPLE.length} people · ${TEAMS.length} teams`, m: M["people-02"], icon: "team" },
    { k: "collection", n: "04", l: "Product", d: `${PRODUCTS.length} cut & sew styles for women and men.`, c: `${PRODUCTS.length} styles · ${CATS.length} categories`, pr: true, icon: "coll" }];
  const homeHead = (wideSearch = true) => head({ crumb: [["cutandsold", "#/home"], ["Istanbul Tekstil"]], title: "Istanbul Tekstil", meta: "Cut & sew knitwear · Bağcılar, Istanbul · since 1985", right: (wideSearch ? searchBtn(true) : searchBtn()) + layoutBtn("home") });
  const floatCtl = () => `<div class="h-ctl">${searchBtn()}${layoutBtn("home")}</div>`;
  const faceMini = (p) => `<button class="fm" type="button" data-go="#/person/${p.id}" title="${esc(p.name)} — ${esc(p.role)}">${face(p, "av")}</button>`;
  const factTiles = (cls = "") => window.FACTS.map((f, i) => `<div class="kpi ${cls}${i === 0 ? " warm" : ""}"><b>${esc(f.v)}</b><small>${esc(f.l)}</small></div>`).join("");
  const savedBlock = () => { const L = S.saved.map((i) => PR[i]).filter(Boolean);
    return L.length ? `<div class="sv">${L.slice(0, 4).map((p) => `<button type="button" data-go="#/product/${p.id}/all"><img src="${p.thumb}" alt="${esc(p.name)}"></button>`).join("")}</div><button class="link" type="button" data-go="#/saved">${L.length} saved ${ico("arrow")}</button>`
      : `<p class="muted">Tap the heart on any style to keep a shortlist here.</p><button class="link" type="button" data-go="#/collection">Browse styles ${ico("arrow")}</button>`; };
  const prodCard = (p) => `<div class="card"><button type="button" class="heart${S.saved.includes(p.id) ? " on" : ""}" data-save="${p.id}" aria-label="Save">${ico("heart")}</button><button class="open" type="button" data-go="#/product/${p.id}/all"><span class="cp"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></span><span class="ct"><b>${esc(p.name)}</b><small>${gname(p)} · ${esc(p.cat)}</small></span></button></div>`;
  const HL = {};

  /* 1 · Overview — a calm dashboard */
  HL.overview = () => { const pg = page(homeHead(false) + `<div class="ov">
      ${searchBtn(true).replace('class="sbar"', 'class="sbar xl"')}
      <div class="kpis">${factTiles()}</div>
      <div class="ov-g">
        <section class="pan span2"><header><span class="dotc rust"></span><h3>Production line</h3><small>${prodP.length} steps</small><button class="link" type="button" data-go="#/production">Open ${ico("arrow")}</button></header>
          <div class="line">${prodP.map((d, i) => `<button class="ln" type="button" data-go="#/place/${d.id}"><span class="ln-m">${img(cover(d), { small: true })}</span><span class="ln-n">${pad2(i + 1)}</span><b>${esc(d.label)}</b><small>${media(d).length} photos${hasFilm(d) ? " · film" : ""}</small></button>`).join("")}</div>
          <p class="line-note" aria-live="polite">${esc(notes(prodP[0])[0])}</p></section>
        <section class="pan"><header><span class="dotc ink"></span><h3>${esc(OFFICE.title)}</h3><button class="link" type="button" data-go="#/office">Open ${ico("arrow")}</button></header>
          <div class="lst">${offP.map((d) => `<button type="button" data-go="#/place/${d.id}"><span class="lst-m">${img(cover(d), { small: true })}</span><span><b>${esc(d.label)}</b><small>${media(d).length} photos</small></span>${ico("r")}</button>`).join("")}</div></section>
        <section class="pan"><header><span class="dotc wash"></span><h3>People</h3><small>${PEOPLE.length}</small><button class="link" type="button" data-go="#/people">Open ${ico("arrow")}</button></header>
          <div class="fgrid">${PEOPLE.map(faceMini).join("")}</div><div class="chips sm">${TEAMS.map((t) => `<button type="button" data-team="${t.id}">${esc(t.label)} <small>${t.people.length}</small></button>`).join("")}</div></section>
        <section class="pan span2"><header><span class="dotc ink"></span><h3>Featured styles</h3><small>${PRODUCTS.length} in the collection</small><button class="link" type="button" data-go="#/collection">Open ${ico("arrow")}</button></header>
          <div class="grid six">${FEAT.slice(0, 6).map(prodCard).join("")}</div></section>
        <section class="pan warm"><header><h3>Your shortlist</h3></header>${savedBlock()}</section>
        <section class="pan film"><button class="flm" type="button" data-film="cutting-08">${vid(M["cutting-08"])}<span class="flm-t"><span class="flm-p">${ico("play")}</span><b>On the cutting floor</b><small>${esc(M["cutting-08"].caption)}</small></span></button></section>
      </div></div>`);
    const ln = $$(".ln", pg); ln.forEach((b, i) => b.addEventListener("pointerenter", () => { ln.forEach((x) => x.classList.toggle("on", x === b)); $(".line-note", pg).textContent = notes(prodP[i])[0]; })); ln[0].classList.add("on");
    $$("[data-film]", pg).forEach((b) => { const v = $("video", b); b.addEventListener("pointerenter", () => { v.preload = "auto"; v.play().catch(() => {}); }); b.addEventListener("pointerleave", () => v.pause()); b.addEventListener("click", () => lightbox([M[b.dataset.film]], 0, [D.cutting])); });
    return pg; };

  /* 2 · Bento — a visual board */
  HL.bento = () => { const pg = page(homeHead(false) + `<div class="hb">
      <section class="hb-t hb-hero">${vid(M["sewing-07"], true)}<div class="hb-hero-t"><span class="eyebrow">Garment production since 1985</span><h2>Made under<br>one roof.</h2><div class="btns"><button class="btn inv" type="button" data-go="#/production">Walk the factory ${ico("arrow")}</button>${searchBtn()}</div></div></section>
      <section class="hb-t hb-facts">${window.FACTS.slice(0, 4).map((f) => `<div><b>${esc(f.v)}</b><small>${esc(f.l)}</small></div>`).join("")}</section>
      <section class="hb-t hb-team"><header><span class="eyebrow">People</span><button class="link" type="button" data-go="#/people">${PEOPLE.length} people ${ico("arrow")}</button></header><div class="stack">${PEOPLE.map((p) => face(p, "av")).join("")}</div><b class="hb-big">The team behind production.</b></section>
      <section class="hb-t hb-steps"><header><span class="eyebrow">Production</span><button class="link" type="button" data-go="#/production">Open ${ico("arrow")}</button></header><div class="hb-row">${prodP.map((d, i) => `<button type="button" data-go="#/place/${d.id}">${img(cover(d), { small: true })}<span><small>${pad2(i + 1)}</small><b>${esc(d.label)}</b></span></button>`).join("")}</div></section>
      <section class="hb-t hb-prod"><header><span class="eyebrow">Product</span><button class="link" type="button" data-go="#/collection">${PRODUCTS.length} styles ${ico("arrow")}</button></header><div class="hb-g">${FEAT.map((p, i) => `<img class="${i ? "" : "on"}" src="${p.src}" alt="${esc(p.name)}" data-i="${i}">`).join("")}</div><p class="hb-cap"></p>
        <div class="chips sm">${[["women", "Women"], ["men", "Men"], ["edit-prints", "Prints"], ["edit-stripes", "Stripes"]].map(([s, l]) => `<button type="button" data-go="#/set/${s}">${l}</button>`).join("")}</div></section>
      ${offP.map((d) => `<button class="hb-t hb-off" type="button" data-go="#/place/${d.id}">${img(cover(d))}<span><small>${esc(OFFICE.short)}</small><b>${esc(d.label)}</b></span></button>`).join("")}
      <section class="hb-t hb-save">${`<header><span class="eyebrow">Shortlist</span></header>`}${savedBlock()}</section></div>`);
    const gi = $$(".hb-g img", pg); let k = 0; const cap = () => ($(".hb-cap", pg).innerHTML = `<b>${esc(FEAT[k].name)}</b> · ${gname(FEAT[k])}`); cap();
    const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); if ($(".hb-prod", pg).matches(":hover")) return; gi[k].classList.remove("on"); k = (k + 1) % gi.length; gi[k].classList.add("on"); cap(); }, 2600);
    $(".hb-g", pg).addEventListener("click", () => go(`#/product/${FEAT[k].id}/all`));
    return pg; };

  /* 3 · Story — the long scroll (with colour) */
  HL.story = () => { const pg = storyHome(); pg.insertAdjacentHTML("afterbegin", floatCtl()); pg.classList.add("story"); return pg; };

  /* 4 · Split — pinned index, chapters scroll */
  HL.split = () => { const pg = page(`<div class="hs"><aside class="hs-l"><div class="hs-in">${window.CS_MARK}<span class="eyebrow">Supplier showcase</span><h2>Istanbul Tekstil</h2><p>Cut &amp; sew knitwear from Bağcılar, Istanbul — garment production since 1985.</p>
        <nav class="hs-nav">${SECS.map((s, i) => `<button type="button" data-i="${i}"><small>${s.n}</small><span><b>${esc(s.l)}</b><em>${esc(s.c)}</em></span>${ico("arrow")}</button>`).join("")}</nav>
        <div class="hs-ctl">${searchBtn(true)}${layoutBtn("home")}</div></div></aside>
      <div class="hs-r">${SECS.map((s, i) => `<section class="hs-ch" data-i="${i}"><button class="hs-m${s.pr ? " pr" : ""}" type="button" data-go="#/${s.k}">${s.pr ? `<span class="trio">${["p13", "p01", "p11"].map((id) => `<img src="${PR[id].src}" alt="">`).join("")}</span>` : s.m.type === "video" ? vid(s.m) : img(s.m)}<span class="hs-mt"><small>${s.n}</small><b>${esc(s.l)}</b></span></button>
        <div class="hs-t"><p>${esc(s.d)}</p><div class="chips sm">${(s.k === "production" ? prodP.map((d) => [d.label, "#/place/" + d.id]) : s.k === "office" ? offP.map((d) => [d.label, "#/place/" + d.id]) : s.k === "people" ? TEAMS.map((t) => [t.label, null, t.id]) : [["Women", "#/set/women"], ["Men", "#/set/men"], ...CATS.map((c) => [c, "#/set/cat-" + slug(c)])]).map(([l, h, t]) => `<button type="button" ${h ? `data-go="${h}"` : `data-team="${t}"`}>${esc(l)}</button>`).join("")}</div></div></section>`).join("")}</div></div>`, "flush");
    const nav = $$(".hs-nav button", pg), chs = $$(".hs-ch", pg);
    nav.forEach((b) => b.addEventListener("click", () => pg.scrollTo({ top: chs[+b.dataset.i].offsetTop - 24, behavior: RM ? "auto" : "smooth" })));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) nav.forEach((b) => b.classList.toggle("on", b.dataset.i === e.target.dataset.i)); }), { root: pg, rootMargin: "-40% 0px -55% 0px" });
    chs.forEach((c) => io.observe(c)); nav[0].classList.add("on");
    $$(".hs-m", pg).forEach(hoverFilm); return pg; };

  /* 5 · Tabs — switch sections in place */
  HL.tabs = () => { const pg = page(homeHead(true) + `<div class="ht"><div class="ht-hero">${vid(M["finishing-07"], true)}<div><span class="eyebrow">Supplier showcase</span><h2>Everything about the factory,<br>in four tabs.</h2></div></div>
      <div class="ht-tabs" role="tablist">${SECS.map((s, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}"><span class="ht-ic">${ico(s.icon)}</span><span><b>${esc(s.l)}</b><small>${esc(s.c)}</small></span></button>`).join("")}</div>
      <div class="ht-panel"></div></div>`);
    const panel = $(".ht-panel", pg), tabs = $$(".ht-tabs button", pg);
    const placesRow = (L) => `<div class="ht-cards">${L.map((d, i) => `<button class="ht-c" type="button" data-go="#/place/${d.id}">${img(cover(d))}<span><small>${pad2(i + 1)}</small><b>${esc(d.label)}</b><em>${esc(notes(d)[0])}</em></span></button>`).join("")}</div>`;
    const draw = (i) => { tabs.forEach((t, k) => t.setAttribute("aria-selected", String(k === i))); const s = SECS[i];
      panel.innerHTML = `<header class="ht-ph"><p>${esc(s.d)}</p><button class="btn pri" type="button" data-go="#/${s.k}">Open ${esc(s.l.split(" ")[0].toLowerCase())} ${ico("arrow")}</button></header>` +
        (s.k === "production" ? placesRow(prodP) : s.k === "office" ? placesRow(offP) : s.k === "people" ? `<div class="faces sm">${PEOPLE.map((p) => `<button class="fc" type="button" data-go="#/person/${p.id}">${face(p, "fc-p")}<b>${esc(p.name)}</b><small>${esc(p.role)}</small></button>`).join("")}</div>` : `<div class="grid">${FEAT.map(prodCard).join("")}</div>`); };
    tabs.forEach((t) => t.addEventListener("click", () => draw(+t.dataset.i))); draw(0);
    pg._keys = (e) => { const k = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"); if (e.key === "ArrowRight") draw((k + 1) % 4); if (e.key === "ArrowLeft") draw((k + 3) % 4); };
    return pg; };

  /* 6 · Directory — search first */
  HL.directory = () => { const pg = page(homeHead(false) + `<div class="hd"><div class="hd-top"><span class="eyebrow">Find anything</span><h2>What are you looking for?</h2>
      <label class="hd-in">${ico("search")}<input type="search" placeholder="Try “cutting”, “Oğuzhan” or “polos”" autocomplete="off" spellcheck="false"></label>
      <div class="chips sm hd-s">${SUGG.map((s) => `<button type="button" data-q="${esc(s)}">${esc(s)}</button>`).join("")}</div></div><div class="hd-r"></div></div>`);
    const inp = $(".hd-in input", pg), out = $(".hd-r", pg);
    const draw = () => { const q = inp.value.trim(); const L = q ? find(q) : SEARCH.filter((x) => x.k !== "Style" || FEAT.slice(0, 6).some((p) => x.h.includes(p.id)));
      out.innerHTML = L.length ? `<div class="hd-cols">${["Place", "Person", "Collection", "Style"].map((k) => { const g = L.filter((x) => x.k === k); return g.length ? `<section><header><span class="eyebrow">${({ Place: "Places", Person: "People", Collection: "Collections", Style: q ? "Styles" : "Featured styles" })[k]}</span><small>${g.length}</small></header>${g.map((x) => resRow(x, 0)).join("")}</section>` : ""; }).join("")}</div>` : `<p class="pal-0">Nothing matches “${esc(q)}”.</p>`; };
    inp.addEventListener("input", draw); $$("[data-q]", pg).forEach((b) => b.addEventListener("click", () => { inp.value = b.dataset.q; draw(); inp.focus(); }));
    draw(); return pg; };

  /* 7 · Cinematic — full-screen chapters that snap */
  HL.cinema = () => { const CH = [{ n: "", l: "Istanbul Tekstil", d: "Cut & sew knitwear from Bağcılar, Istanbul — garment production since 1985.", m: M["cutting-08"], k: null }, ...SECS];
    const links = (s) => s.k === "production" ? prodP.map((d) => [d.label, "#/place/" + d.id]) : s.k === "office" ? offP.map((d) => [d.label, "#/place/" + d.id]) : s.k === "people" ? PEOPLE.slice(0, 5).map((p) => [p.name.split(" ")[0], "#/person/" + p.id]) : s.k ? [["Women", "#/set/women"], ["Men", "#/set/men"], ["Prints", "#/set/edit-prints"], ["Stripes", "#/set/edit-stripes"]] : [];
    const pg = page(floatCtl() + `<div class="hc">${CH.map((s, i) => `<section class="hc-s${s.pr ? " pr" : ""}" data-i="${i}">${s.pr ? `<span class="trio big">${["p08", "p13", "p16"].map((id) => `<img src="${PR[id].src}" alt="">`).join("")}</span>` : s.m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${s.m.poster}" src="${s.m.src}"></video>` : img(s.m)}
        <div class="hc-t">${s.n ? `<span class="hc-n">${s.n}</span>` : `<span class="eyebrow">Supplier showcase</span>`}<h2>${esc(s.l)}</h2><p>${esc(s.d)}</p>${s.c ? `<small>${esc(s.c)}</small>` : ""}
          ${links(s).length ? `<div class="hc-l">${links(s).map(([l, h]) => `<button type="button" data-go="${h}">${esc(l)}</button>`).join("")}</div>` : ""}
          ${s.k ? `<button class="btn ${s.pr ? "pri" : "inv"}" type="button" data-go="#/${s.k}">Open ${esc(s.l.split(" ")[0].toLowerCase())} ${ico("arrow")}</button>` : `<button class="btn inv" type="button" data-next>Begin ${ico("d")}</button>`}</div></section>`).join("")}
      <nav class="hc-dots">${CH.map((s, i) => `<button type="button" data-i="${i}" aria-label="${esc(s.l)}"><i></i><span>${esc(s.l)}</span></button>`).join("")}</nav></div>`, "flush");
    const sc = $(".hc", pg), ss = $$(".hc-s", pg), dots = $$(".hc-dots button", pg);
    const to = (i) => sc.scrollTo({ top: ss[Math.max(0, Math.min(ss.length - 1, i))].offsetTop, behavior: RM ? "auto" : "smooth" });
    dots.forEach((b) => b.addEventListener("click", () => to(+b.dataset.i))); $("[data-next]", pg).addEventListener("click", () => to(1));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = +e.target.dataset.i; dots.forEach((d, k) => d.classList.toggle("on", k === i)); e.target.classList.add("in"); } }), { root: sc, threshold: .55 });
    ss.forEach((s) => io.observe(s)); watchFilms(pg);
    pg._keys = (e) => { const i = dots.findIndex((d) => d.classList.contains("on")); if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); to(i + 1); } if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); to(i - 1); } };
    return pg; };

  P.home = () => { const v = curLayout("home"); return HL[v](); };
