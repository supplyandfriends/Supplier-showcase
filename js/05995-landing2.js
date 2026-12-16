  /* =================== Main home, Landing (Wave rework) ===================
     Full-screen film, then sections that slide up over the one before it while that one settles back.
     Cards carry only a name and a count: no numbers, no arrows. Text and figures come from the notes and the data. */
  const L2ALL = () => vwAll().all;
  const l2Drift = (tone = "") => `<div class="drift ${tone}" aria-hidden="true"><i class="drift-w"></i><i class="drift-a"></i><i class="drift-b"></i><i class="drift-p"></i></div>`;
  const l2H = (eb, h, go, gol, nav) => `<header class="l2-h mh-rv"><div><span class="l2-eb">${eb}</span><h2>${h}</h2></div><div class="l2-hr">${nav ? `<span class="l2-ar"><button type="button" data-l2p="-1" aria-label="Back">${ico("l")}</button><button type="button" data-l2p="1" aria-label="More">${ico("r")}</button></span>` : ""}${go ? `<button type="button" class="l2-va" data-go="${go}">${gol}</button>` : ""}</div></header>`;
  const l2Img = (src, eager) => src ? `<img src="${src}" alt="" ${eager ? "" : 'loading="lazy" '}decoding="async">` : "";
  const l2Vid = (f, poster) => f ? `<video muted loop playsinline preload="none" poster="${f.poster || poster}" data-src="${f.src}" data-lpv></video>` : l2Img(poster);
  const l2Sec = (cls, inner, bg = "") => `<section class="l2-s ${cls}">${bg}<div class="l2-in">${inner}</div></section>`;

  /* 1. the opening */
  const l2Hero = () => l2Sec("l2-hero", `<div class="l2-hbg">${mhBg(MHS[0])}</div><div class="l2-ht mh-in"><span class="l2-eb">Istanbul Tekstil · since 1985</span><h1>Garments made under one roof, in Istanbul.</h1><p>${mhLine}</p>
    <div class="l2-ctas"><button type="button" class="gd-cta" data-go="#/collection">See the product <i>${ico("arrow")}</i></button><button type="button" class="lp-ghost" data-go="#/production">Go to production</button></div></div>`);

  /* 2. every part, one board */
  const l2Tile = (cls, go, media, t, s) => `<button type="button" class="l2-t ${cls} mh-rv" data-go="${go}">${media}<span class="l2-tc"><b>${t}</b>${s ? `<em>${s}</em>` : ""}</span></button>`;
  const l2Bento = () => { const m = (k) => MHS.find((x) => x.k === k), F = window.FACTS || [];
    return l2Sec("l2-light", `${l2H("Everything in one place", "Find your way around.")}<div class="l2-bento">
      ${l2Tile("k-a", "#/production", l2Vid(m("production").f, m("production").im.src), "Production", m("production").n)}
      ${l2Tile("k-b", "#/office", l2Img(m("office").im.src, 1), OFFICE.short, m("office").n)}
      ${l2Tile("k-c", "#/people", l2Img(PP.mike && PP.mike.photo ? M[PP.mike.photo].src : m("people").im.src), "People", m("people").n)}
      ${l2Tile("k-d l2-gar", "#/collection", `<span class="l2-gg">${PRODUCTS.filter((p) => p.src).slice(0, 3).map((p) => `<img src="${p.src}" alt="" loading="lazy">`).join("")}</span>`, "Product", m("collection").n)}
      ${l2Tile("k-e", "#/explore", l2Vid(m("explore").f, m("explore").im.src), "Explore", m("explore").n)}
      ${F.slice(0, 2).map((f, i) => `<div class="l2-fact k-f${i} mh-rv"><b>${esc(f.v)}</b><small>${esc(f.l)}</small></div>`).join("")}</div>`, l2Drift());
  };

  /* 3. the films: five, large, in one row; the rest are in Explore. No two share a picture. */
  const l2Five = () => { const A = L2ALL(), seen = new Set(), out = []; A.forEach((x, i) => { const k = x.t || x.poster || i; if (out.length < 5 && !seen.has(k)) { seen.add(k); out.push(i); } }); return out; };
  const l2Films = () => l2Sec("l2-light l2-films-s", `${l2H("Films", "Watch it being made.", "#/explore", `All ${L2ALL().length} films`)}<div class="l2-films5">${l2Five().map((i) => vwT(L2ALL()[i], i)).join("")}</div>`, l2Drift());

  /* 4. under one roof: just the name, on a dark band at the foot of each picture */
  const l2Proc = () => { const ids = ["sampling", "fabricstore", "cutting", "sewing", "finishing", "packing"].filter((id) => D[id]);
    return l2Sec("l2-light l2-procs", `${l2H("Under one roof", "From sample to export.", "#/production", "Go to production")}<div class="l2-proc">${ids.map((id, i) => `<button type="button" class="l2-pc mh-rv" style="--rd:${i * 80}ms" data-go="#/production/${id}">${l2Img((cover(D[id]) || {}).src, 1)}<span class="l2-pcc"><b>${esc(D[id].label)}</b></span></button>`).join("")}</div>`, l2Drift("warm"));
  };

  /* 5. the product: one shelf, pictures only, all the same size */
  const l2Product = () => { const L = PRODUCTS.filter((p) => p.src).slice(0, 24);
    return l2Sec("l2-light", `${l2H("The range", "See the product.", "#/collection", `All ${PRODUCTS.length} styles`, true)}<div class="l2-row l2-shelf" data-noscroll-x>${L.map((p) => `<button type="button" class="l2-pi" data-go="#/product/${p.id}/${p.group === "Mens" ? "men" : "women"}" aria-label="${esc(p.name)}"><img src="${p.src}" alt="" decoding="async"></button>`).join("")}</div>`, l2Drift());
  };

  /* 6. where to next: the cards are the buttons */
  const l2End = () => l2Sec("l2-light l2-end", `${l2H("Where to next", "Start browsing.")}<nav class="l2-next">${MHS.map((x) => `<button type="button" class="l2-nc mh-rv" data-go="#/${x.k}">${l2Img(x.im.src, 1)}<span class="l2-tc"><b>${x.l}</b><em>${x.n}</em></span></button>`).join("")}</nav>`, l2Drift("warm"));

  const l2Page = () => `<div class="l2">${l2Hero()}${l2Bento()}${l2Films()}${l2Proc()}${l2Product()}${l2End()}</div>`;

  function l2Wire(pg) {
    const ac = new AbortController(), sig = ac.signal;
    /* films and moving tiles play while they are on screen */
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().then(() => v.closest(".vw-t")?.classList.add("on")).catch(() => {}); } else if (v.src) v.pause(); }), { threshold: .3 });
    $$("video[data-lpv], video[data-vwa]", pg).forEach((v) => io.observe(v));
    pg.addEventListener("click", (e) => { const t = e.target.closest(".l2 .vw-t"); if (t) { vwOpen(L2ALL(), +t.dataset.i); return; }
      const a = e.target.closest("[data-l2p]"); if (a) { const r = $(".l2-row", a.closest(".l2-in")); if (r) r.scrollBy({ left: +a.dataset.l2p * r.clientWidth * .9, behavior: "smooth" }); } }, { signal: sig });
    $$(".l2-row", pg).forEach((r) => { shelfDrag(r); r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.shiftKey) { r.scrollBy({ left: e.deltaY }); e.preventDefault(); } }, { passive: false, signal: sig }); });
    /* each section slides up over the one before; the one underneath settles back a little */
    const S2 = $$(".l2-s", pg);
    const sc = [pg, $("#main")].find((x) => x && /(auto|scroll)/.test(getComputedStyle(x).overflowY)) || pg;
    const fit = () => { const vh = sc.clientHeight; S2.forEach((s) => { s.style.top = Math.min(0, vh - s.offsetHeight) + "px"; }); };
    let raf = 0;
    const tick = () => { raf = 0; const vh = sc.clientHeight;
      S2.forEach((s, i) => { const n = S2[i + 1]; let p = 0; if (n) { const t = n.getBoundingClientRect().top - sc.getBoundingClientRect().top; p = Math.max(0, Math.min(1, (vh - t) / vh)); } s.style.setProperty("--cov", p.toFixed(3)); }); };
    sc.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true, signal: sig });
    /* up-down scrolling always moves the page, wherever the pointer is (the sideways rows and stacked sections never hold it) */
    pg.addEventListener("wheel", (e) => { if (e.shiftKey || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; e.preventDefault(); sc.scrollTop += e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? sc.clientHeight : 1); }, { passive: false, signal: sig });
    addEventListener("resize", () => { fit(); tick(); }, { signal: sig });
    $$("img", pg).forEach((im) => { if (!im.complete) im.addEventListener("load", fit, { once: true, signal: sig }); });
    /* things rise into place as they come on screen */
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { root: sc, threshold: .08 });
    $$(".mh-rv", pg).forEach((el) => rio.observe(el));
    fit(); tick(); setTimeout(fit, 600);
    const mo = new MutationObserver(() => { if (!pg.isConnected) { ac.abort(); io.disconnect(); mo.disconnect(); } }); mo.observe($("#main"), { childList: true });
  }

  { const i = MHL.findIndex((x) => x[0] === "landing"), e = ["landing", "Landing", "Full-screen film; then the parts, the films, sample to export and the product slide up one over another", l2Page, l2Wire];
    if (i >= 0) MHL[i] = e; else MHL.push(e); }
