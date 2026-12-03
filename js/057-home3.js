  /* =================== Home: five more layouts — Keynote (Apple-style), List, Feed, Discover, Motion =================== */
  LAYOUTS.home.push(["keynote", "Keynote", "Apple-style: big type, sticky sub-nav, tiles"], ["list", "List", "Text-first directory with tabs and shuffle"], ["feed", "Feed", "Tabbed feed of tagged cards"],
    ["discover", "Discover", "Search and colour-led visual board"], ["motion", "Motion", "Films and photos as numbered cards"]);
  const ALLM = [...prodP, ...offP].flatMap((d) => media(d).map((m) => ({ m, d })));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* 8 · Keynote — Apple-style product page */
  HL.keynote = () => { const tiles = [
      { k: "production", l: "Production", d: "From sampling to packing, under one roof.", m: M["cutting-08"], dark: true, a: [["Learn more", "#/production"], ["See cutting", "#/place/cutting"]] },
      { k: "office", l: OFFICE.short, d: "Showroom, materials, prints and trims.", m: M["showroom-04"], a: [["Learn more", "#/office"], ["See trims", "#/place/trims"]] },
      { k: "people", l: "People", d: `${PEOPLE.length} people you'll meet on the floor.`, people: true, a: [["Meet the team", "#/people"], ["Sewing team", null, "sewing"]] },
      { k: "collection", l: "Product", d: `${PRODUCTS.length} styles for women and men.`, pr: true, a: [["Shop by", "#/collection"], ["Women", "#/set/women"]] } ];
    const HLT = [["sewing-07", "A sewing line in operation."], ["cutting-07", "Straight-knife cutting through a striped lay."], ["prints-05", "Floral print on a dark ground."], ["showroom-09", "A slow pass along the display niches."], ["finishing-07", "Handling printed T-shirts at a finishing table."]].map(([id, c]) => ({ m: M[id], c }));
    const pg = page(`<nav class="kn-sub"><b>Istanbul Tekstil</b><div class="kn-sl">${[["kn-top", "Overview"], ["kn-tiles", "Explore"], ["kn-hl", "Highlights"]].map(([id, l]) => `<button type="button" data-jump="${id}">${l}</button>`).join("")}</div>
        <div class="kn-sr">${searchBtn()}${layoutBtn("home")}<button class="btn pri sm" type="button" data-go="#/production">Visit</button></div></nav>
      <section class="kn-hero" id="kn-top"><span class="kn-ey">Cut &amp; sew knitwear</span><h1>Made in Istanbul.<br>Since 1985.</h1><p>Knit tops, polos, sweats and dresses — sampled, cut, sewn, finished and packed in one building in Bağcılar.</p>
        <div class="kn-links"><button type="button" data-go="#/production">Walk the factory ${ico("r")}</button><button type="button" data-film="sewing-07">Watch the film ${ico("r")}</button></div>
        <div class="kn-media kn-rv">${vid(M["sewing-07"], true)}</div></section>
      <section class="kn-stats kn-rv"><b>2.4M</b><span>pieces a year of production capacity.</span><div>${window.FACTS.slice(0, 5).filter((f) => f.v !== "2.4M").map((f) => `<p><b>${esc(f.v)}</b><small>${esc(f.l)}</small></p>`).join("")}</div></section>
      <section class="kn-tiles" id="kn-tiles">${tiles.map((t) => `<article class="kn-t${t.dark ? " dark" : ""} kn-rv"><h3>${esc(t.l)}</h3><p>${esc(t.d)}</p>
        <div class="kn-links sm">${t.a.map(([l, h, team]) => `<button type="button" ${h ? `data-go="${h}"` : `data-team="${team}"`}>${l} ${ico("r")}</button>`).join("")}</div>
        <div class="kn-tm">${t.pr ? `<span class="trio">${["p13", "p08", "p16"].map((i) => `<img src="${PR[i].src}" alt="">`).join("")}</span>` : t.people ? `<span class="kn-faces">${PEOPLE.filter((p) => p.photo).slice(0, 5).map((p) => face(p, "av")).join("")}</span>` : t.m.type === "video" ? vid(t.m, true) : img(t.m)}</div></article>`).join("")}</section>
      <section class="kn-hl" id="kn-hl"><h2 class="kn-rv">Get the highlights.</h2><div class="kn-car">${HLT.map((x, i) => `<figure class="kn-sl2" data-i="${i}">${vid(x.m, i === 0)}<figcaption>${esc(x.c)}</figcaption></figure>`).join("")}</div>
        <div class="kn-cc"><div class="kn-dots">${HLT.map((_, i) => `<button type="button" data-i="${i}" aria-label="Highlight ${i + 1}"><i></i></button>`).join("")}</div><button class="kn-pp" type="button" aria-label="Pause">${ico("pause")}</button></div></section>
      <section class="kn-end kn-rv"><h2>Which part would you like to see?</h2><div class="kn-ends">${SECS.map((s) => `<button type="button" data-go="#/${s.k}"><span>${ico(s.icon)}</span><b>${esc(s.l.split(" ")[0])}</b><small>${esc(s.c.split(" · ")[0])}</small></button>`).join("")}</div></section>`, "flush keynote");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, threshold: .18 }); $$(".kn-rv", pg).forEach((el) => io.observe(el));
    $$("[data-jump]", pg).forEach((b) => b.addEventListener("click", () => pg.scrollTo({ top: $("#" + b.dataset.jump, pg).offsetTop - 56, behavior: RM ? "auto" : "smooth" })));
    $$("[data-film]", pg).forEach((b) => b.addEventListener("click", () => lightbox([M[b.dataset.film]], 0, [D.sewing])));
    const car = $(".kn-car", pg), sl = $$(".kn-sl2", pg), dots = $$(".kn-dots button", pg); let ci = 0, playing = !RM, ct = 0;
    const show = (i, scroll = true) => { ci = (i + sl.length) % sl.length; dots.forEach((d, k) => d.classList.toggle("on", k === ci)); sl.forEach((s, k) => { const v = $("video", s); if (k === ci) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }); if (scroll) car.scrollTo({ left: sl[ci].offsetLeft - car.offsetLeft - (car.clientWidth - sl[ci].clientWidth) / 2, behavior: RM ? "auto" : "smooth" }); };
    const auto = () => { clearInterval(ct); if (playing) ct = setInterval(() => { if (!pg.isConnected) return clearInterval(ct); show(ci + 1); }, 5000); };
    dots.forEach((d) => d.addEventListener("click", () => { show(+d.dataset.i); auto(); }));
    $(".kn-pp", pg).addEventListener("click", (e) => { playing = !playing; e.currentTarget.innerHTML = ico(playing ? "pause" : "play"); auto(); });
    sl.forEach((s) => s.addEventListener("click", () => { show(+s.dataset.i); auto(); }));
    requestAnimationFrame(() => { car.scrollLeft = sl[0].offsetLeft - car.offsetLeft - (car.clientWidth - sl[0].clientWidth) / 2; show(0, false); auto(); }); return pg; };

  /* 9 · List — text-first directory (tabs + shuffle) */
  HL.list = () => { const ROWS = [
      ...PLACES.map((d) => ({ g: d.sec === "production" ? "Production" : OFFICE.short, t: d.label, s: notes(d)[0], h: "#/place/" + d.id, im: thumb(cover(d)), k: SEC[d.sec].short })),
      ...PEOPLE.map((p) => ({ g: "People", t: p.name, s: `${p.role}${placesOf(p).length ? " · " + placesOf(p).map((d) => d.label).join(", ") : ""}`, h: "#/person/" + p.id, im: p.photo ? M[p.photo].thumb || M[p.photo].src : null, ini: initials(p.name), k: "Person" })),
      ...[["women", "Women", "Tops and dresses"], ["men", "Men", "Hoodies, polos and knit jackets"], ...CATS.map((c) => ["cat-" + slug(c), c, `${PRODUCTS.filter((p) => p.cat === c).length} styles`]), ...EDITS.map((e) => ["edit-" + e.id, e.label, e.note])].map(([id, l, d]) => ({ g: "Product", t: l, s: d, h: "#/set/" + id, im: setOf(id).list[0].thumb, pr: true, k: "Collection" })),
      ...PRODUCTS.map((p) => ({ g: "Product", t: p.name, s: `${gname(p)} · ${p.cat}`, h: `#/product/${p.id}/all`, im: p.thumb, pr: true, k: "Style" })) ];
    const G = ["All", "Production", OFFICE.short, "People", "Product"];
    const pg = page(homeHead(false) + `<div class="gl"><div class="gl-top"><h2>Everything at Istanbul Tekstil,<br>in one list.</h2><p class="muted">${ROWS.length} entries — places, people, collections and styles.</p></div>
      <div class="gl-tabs">${G.map((g, i) => `<button type="button" data-g="${esc(g)}" aria-pressed="${i === 0}">${esc(g)} <small>${g === "All" ? ROWS.length : ROWS.filter((r) => r.g === g).length}</small></button>`).join("")}<button type="button" class="gl-shuf" data-shuffle>${ico("shuffle")}Shuffle</button></div>
      <div class="gl-list"></div></div>`);
    let cur = "All", order = ROWS; const box = $(".gl-list", pg);
    const draw = () => { const L = order.filter((r) => cur === "All" || r.g === cur); box.innerHTML = L.map((r) => `<button class="gl-r" type="button" data-go="${r.h}"><span class="sr-i${r.pr ? " pr" : ""}">${r.im ? `<img src="${r.im}" alt="" loading="lazy">` : `<i>${esc(r.ini)}</i>`}</span><b>${esc(r.t)}</b><span class="gl-s">${esc(r.s)}</span><em>${esc(r.k)}</em>${ico("arrow")}</button>`).join(""); };
    $$("[data-g]", pg).forEach((b) => b.addEventListener("click", () => { cur = b.dataset.g; $$("[data-g]", pg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
    $("[data-shuffle]", pg).addEventListener("click", () => { order = shuffle(ROWS); box.classList.remove("sh"); void box.offsetWidth; box.classList.add("sh"); draw(); });
    draw(); return pg; };

  /* 10 · Feed — tabbed feed of tagged cards */
  HL.feed = () => { const items = [
      ...PLACES.map((d) => ({ t: d.label, c: SEC[d.sec].short, h: "#/place/" + d.id, m: cover(d), v: d.video && M[d.video], tags: [d.label, SEC[d.sec].short, ...(hasFilm(d) ? ["Film"] : [])], who: crew(d)[0], n: media(d).length + " photos", type: "Places" })),
      ...PEOPLE.filter((p) => p.photo).map((p) => ({ t: p.name, c: p.role, h: "#/person/" + p.id, m: M[p.photo], tags: ["People", ...placesOf(p).map((d) => d.label)], who: p, n: placesOf(p).map((d) => d.label).join(" · "), type: "People", portrait: true })),
      ...PRODUCTS.map((p) => ({ t: p.name, c: p.cat, h: `#/product/${p.id}/all`, pr: p, tags: [gname(p), p.cat, ...EDITS.filter((e) => e.ids.includes(p.id)).map((e) => e.label.split(" ")[0])], n: gname(p), type: "Styles" })) ];
    const trending = []; { const a = items.filter((x) => x.type === "Places"), b = items.filter((x) => x.type === "Styles"), c = items.filter((x) => x.type === "People"); for (let i = 0; i < 20; i++) { if (a[i]) trending.push(a[i]); if (b[i]) trending.push(b[i]); if (c[i] && i % 2) trending.push(c[i]); } }
    const TAGS = ["Film", "Cutting", "Sewing", "Finishing", "Prints", "Trims", "Women", "Men", "Hoodies", "Polos", "Stripes"];
    const pg = page(homeHead(false) + `<div class="fd"><div class="fd-bar"><div class="seg fd-tabs">${["Trending", "Places", "People", "Styles"].map((t, i) => `<button type="button" data-t="${t}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>
      <div class="chips sm fd-tags">${TAGS.map((t) => `<button type="button" data-tag="${t}" aria-pressed="false">${t}</button>`).join("")}</div></div><div class="fd-g"></div></div>`);
    let tab = "Trending", tag = null; const box = $(".fd-g", pg);
    { pg.classList.add("fd-page"); const ph = $(".ph", pg), bar = $(".fd-bar", pg); const fit = () => bar.style.setProperty("--fdt", ph.offsetHeight + "px"); fit(); new ResizeObserver(fit).observe(ph); }
    const draw = () => { let L = tab === "Trending" ? trending : items.filter((x) => x.type === tab); if (tag) L = L.filter((x) => x.tags.some((t) => t.toLowerCase().startsWith(tag.toLowerCase())));
      box.innerHTML = L.length ? L.map((x) => `<article class="fc2"><button class="fc2-m${x.pr ? " pr" : ""}${x.portrait ? " pt" : ""}" type="button" data-go="${x.h}">${x.pr ? `<img src="${x.pr.src}" alt="" loading="lazy">` : img(x.m)}${x.v ? vid(x.v) : ""}${x.v ? filmTag : ""}</button>
          ${x.pr ? `<button type="button" class="heart${S.saved.includes(x.pr.id) ? " on" : ""}" data-save="${x.pr.id}" aria-label="Save">${ico("heart")}</button>` : ""}
          <div class="fc2-t"><b>${esc(x.t)} <span>· ${esc(x.c)}</span></b><div class="fc2-meta">${x.who ? `${face(x.who, "av")}<span>${esc(x.who.name.split(" ")[0])}</span>` : `<span class="dotc ink"></span><span>${esc(x.n)}</span>`}<small>${esc(!x.who ? "" : x.type === "Places" ? x.n : "")}</small></div></div></article>`).join("") : `<p class="pal-0">Nothing tagged “${esc(tag)}” here — try another tab.</p>`;
      $$(".fc2-m", box).forEach(hoverFilm); };
    $$("[data-t]", pg).forEach((b) => b.addEventListener("click", () => { tab = b.dataset.t; $$("[data-t]", pg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
    $$("[data-tag]", pg).forEach((b) => b.addEventListener("click", () => { tag = tag === b.dataset.tag ? null : b.dataset.tag; $$("[data-tag]", pg).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.tag === tag))); draw(); }));
    draw(); return pg; };

  /* 11 · Discover — search-led hero, search by colour, dense board */
  HL.discover = () => { const board = [...ALLM.map((x) => ({ m: x.m, d: x.d, cap: x.m.caption, col: x.m.color })), ...PRODUCTS.map((p) => ({ p, cap: p.name, col: p.color }))];
    const SW = [["Ink", "#2a2a2a"], ["Cream", "#e6dccb"], ["Denim", "#4d6685"], ["Olive", "#76775a"], ["Rust", "#9b4e3e"], ["Sand", "#c8a77a"], ["Stone", "#8e8f8c"], ["White", "#f1f0ec"]];
    const PH = ["cutting table", "sewing line", "yarn colour card", "striped polo", "sequin trim", "packing carton", "cream hoodie", "pattern plotter"];
    const pg = page(`<div class="dc">${floatCtl()}<section class="dc-hero"><h1>Find your next<br><span class="dc-rot">${esc(PH[0])}</span></h1>
        <label class="hd-in dc-in">${ico("search")}<input type="search" placeholder="Search the factory and the collection" autocomplete="off" spellcheck="false"></label>
        <div class="dc-sw"><span class="muted">By colour</span>${SW.map(([n, c]) => `<button type="button" data-c="${c}" title="${n}" aria-label="${n}" style="--c:${c}"></button>`).join("")}<button type="button" class="link" data-c="">Clear</button></div></section>
      <div class="dc-meta muted"></div><div class="dc-b"></div></div>`, "flush");
    const box = $(".dc-b", pg), inp = $(".dc-in input", pg), meta = $(".dc-meta", pg); let col = "", near = null;
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), dist = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
    const draw = () => { const q = inp.value.trim().toLowerCase(); let L = board;
      if (near) L = L.filter((x) => x.d && x.d.id === near); if (q) L = L.filter((x) => (x.cap + " " + (x.d ? x.d.label : x.p.cat + " " + gname(x.p))).toLowerCase().includes(q));
      if (col) L = L.map((x) => ({ x, k: dist(x.col || "#888888", col) })).filter((o) => o.k < 95).sort((a, b) => a.k - b.k).map((o) => o.x);
      meta.innerHTML = `${L.length} of ${board.length}${near ? ` · more like <b>${esc(D[near].label)}</b> <button class="link" type="button" data-unnear>clear</button>` : ""}${col ? " · sorted by colour" : ""}`;
      box.innerHTML = L.map((x, i) => x.p ? `<button class="dc-i pr" type="button" data-go="#/product/${x.p.id}/all" style="--bg:${x.p.color}"><img src="${x.p.src}" alt="${esc(x.p.name)}" loading="lazy"><span class="dc-c"><b>${esc(x.p.name)}</b>${gname(x.p)} · ${esc(x.p.cat)}</span></button>`
        : `<div class="dc-i" style="--ar:${x.m.w}/${x.m.h}"><button type="button" class="dc-o" data-i="${i}">${img(x.m)}${x.m.type === "video" ? filmTag : ""}</button><span class="dc-c"><b>${esc(x.d.label)}</b>${esc(x.cap)}<button type="button" class="dc-like" data-near="${x.d.id}">More like this</button></span></div>`).join("");
      $$(".dc-o", box).forEach((b) => b.addEventListener("click", () => { const ms = L.filter((x) => x.m); const it = L[+b.dataset.i]; lightbox(ms.map((x) => x.m), ms.indexOf(it), ms.map((x) => x.d)); }));
      $$("[data-near]", box).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); near = b.dataset.near; draw(); pg.scrollTo({ top: $(".dc-meta", pg).offsetTop - 80, behavior: "smooth" }); }));
      $("[data-unnear]", meta)?.addEventListener("click", () => { near = null; draw(); }); };
    inp.addEventListener("input", draw);
    $$("[data-c]", pg).forEach((b) => b.addEventListener("click", () => { col = b.dataset.c; $$(".dc-sw [data-c]", pg).forEach((x) => x.classList.toggle("on", x === b && !!col)); draw(); }));
    let pi = 0; const rot = $(".dc-rot", pg); const rt = setInterval(() => { if (!pg.isConnected) return clearInterval(rt); rot.classList.add("out"); setTimeout(() => { pi = (pi + 1) % PH.length; rot.textContent = PH[pi]; rot.classList.remove("out"); }, 320); }, 2600);
    draw(); return pg; };

  /* 12 · Motion — numbered media cards, Watch switch, promos in the grid, load more */
  HL.motion = () => { const films = ALLM.filter((x) => x.m.type === "video"), photos = ALLM.filter((x) => x.m.type !== "video");
    const TABS = [["Films", films.length], ["Photos", photos.length], ["Places", PLACES.length], ["People", PEOPLE.length], ["Styles", PRODUCTS.length]];
    const pg = page(homeHead(false) + `<div class="mn"><div class="mn-top"><h2>Every detail of the factory,<br>frame by frame.</h2></div>
      <div class="mn-tabs">${TABS.map(([t, n], i) => `<button type="button" data-t="${t}" aria-pressed="${i === 0}">${t}<small>${n}</small></button>`).join("")}</div>
      <div class="mn-bar"><button class="mn-watch" type="button" aria-pressed="false"><i></i>Watch</button><div class="chips sm mn-f"></div></div><div class="mn-g"></div><div class="mn-more"><button class="btn" type="button">Load more</button></div></div>`);
    let tab = "Films", f = "", shown = 12, watch = false; const box = $(".mn-g", pg);
    const list = () => tab === "Films" ? films : tab === "Photos" ? photos : tab === "Places" ? PLACES.map((d) => ({ m: cover(d), d, place: true })) : tab === "People" ? PEOPLE.map((p) => ({ person: p })) : PRODUCTS.map((p) => ({ pr: p }));
    const promo = (i) => i % 2 ? `<article class="mn-pro warm"><span class="eyebrow">Shortlist</span><b>Keep the styles you like.</b><p class="muted">${S.saved.length ? `${S.saved.length} saved so far.` : "Tap the heart on any style."}</p><button class="btn pri" type="button" data-go="${S.saved.length ? "#/saved" : "#/collection"}">${S.saved.length ? "Open saved" : "Browse styles"} ${ico("arrow")}</button></article>`
      : `<article class="mn-pro"><span class="eyebrow">Production</span><b>Walk the line from sampling to packing.</b><p class="muted">${prodP.length} places · ${totalMedia(prodP)} photos &amp; films</p><button class="btn pri" type="button" data-go="#/production">Open production ${ico("arrow")}</button></article>`;
    const draw = () => { let L = list(); const places = [...new Set(L.filter((x) => x.d).map((x) => x.d.id))];
      $(".mn-f", pg).innerHTML = places.length > 1 ? `<button type="button" data-f="" aria-pressed="${!f}">All</button>` + places.map((id) => `<button type="button" data-f="${id}" aria-pressed="${f === id}">${esc(D[id].label)}</button>`).join("") : "";
      if (f) L = L.filter((x) => x.d && x.d.id === f); const total = L.length, N = L.length;
      const cards = L.slice(0, shown).map((x, i) => { const id = "#" + String(N - i).padStart(3, "0");
        if (x.person) { const p = x.person; return `<article class="mn-c"><button class="mn-m pt" type="button" data-go="#/person/${p.id}">${face(p, "mn-face")}</button><div class="mn-t"><span>${id}</span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></div></article>`; }
        if (x.pr) { const p = x.pr; return `<article class="mn-c"><button class="mn-m pr" type="button" data-go="#/product/${p.id}/all"><img src="${p.src}" alt="" loading="lazy"></button><button type="button" class="heart${S.saved.includes(p.id) ? " on" : ""}" data-save="${p.id}" aria-label="Save">${ico("heart")}</button><div class="mn-t"><span>${id}</span><b>${esc(p.name)}</b><small>${gname(p)} · ${esc(p.cat)}</small></div></article>`; }
        return `<article class="mn-c"><button class="mn-m" type="button" ${x.place ? `data-go="#/place/${x.d.id}"` : `data-mi="${i}"`}>${img(x.m)}${x.m.type === "video" ? `<video muted loop playsinline preload="none" poster="${x.m.poster}" src="${x.m.src}"></video>` + filmTag : ""}</button>
          <div class="mn-t"><span>${id}</span><b>${esc(x.place ? x.d.label : x.d.label + " — " + x.m.caption.replace(/\.$/, ""))}</b><small>${esc(SEC[x.d.sec].short)}${x.place ? ` · ${media(x.d).length} photos` : ""}</small></div></article>`; });
      const out = []; cards.forEach((c, i) => { out.push(c); if (i === 4 || i === 12) out.push(promo(i)); }); box.innerHTML = out.join("");
      $(".mn-more", pg).hidden = shown >= total; $(".mn-more button", pg).textContent = `Load more · ${Math.max(0, total - shown)} left`;
      $$(".mn-m", box).forEach((b) => { const v = $("video", b); if (!v) return; if (watch) { v.preload = "auto"; v.play().catch(() => {}); b.classList.add("playing"); } else hoverFilm(b); });
      $$("[data-mi]", box).forEach((b) => b.addEventListener("click", () => { const it = L[+b.dataset.mi]; const ms = L.map((x) => x.m); lightbox(ms, +b.dataset.mi, L.map((x) => x.d)); }));
      $$("[data-f]", pg).forEach((b) => b.addEventListener("click", () => { f = b.dataset.f; shown = 12; draw(); })); };
    $$("[data-t]", pg).forEach((b) => b.addEventListener("click", () => { tab = b.dataset.t; f = ""; shown = 12; $$("[data-t]", pg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
    $(".mn-watch", pg).addEventListener("click", (e) => { watch = !watch; e.currentTarget.setAttribute("aria-pressed", String(watch)); draw(); });
    $(".mn-more button", pg).addEventListener("click", () => { shown += 12; draw(); });
    draw(); return pg; };
