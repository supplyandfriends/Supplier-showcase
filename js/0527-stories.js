  /* =================== Product home: Stories (default) ===================
     Short garment films play behind each story, one after another. Categories and collections are shown as one set each.
     Motion stays quiet: things fade and rise in as they arrive; the garments themselves never turn or spin. */
  LAYOUTS.prodHome = [["stories", "Stories", "Garment films as stories, then categories and collections as one set each"], ["duo", "Duo", "Menswear and womenswear side by side, then categories and collections"]];
  const SRM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vidsOf = (L) => L.flatMap((p) => (p.shots || []).filter((s) => s.type === "video").slice(0, 1).map((s) => ({ p, s })));
  const ALLV = vidsOf(PRODUCTS);
  const stVid = (v, on) => `<video class="sto-v${on ? " on" : ""}" muted playsinline preload="${on ? "auto" : "none"}" poster="${v.s.poster}" src="${v.s.src}"></video>`;
  /* one story: up to five films, a bar for each */
  const story = (h, label, sub, V, cls = "", i = 0) => { const L = V.slice(0, 5);
    return `<button type="button" class="sto ${cls} rv" style="--i:${i}" data-go="${h}" data-sto aria-label="${esc(label)}, ${esc(sub)}">
      <span class="sto-m">${L.length ? L.map((v, k) => stVid(v, !k)).join("") : ""}</span>
      ${L.length > 1 ? `<span class="sto-bars">${L.map((_, k) => `<i${k ? "" : ' class="on"'}><b></b></i>`).join("")}</span>` : ""}
      <span class="sto-t"><b>${esc(label)}</b><small>${esc(sub)}</small></span></button>`; };
  const catLead = (c) => { const L = PRODUCTS.filter((p) => p.cat === c); return { n: L.length, p: L.find((p) => (PICK.feat || []).includes(p.id)) || L[0] }; };
  const stCats = () => `<div class="st-cats">${CATS.map((c, i) => { const { n, p } = catLead(c);
    return `<button type="button" class="stc rv" style="--i:${i % 7}" data-go="#/set/cat-${slug(c)}" aria-label="${esc(c)}, ${n} styles"><span class="stc-m"><img src="${p.thumb || p.src}" alt="" loading="lazy"></span><span class="stc-t"><b>${esc(c)}</b><small>${n}</small></span></button>`; }).join("")}</div>`;
  /* each story gets its own films, so no two stories open on the same garment */
  const fresh = (used, V, n) => { const L = V.filter((v) => !used.has(v.p.id)).slice(0, n); L.forEach((v) => used.add(v.p.id)); return L.length ? L : V.slice(0, 1); };
  const stCols = (used) => `<div class="st-cols">${colItems().map((c, i) => { const id = c.h.replace("#/set/", ""), L = setOf(id).list;
    return story(c.h, c.label, `${c.n} styles`, fresh(used, vidsOf(L), 4), "sto-col", i); }).join("")}</div>`;
  const stHead = (t, sub, more = "") => `<div class="st-h rv"><h2>${t}</h2>${sub ? `<small>${sub}</small>` : ""}${more}</div>`;
  const stories = () => {
    const used = new Set(), men = fresh(used, vidsOf(setOf("men").list), 5), wom = fresh(used, vidsOf(setOf("women").list), 5);
    return page(`<div class="st-in">
      <button class="ib st-lay" type="button" data-stlay aria-label="Home layout" title="Layout">${ico("layout")}</button>
      <header class="st-top rv"><h1>${HTITLE}</h1>${heroOwn()}</header>
      <section class="st-hero">${story("#/set/men", "Menswear", `${setOf("men").list.length} styles`, men, "sto-big", 0)}${story("#/set/women", "Womenswear", `${setOf("women").list.length} styles`, wom, "sto-big", 1)}</section>
      <section class="st-sec">${stHead("Categories", `${CATS.length} categories · ${PRODUCTS.length} styles`, `<button class="st-all" type="button" data-go="#/set/all">All styles ${ico("arrow")}</button>`)}${stCats()}</section>
      <section class="st-sec">${stHead("Collections", "")}${stCols(used)}</section>
      <section class="st-sec">${stHead("Up close", `${ALLV.length} garment films`)}<div class="st-rail">${ALLV.map((v, i) => `<button type="button" class="stv rv" style="--i:${i % 6}" data-go="#/product/${v.p.id}/all" aria-label="${esc(v.p.name)}"><span class="stv-m">${stVid(v, false)}</span><span class="stv-t">${esc(v.p.name)}</span></button>`).join("")}</div></section>
    </div>`, "st"); };

  let stAC = null;
  function storiesWire(pg) {
    if (stAC) stAC.abort(); stAC = new AbortController(); const sig = stAC.signal;
    /* arrive: fade and rise once, as each piece comes into view */
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -6% 0px" });
    $$(".rv", pg).forEach((el) => rio.observe(el));
    /* stories: only those on screen play; each film plays once, then the next one fades in */
    const DUR = 6000, timers = new Map();
    const playOne = (v) => { if (SRM || !v) return; if (v.preload !== "auto") v.preload = "auto"; v.currentTime = 0; const p = v.play(); if (p) p.catch(() => {}); };
    const start = (st) => { const vs = $$(".sto-v", st), bars = $$(".sto-bars i", st); if (!vs.length) return; let k = Math.max(0, vs.findIndex((v) => v.classList.contains("on")));
      const show = () => { vs.forEach((v, j) => { v.classList.toggle("on", j === k); if (j !== k) v.pause(); }); bars.forEach((b, j) => { b.classList.toggle("on", j === k); b.classList.toggle("done", j < k); }); playOne(vs[k]);
        if (vs[k + 1] || vs.length > 1) { const nx = vs[(k + 1) % vs.length]; if (nx.preload !== "auto") nx.preload = "auto"; } };
      show(); if (vs.length > 1 && !SRM) timers.set(st, setInterval(() => { k = (k + 1) % vs.length; show(); }, DUR)); };
    const stop = (st) => { clearInterval(timers.get(st)); timers.delete(st); $$(".sto-v", st).forEach((v) => v.pause()); };
    const sio = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? (timers.has(e.target) || start(e.target)) : stop(e.target)), { root: pg, threshold: .35 });
    $$("[data-sto]", pg).forEach((s) => sio.observe(s));
    /* up close: films play while they are on screen */
    const vio = new IntersectionObserver((es) => es.forEach((e) => { const v = $("video", e.target); if (!v) return; if (e.isIntersecting) { v.loop = true; playOne(v); } else v.pause(); }), { root: pg, threshold: .5 });
    $$(".stv", pg).forEach((s) => vio.observe(s));
    const end = () => { if (pg.isConnected) return; [rio, sio, vio].forEach((o) => o.disconnect()); timers.forEach((t) => clearInterval(t)); stAC.abort(); };
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); end(); } }).observe($("#main"), { childList: true });
    pg.addEventListener("click", (e) => { if (!e.target.closest("[data-stlay]")) return; e.stopPropagation(); homeSheet(); }, { capture: true, signal: sig }); }

  function homeSheet() {
    sheet({ title: "Home layout", body: `<div class="los">${LAYOUTS.prodHome.map(([k, nm, d]) => `<button type="button" class="lo${k === curHome() ? " on" : ""}" data-hl="${k}" aria-pressed="${k === curHome()}"><b>${esc(nm)}</b><small>${esc(d)}</small></button>`).join("")}</div>`,
      onClick: (ev) => { const o = ev.target.closest("[data-hl]"); if (!o) return; S.L.prodHome = o.dataset.hl; save(); closeSheet(); route(); } }); }
  const curHome = () => LAYOUTS.prodHome.some((x) => x[0] === S.L.prodHome) ? S.L.prodHome : "stories";

  const duoCollection = P.collection;
  P.collection = (r) => { if (curHome() !== "stories") return duoCollection(r);
    const pg = stories(); requestAnimationFrame(() => storiesWire(pg)); return pg; };
