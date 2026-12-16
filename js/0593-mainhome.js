  /* =================== One app: the product's detail view everywhere, and the main home ===================
     Photos, films and people open in the same floating window as a garment (the product's Centre takeover):
     blurred ambient backdrop, back · count · previous / next · close, pictures left, the picture centre, facts right. */
  OPEN.push("home");

  /* ---------- the detail window ---------- */
  let DT = null;
  const dtMv = (m) => m.type === "video" ? { video: m.src, poster: m.poster, src: m.poster } : { src: m.src };
  function dtClose(now) { if (!DT) return; const w = DT.w; removeEventListener("keydown", DT.key, true); DT = null;
    if (now) return w.remove(); w.classList.add("out"); setTimeout(() => w.remove(), 280); }
  function dtOpen(list, i) { dtClose(true); if (!list.length) return;
    const w = document.createElement("div"); w.className = "ov-wrap ovw-full dt-wrap";
    w.innerHTML = `<div class="ov-scrim" data-dtx></div><div class="page fit pdx pfull dt" role="dialog" aria-modal="true"><div class="pdx-amb" aria-hidden="true"></div>
      <header class="ph dt-ph"><button class="ib pf-back" type="button" data-dtx aria-label="Back" title="Back">${ico("back")}</button><span class="dt-n"></span>
        <div class="ph-r">${list.length > 1 ? `<span class="pn"><button class="ib" type="button" data-dtd="-1" aria-label="Previous">${ico("l")}</button><button class="ib" type="button" data-dtd="1" aria-label="Next">${ico("r")}</button></span>` : ""}<button class="ib pf-x" type="button" data-dtx aria-label="Close" title="Close">${ico("x")}</button></div></header>
      <div class="pdx-b pdx-studio3 dt-b"></div></div>`;
    const thumb = (v, attr, on) => `<button class="pt sq sel${on ? " on" : ""}" type="button" ${attr}>${v.video ? `<video muted loop playsinline autoplay preload="metadata" poster="${v.poster || ""}" src="${v.video}"></video>` : `<img src="${v.src}" alt="" loading="lazy" decoding="async">`}</button>`;
    const view = (j) => { const v = list[DT.k].views[j], st = $(".dt-stage", w);
      st.innerHTML = v.video ? `<video controls autoplay muted loop playsinline poster="${v.poster || ""}" src="${v.video}"></video>` : `<img src="${v.src}" alt="">`;
      $$("[data-dtv]", w).forEach((b) => b.classList.toggle("on", +b.dataset.dtv === j)); };
    const show = (k) => { k = (k + list.length) % list.length; DT.k = k; const x = list[k], v0 = x.views[0];
      $(".pdx-amb", w).style.backgroundImage = `url('${v0.poster || v0.src}')`; $(".dt-n", w).textContent = list.length > 1 ? `${k + 1} of ${list.length}` : "";
      /* left: the item's own pictures when it has several (a person), else its neighbours in the list */
      const near = x.views.length > 1 ? "" : list.map((y, j) => [y, j]).filter(([, j]) => Math.abs(j - k) <= 2 || Math.abs(j - k) >= list.length - 2).slice(0, 5);
      const left = x.views.length > 1 ? x.views.map((v, j) => thumb(v, `data-dtv="${j}" aria-label="View ${j + 1}"`, !j)).join("") : near.length > 1 ? near.map(([y, j]) => thumb(y.views[0], `data-dtk="${j}" aria-label="${esc(y.title)}"`, j === k)).join("") : "";
      $(".dt-b", w).innerHTML = `<div class="t3-l">${left}</div><div class="stage tx-stage dt-stage${x.round ? " dt-round" : ""}"></div>
        <div class="t3-r"><div class="tx-h"><span class="eyebrow">${esc(x.eye)}</span><div class="tx-t"><h2>${esc(x.title)}</h2></div></div>
          <div class="tx-rec"><dl class="fx">${x.facts.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${x.note ? `<div class="tx-fab">${esc(x.note)}</div>` : ""}</div>
          ${x.crew && x.crew.length ? `<div class="dt-crew"><span class="eyebrow">People here</span>${x.crew.map((p) => `<button type="button" data-dtp="${p.id}">${face(p, "av")}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>` : ""}
          ${x.go ? `<button type="button" class="dt-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button>` : ""}</div>`;
      view(0); };
    const key = (e) => { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); dtClose(); } else if (e.key === "ArrowRight" && list.length > 1) { e.stopPropagation(); show(DT.k + 1); } else if (e.key === "ArrowLeft" && list.length > 1) { e.stopPropagation(); show(DT.k - 1); } };
    w.addEventListener("click", (e) => { const t = e.target;
      if (t.closest("[data-dtx]")) return dtClose(); const d = t.closest("[data-dtd]"); if (d) return show(DT.k + +d.dataset.dtd);
      const v = t.closest("[data-dtv]"); if (v) return view(+v.dataset.dtv); const k = t.closest("[data-dtk]"); if (k) return show(+k.dataset.dtk);
      if (t.closest("[data-go]")) dtClose(true); });
    DT = { w, k: i, key }; addEventListener("keydown", key, true); document.body.append(w); show(i); }
  addEventListener("hashchange", () => dtClose(true));

  /* photos and films from Production and the offices */
  const dtFromM = (m, d) => ({ views: [dtMv(m)], eye: d ? `${SEC[d.sec].short} · ${d.label}` : "Istanbul Tekstil", title: m.caption || (d && d.label) || "",
    facts: [["Topic", d ? d.label : "—"], ["Part of", d ? SEC[d.sec].title : "—"], ["Kind", m.type === "video" ? "Film" : "Photo"], ...(d ? [["In this topic", `${media(d).length} photos and films`]] : [])],
    crew: d ? crew(d).filter(Boolean) : [], go: d ? `#/${d.sec}/${d.id}` : "", gol: d ? `Open ${d.label.toLowerCase()}` : "" });
  function dtMedia(items, i, places = []) { dtOpen(items.map((m, j) => dtFromM(m, places[j] || placeOfM[m.id])), i); }
  /* people: their portrait, then pictures from where they work */
  const dtFromP = (p) => { const W = placesOf(p), pics = W.flatMap((d) => media(d).filter((m) => m.type !== "video").slice(0, 2)).slice(0, 4);
    return { views: [...(p.photo ? [{ src: M[p.photo].src }] : []), ...pics.map(dtMv)], round: false, eye: `People · ${W.length ? W.map((d) => d.label).join(", ") : "Istanbul Tekstil"}`, title: p.name,
      facts: [["Role", p.role], ["Works in", W.length ? W.map((d) => d.label).join(", ") : "Across the company"], ...(W.length ? [["Part of", [...new Set(W.map((d) => SEC[d.sec].short))].join(", ")]] : [])],
      go: W.length ? `#/${W[0].sec}/${W[0].id}` : "#/people", gol: W.length ? `Open ${W[0].label.toLowerCase()}` : "All people" }; };
  function dtPerson(id) { const L = PEOPLE, k = Math.max(0, L.findIndex((p) => p.id === id)); dtOpen(L.map(dtFromP), k); }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-dtp], .pe-page [data-pid]"); if (!b) return; e.preventDefault(); e.stopPropagation(); dtPerson(b.dataset.dtp || b.dataset.pid); }, true);

  /* ---------- motion: things rise in gently as they come into view, everywhere ---------- */
  const RV = ".mx-page .mx-t, .mx-page .mx-ro, .sx-page .sx-tile, .pe-page .pe button, .pe-page .fc, .pe-page .pcd, .vw-wall .vw-t, .vw-col .vw-t, .mh-rv";
  const rvIO = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const el = e.target; rvIO.unobserve(el); el.classList.add("in");
    setTimeout(() => el.classList.remove("rv", "in"), 900 + (+el.style.getPropertyValue("--rd").replace("ms", "") || 0)); }), { threshold: .12 });
  const rvAll = (pg) => { let n = 0; $$(RV, pg).forEach((el) => { const r = el.getBoundingClientRect(); el.classList.add("rv"); el.style.setProperty("--rd", (r.top < innerHeight ? Math.min(n++, 12) * 45 : (n++ % 4) * 45) + "ms"); rvIO.observe(el); }); };
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1 && n.classList.contains("page")) requestAnimationFrame(() => rvAll(n)); }))).observe($("#main"), { childList: true });

  /* ---------- the main home: six full-screen openings ---------- */
  const mhFilm = (id) => M[id] && M[id].type === "video" ? M[id] : null;
  const pFilms = vwAll().product;
  const MHS = [
    { k: "production", l: "Production", d: "Sampling, fabric store, cutting, sewing, finishing and packing.", n: `${inSec("production").length} topics · ${secMedia("production").length} photos & films`, im: cover(D.sewing), f: mhFilm("sewing-14") || mhFilm("cutting-17") },
    { k: "office", l: OFFICE.short, d: "Office, showroom, materials, prints and trims.", n: `${inSec("office").length} topics · ${secMedia("office").length} photos & films`, im: cover(D.showroom), f: mhFilm("offices-10") },
    { k: "people", l: "People", d: "The team behind day-to-day production.", n: `${PEOPLE.length} people`, im: M[(PEOPLE.find((p) => p.id === "mike") || PEOPLE[0]).photo], f: null, faces: true },
    { k: "collection", l: "Product", d: `${PRODUCTS.length} cut & sew styles for women and men.`, n: `${PRODUCTS.length} styles · ${CATS.length} categories`, im: { src: (pFilms[0] || {}).poster || PRODUCTS[0].src }, f: pFilms[0] ? { src: pFilms[0].src, poster: pFilms[0].poster } : null },
    { k: "explore", l: "Explore", d: "Every film, from the garments to the factory floor.", n: `${vwAll().all.length} films`, im: { src: (pFilms[3] || pFilms[0] || {}).poster }, f: pFilms[3] ? { src: pFilms[3].src, poster: pFilms[3].poster } : null }];
  const mhBg = (x, auto = true) => x.f ? `<video muted loop playsinline${auto ? " autoplay" : ""} preload="${auto ? "auto" : "none"}" poster="${x.f.poster || x.im.src}" ${auto ? "src" : "data-src"}="${x.f.src}"></video>` : `<img src="${x.im.src}" alt="" decoding="async">`;
  const mhLine = `Cut &amp; sew knitwear from Bağcılar, Istanbul — garment production since 1985.`;
  const mhPlay = (el, on) => { const v = el && $("video", el); if (!v) return; if (on) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); };

  const MHL = [
    ["film", "Film", "One film behind everything, moving from part to part; the five parts along the bottom", () => `<section class="mh-film"><div class="mh-fbg">${MHS.map((x, i) => `<div class="mh-fl${i ? "" : " on"}" data-i="${i}">${mhBg(x, !i)}</div>`).join("")}</div>
        <div class="mh-ft mh-in"><span class="mh-eb">Istanbul Tekstil · since 1985</span><h1>Made under<br>one roof.</h1><p>${mhLine}</p></div>
        <nav class="mh-fn">${MHS.map((x, i) => `<button type="button" data-go="#/${x.k}" data-mi="${i}" class="${i ? "" : "on"}"><i><b></b></i><small>${pad2(i + 1)}</small><span>${x.l}</span><em>${x.n}</em></button>`).join("")}</nav></section>`,
      (pg) => { const L = $$(".mh-fl", pg), B = $$("[data-mi]", pg); let k = 0, t0 = performance.now(), hold = false; const DUR = 7000;
        const to = (n) => { k = (n + L.length) % L.length; t0 = performance.now(); L.forEach((l, i) => { l.classList.toggle("on", i === k); mhPlay(l, i === k); }); B.forEach((b, i) => { b.classList.toggle("on", i === k); $("b", b).style.transform = "scaleX(0)"; }); };
        B.forEach((b, i) => { b.addEventListener("pointerenter", () => { hold = true; to(i); }); b.addEventListener("pointerleave", () => { hold = false; t0 = performance.now(); }); });
        const tick = (t) => { if (!pg.isConnected) return; if (!hold && !document.hidden) { const p = (t - t0) / DUR; $("b", B[k]).style.transform = `scaleX(${Math.min(1, p)})`; if (p >= 1) to(k + 1); } requestAnimationFrame(tick); }; requestAnimationFrame(tick); }],
  ];
  function mhFaces(n) { return `<span class="mh-faces">${PEOPLE.filter((p) => p.photo).slice(0, n).map((p) => `<img src="${M[p.photo].src}" alt="" loading="lazy">`).join("")}</span>`; }
  function mhTiles(n) { const A = [...secMedia("production"), ...secMedia("office")].filter((x) => x.m.type !== "video").map((x) => x.m), Pp = PEOPLE.filter((p) => p.photo).map((p) => M[p.photo]), V = pFilms.map((x) => ({ src: x.poster }));
    const out = []; for (let i = 0; out.length < n && i < 400; i++) { const src = [A, V, A, Pp, A, V][i % 6]; const m = src[(i * 7 + Math.floor(i / 6)) % src.length]; if (m && !out.includes(m)) out.push(m); } return out; }

  const mhCur = () => MHL.some((x) => x[0] === S.L.mh) ? S.L.mh : "film";
  P.home = () => { const v = MHL.find((x) => x[0] === mhCur()); const pg = page(v[3](), "mh-page mhp-" + v[0]); requestAnimationFrame(() => { v[4] && v[4](pg); pg.classList.add("mh-on"); }); return pg; };
  function mhSheet() { const cur = mhCur();
    sheet({ title: "Home", body: `<section class="hs-g"><h3>Opening</h3><div class="los">${MHL.map(([k, nm, d], i) => `<button type="button" class="lo${k === cur ? " on" : ""}" data-mhl="${k}" aria-pressed="${k === cur}"><b>${pad2(i + 1)} · ${esc(nm)}</b><small>${esc(d)}</small></button>`).join("")}</div></section>`
        + `<section class="hs-g"><h3>Display</h3><button type="button" class="hs-sw${!NAV_OFF.on ? " on" : ""}" data-hs="nav" aria-pressed="${!NAV_OFF.on}"><span><b>Menu</b><small>Off: the cutandsold mark, top left, brings it back</small></span><i aria-hidden="true"></i></button></section>`,
      onClick: (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.mhl) { closeSheet(); if (S.L.mh !== b.dataset.mhl) { S.L.mh = b.dataset.mhl; save(); route(); } return; }
        if (b.dataset.hs === "nav") { NAV_OFF.on = !NAV_OFF.on; navMode(); renderNav(parse()); b.classList.toggle("on", !NAV_OFF.on); b.setAttribute("aria-pressed", !NAV_OFF.on); } } }); }
  const mhsOn = () => root.classList.toggle("mhs-on", parse().name === "home");
  addEventListener("hashchange", () => requestAnimationFrame(mhsOn)); requestAnimationFrame(mhsOn);
  /* the layout button in a Production or Offices sub-page header opens the same sheet as the corner button */
  document.addEventListener("click", (e) => { if (e.target.closest("[data-sxlay]")) sxSheet(); });
