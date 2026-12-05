  /* =================== Home layouts 02–04: three different pages after the same opening ===================
     02 Index  — type first: giant names, a picture follows the pointer; categories and collections as numbered
                 lists; Featured runs past as a slow ribbon.
     03 Atlas  — one dark board of everything at once: both departments, every category and collection,
                 tiles of different sizes; tabs at the top sort the board.
     04 Reel   — the page turns sideways into chapters: Menswear, Womenswear, Categories, Collections, with
                 a chapter name and a progress line. */
  const hxPick = (L, n) => { const f = (PICK.feat || []).map((id) => PR[id]).filter((p) => p && L.includes(p)); return [...f, ...L.filter((p) => !f.includes(p) && p.src)].slice(0, n); };
  const hxSx = (L) => [["Mens", "Men"], ["Womens", "Women"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");
  const hxCats = () => [...hubItems("categories")].sort((a, b) => b.L.length - a.L.length);
  const hxCols = () => hubItems("collections");
  const hxN = (i) => String(i + 1).padStart(2, "0");
  /* a stack of pictures that take turns (the home cycler turns any [data-cy] stack) */
  const hxStack = (srcs, cls) => `<span class="hx2-m ${cls || ""}" data-cy>${srcs.map((s, i) => `<img class="${i ? "" : "on"}" ${i ? "data-src" : "src"}="${s}" alt="" decoding="async">`).join("")}</span>`;

  /* ---------- 02 Index ---------- */
  const hxType = () => { const G = groups(), C = hxCats(), K = hxCols();
    const dep = G.map((x, i) => `<button type="button" class="ty-d" data-go="#/hub/${x.g}" data-pv="${hxPick(x.L, 6).map((p) => p.src).join("|")}"><i>${hxN(i)}</i><b>${x.t}</b><small>${x.n} styles</small></button>`).join("");
    const row = (x, i, srcs, sub) => `<li><button type="button" data-go="${x.h}" data-pv="${srcs.join("|")}"><i>${hxN(i)}</i><b>${esc(x.t)}</b><em>${esc(sub)}</em><small>${x.L.length}</small><span class="ty-th"><img src="${srcs[0]}" alt="" loading="lazy"></span></button></li>`;
    const F = hxPick(PRODUCTS, 14);
    return `<section class="ty" data-ty>
      <div class="ty-ds" id="l1-gen">${dep}</div>
      <section class="ty-s" id="l1-cats"><header class="ty-h"><h2><button type="button" data-go="#/hub/categories">Categories</button></h2><p>${C.length} categories across menswear and womenswear.</p></header>
        <ol class="ty-l">${C.map((x, i) => row(x, i, facesOf(x, 4).map((p) => p.src), hxSx(x.L))).join("")}</ol></section>
      <section class="ty-s" id="l1-cols"><header class="ty-h"><h2><button type="button" data-go="#/hub/collections">Collections</button></h2><p>${K.length} collections of prints, textures, washes and details.</p></header>
        <ol class="ty-l">${K.map((x, i) => row(x, i, bFrames(x).map((f) => f.src).slice(0, 4), x.sub || "")).join("")}</ol></section>
      <section class="ty-s ty-fs"><header class="ty-h"><h2>Featured</h2><p>A few of the styles, passing by.</p></header>
        <div class="ty-rb"><div class="ty-rt">${[...F, ...F].map((p) => `<button type="button" data-go="#/product/${p.id}/all" style="--c:${p.color}" aria-label="${esc(p.name)}"><img src="${p.src}" alt="" loading="lazy"><small>${esc(p.name)}</small></button>`).join("")}</div></div></section>
      <div class="ty-pv" aria-hidden="true"><img alt=""></div></section>`; };
  function wireType(pg, sig) {
    const pv = $(".ty-pv", pg), im = pv && $("img", pv); if (!pv || !matchMedia("(pointer: fine)").matches) return;
    let L = [], k = 0, t = 0, x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => { cx += (x - cx) * .16; cy += (y - cy) * .16; pv.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`; raf = Math.abs(x - cx) + Math.abs(y - cy) > .3 ? requestAnimationFrame(loop) : 0; };
    const show = (b) => { clearInterval(t); if (!b) { pv.classList.remove("on"); return; } L = b.dataset.pv.split("|").filter(Boolean); k = 0; im.src = L[0]; pv.classList.add("on"); pv.classList.toggle("big", b.classList.contains("ty-d"));
      if (L.length > 1 && !SRM) t = setInterval(() => { k = (k + 1) % L.length; im.src = L[k]; }, 650); };
    pg.addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); }, { signal: sig, passive: true });
    $$("[data-pv]", pg).forEach((b) => { b.addEventListener("pointerenter", () => { if (!pv.classList.contains("on")) { cx = x; cy = y; } show(b); }, { signal: sig }); b.addEventListener("pointerleave", () => show(null), { signal: sig }); });
    sig.addEventListener("abort", () => clearInterval(t)); }

  /* ---------- 03 Atlas ---------- */
  const hxAtlas = () => { const G = groups(), C = hxCats(), K = hxCols().filter((x) => x.h !== "#/set/all"), T = [];
    G.forEach((x) => T.push({ k: "dep " + x.g, s: "big", h: `#/hub/${x.g}`, t: x.t, n: `${x.n} styles`, m: hxStack(hxPick(x.L, 6).map((p) => p.src), "fl"), c: x.L[0].color }));
    const cat = (x) => ({ k: "cat " + x.L.map((p) => p.group === "Mens" ? "men" : "women").filter((v, i, a) => a.indexOf(v) === i).join(" "), s: "", h: x.h, t: x.t, n: `${hxSx(x.L)} · ${x.L.length}`, m: hxStack(facesOf(x, 3).map((p) => p.src), "fl"), c: facesOf(x, 1)[0].color });
    const col = (x, i) => ({ k: "col", s: i % 3 === 0 ? "wide" : i % 3 === 1 ? "tall" : "", h: x.h, t: x.t, n: `${x.L.length} styles`, m: hxStack(bFrames(x).map((f) => f.src).slice(0, 4), "dt") });
    /* weave the kinds together so the board reads as one mix */
    const cs = C.map(cat), ks = K.map(col); let a = 0, b = 0;
    while (a < cs.length || b < ks.length) { if (a < cs.length) T.push(cs[a++]); if (a < cs.length) T.push(cs[a++]); if (b < ks.length) T.push(ks[b++]); }
    T.push({ k: "dep cat col men women", s: "", h: "#/set/all", t: "All styles", n: `${PRODUCTS.length} styles`, m: `<span class="hx2-m atl-plus">${ico("plus")}</span>` });
    const tabs = [["all", "Everything"], ["men", "Menswear"], ["women", "Womenswear"], ["cat", "Categories"], ["col", "Collections"]];
    return `<section class="atl" data-at id="l1-gen"><header class="atl-h"><h2>The catalogue</h2><nav class="atl-tabs">${tabs.map(([k, t], i) => `<button type="button" data-atk="${k}" class="${i ? "" : "on"}">${t}</button>`).join("")}</nav></header>
      <div class="atl-g">${T.map((x, i) => `<button type="button" class="atl-t ${x.s} ${x.k}" data-go="${x.h}" style="--c:${x.c || "#333"};--i:${i % 12}">${x.m}<span class="atl-c"><b>${esc(x.t)}</b><small>${esc(x.n)}</small></span></button>`).join("")}</div></section>`; };
  function wireAtlas(pg, sig) {
    const at = $("[data-at]", pg); if (!at) return;
    at.addEventListener("click", (e) => { const b = e.target.closest("[data-atk]"); if (!b) return; const k = b.dataset.atk;
      $$("[data-atk]", at).forEach((x) => x.classList.toggle("on", x === b));
      $$(".atl-t", at).forEach((t, i) => { const on = k === "all" || t.classList.contains(k); t.classList.toggle("off", !on); if (on && !SRM) t.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: (i % 12) * 25, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }); });
      at.scrollIntoView({ behavior: SRM ? "auto" : "smooth" }); }, { signal: sig }); }

  /* ---------- 04 Reel ---------- */
  const hxReel = () => { const G = groups(), C = hxCats(), K = hxCols();
    const dep = (x, i) => { const L = hxPick(x.L, 6); return `<section class="rl-p rl-dep" data-ch="${x.t}" style="--c:${L[0].color}"><div class="rl-dm">${hxStack(L.map((p) => p.src), "fl")}</div>
      <div class="rl-dt"><i>${hxN(i)}</i><h2>${x.t}</h2><p>${x.n} styles</p><button type="button" class="gn-b" data-go="#/hub/${x.g}">View ${x.t.toLowerCase()} ${ico("arrow")}</button></div></section>`; };
    const title = (t, n, h, s) => `<section class="rl-p rl-ti" data-ch="${t}"><i>${n}</i><h2><button type="button" data-go="${h}">${t}</button></h2><p>${s}</p></section>`;
    return `<section class="rl" data-rl id="l1-gen"><div class="rl-pin"><div class="rl-tr">${G.map(dep).join("")}
      ${title("Categories", "03", "#/hub/categories", `${C.length} categories across menswear and womenswear.`)}${C.map((x, i) => { const p = facesOf(x, 1)[0];
        return `<button type="button" class="rl-p rl-c" data-ch="Categories" data-go="${x.h}" style="--c:${p.color}"><span class="rl-cm"><img src="${p.src}" alt="" loading="lazy"></span><span class="rl-cc"><i>${hxN(i)}</i><b>${esc(x.t)}</b><small>${hxSx(x.L)} · ${x.L.length} styles</small></span></button>`; }).join("")}
      ${title("Collections", "04", "#/hub/collections", `${K.length} collections of prints, textures, washes and details.`)}${K.map((x, i) => `<button type="button" class="rl-p rl-k" data-ch="Collections" data-go="${x.h}">${hxStack(bFrames(x).map((f) => f.src).slice(0, 4), "dt")}<span class="rl-kc"><i>${hxN(i)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`).join("")}
      <section class="rl-p rl-end" data-ch="All styles"><h2><button type="button" data-go="#/set/all">All ${PRODUCTS.length} styles ${ico("arrow")}</button></h2></section>
      </div><div class="rl-ui"><span class="rl-ch"></span><span class="rl-bar"><i></i></span></div></div></section>`; };
  function wireReel(pg, sig) {
    const rl = $("[data-rl]", pg); if (!rl) return; const tr = $(".rl-tr", rl), bar = $(".rl-bar i", rl), ch = $(".rl-ch", rl), P0 = $$("[data-ch]", tr); let tv = 0, last = "";
    const size = () => { const vh = pg.clientHeight; tv = Math.max(0, tr.scrollWidth - pg.clientWidth); rl.style.height = `${tv + vh}px`; };
    const run = () => { const top = pg.getBoundingClientRect().top, r = rl.getBoundingClientRect(), p = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, tv))), x = p * tv;
      tr.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`; bar.style.transform = `scaleX(${p.toFixed(4)})`;
      const mid = x + pg.clientWidth * .5, cur = P0.find((e) => e.offsetLeft <= mid && e.offsetLeft + e.offsetWidth > mid); const c = cur ? cur.dataset.ch : "";
      if (c !== last) { last = c; ch.textContent = c; } rl.classList.toggle("in", r.top <= top + 2 && r.bottom >= top + pg.clientHeight - 2); };
    size(); run(); let raf = 0;
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; run(); }); }, { passive: true, signal: sig });
    addEventListener("resize", () => { size(); run(); }, { signal: sig });
    $$("img", tr).forEach((i) => i.addEventListener("load", () => { size(); run(); }, { once: true, signal: sig })); }
