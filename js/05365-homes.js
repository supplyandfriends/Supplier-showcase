  /* =================== Home layouts 02–05 ===================
     02 Index — giant department names (a picture follows the pointer); categories fall into place as you scroll;
                collections one at a time, full screen, name large; Featured as a full-screen masonry wall.
     03 Words — the opening is four huge words with pictures running inside the letters, the supplier top left,
                the owner top right; then every kind of card flowing in mirrored columns.
     04 Stack — Menswear, Womenswear, Categories, Collections as large cards that stack over each other.
    */
  const hxPick = (L, n) => { const f = (PICK.feat || []).map((id) => PR[id]).filter((p) => p && L.includes(p)); return [...f, ...L.filter((p) => !f.includes(p) && p.src)].slice(0, n); };
  const hxSx = (L) => [["Mens", "Men"], ["Womens", "Women"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");
  const hxCats = () => [...hubItems("categories")].sort((a, b) => b.L.length - a.L.length);
  const hxCols = () => hubItems("collections");
  const hxN = (i) => String(i + 1).padStart(2, "0");
  const hxRnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const hxDet = (L, n) => { const out = []; for (const p of L) { const d = stillsOf(p); if (d.length) out.push(d[0].src); if (out.length >= n) break; } return out; };
  /* collection close-ups only (no flat-lays) */
  const hxCD = (x) => { const F = bFrames(x).filter((f) => !f.z); return F.length ? F : bFrames(x); };
  /* a stack of pictures that take turns (the home cycler turns any [data-cy] stack) */
  const hxStack = (srcs, cls) => `<span class="hx2-m ${cls || ""}" data-cy>${srcs.map((s, i) => `<img class="${i ? "" : "on"}" ${i ? "data-src" : "src"}="${s}" alt="" decoding="async">`).join("")}</span>`;
  const hxProg = (pg, el) => { const top = pg.getBoundingClientRect().top, r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (top - r.top) / Math.max(1, el.offsetHeight - pg.clientHeight))); };
  const hxOnScroll = (pg, sig, fn) => { let raf = 0; const go = () => { raf = 0; fn(); }; pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(go); }, { passive: true, signal: sig }); addEventListener("resize", fn, { signal: sig }); fn(); };

  /* ---------- 02 Index ---------- */
  const hxType = () => { const G = groups(), C = hxCats(), K = hxCols();
    const dep = G.map((x, i) => `<button type="button" class="ty-d" data-go="#/hub/${x.g}" data-pv="${hxPick(x.L, 6).map((p) => p.src).join("|")}"><i>${hxN(i)}</i><b>${x.t}</b><small>${x.n} styles</small></button>`).join("");
    /* categories: scattered at first, they fall into a neat grid as you scroll */
    const cc = C.map((x) => { const p = facesOf(x, 1)[0];
      return `<button type="button" class="ty-cc" data-go="${x.h}" style="--c:${p.color}"><span class="ty-ccm"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span><span class="ty-cct"><b>${esc(x.t)}</b><small>${hxSx(x.L)} · ${x.L.length} styles</small></span></button>`; }).join("");
    /* collections: one at a time, full screen, the name large; the picture and the words change as you scroll */
    const kb = K.map((x, i) => `<img class="${i ? "" : "on"}" ${i ? "data-src" : "src"}="${hxCD(x)[0].src}" alt="" decoding="async">`).join("");
    const kt = K.map((x, i) => `<button type="button" class="ty-kx${i ? "" : " on"}" data-go="${x.h}"><i>${hxN(i)} / ${String(K.length).padStart(2, "0")}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small></button>`).join("");
    return `<section class="ty" data-ty>
      <div class="ty-ds" id="l1-gen">${dep}</div>
      <section class="ty-cs" id="l1-cats" data-tyc><div class="ty-cp"><header class="ty-ch"><h2><button type="button" data-go="#/hub/categories">Categories</button></h2><p>${C.length} categories across menswear and womenswear.</p></header>
        <div class="ty-cg">${cc}</div></div></section>
      <section class="ty-k" id="l1-cols" data-tyk style="--n:${K.length}"><div class="ty-kp"><div class="ty-kb">${kb}</div><span class="ty-kl"><button type="button" data-go="#/hub/collections">Collections</button></span><div class="ty-kt">${kt}</div><span class="ty-kbar"><i></i></span></div></section>
      <div class="ty-pv" aria-hidden="true"><img alt=""></div></section>`; };
  function wireType(pg, sig) {
    const pv = $(".ty-pv", pg), im = pv && $("img", pv);
    if (pv && matchMedia("(pointer: fine)").matches) { let L = [], k = 0, t = 0, x = 0, y = 0, cx = 0, cy = 0, raf = 0;
      const loop = () => { cx += (x - cx) * .16; cy += (y - cy) * .16; pv.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`; raf = Math.abs(x - cx) + Math.abs(y - cy) > .3 ? requestAnimationFrame(loop) : 0; };
      const show = (b) => { clearInterval(t); if (!b) { pv.classList.remove("on"); return; } L = b.dataset.pv.split("|").filter(Boolean); k = 0; im.src = L[0]; pv.classList.add("on");
        if (L.length > 1 && !SRM) t = setInterval(() => { k = (k + 1) % L.length; im.src = L[k]; }, 650); };
      pg.addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); }, { signal: sig, passive: true });
      $$("[data-pv]", pg).forEach((b) => { b.addEventListener("pointerenter", () => { if (!pv.classList.contains("on")) { cx = x; cy = y; } show(b); }, { signal: sig }); b.addEventListener("pointerleave", () => show(null), { signal: sig }); });
      sig.addEventListener("abort", () => clearInterval(t)); }
    const cs = $("[data-tyc]", pg), tk = $("[data-tyk]", pg), kb = tk ? $$(".ty-kb img", tk) : [], kt = tk ? $$(".ty-kx", tk) : [], bar = tk && $(".ty-kbar i", tk); let ki = 0;
    /* categories start spread evenly apart, each pushed out from the centre of the grid, and close up into it as you scroll */
    const spread = () => { if (!cs) return; const g = $(".ty-cg", cs), W = g.offsetWidth, H = g.offsetHeight;
      $$(".ty-cc", g).forEach((c) => { const dx = c.offsetLeft + c.offsetWidth / 2 - W / 2, dy = c.offsetTop + c.offsetHeight / 2 - H / 2; c.style.setProperty("--dx", `${(dx * .28).toFixed(1)}px`); c.style.setProperty("--dy", `${(dy * .45).toFixed(1)}px`); }); };
    spread(); addEventListener("resize", spread, { signal: sig });
    hxOnScroll(pg, sig, () => {
      if (cs) { const p = SRM ? 1 : hxProg(pg, cs), e = 1 - Math.pow(1 - Math.min(1, p / .7), 3); cs.style.setProperty("--p", e.toFixed(4)); }
      if (tk && kt.length) { const p = hxProg(pg, tk), i = Math.min(kt.length - 1, Math.floor(p * kt.length * .999)); bar.style.transform = `scaleX(${p.toFixed(4)})`;
        if (i !== ki) { ki = i; kt.forEach((b, j) => { b.classList.toggle("on", j === i); b.classList.toggle("up", j < i); }); kb.forEach((m, j) => m.classList.toggle("on", j === i)); tk.style.setProperty("--ki", i); }
        [i, i + 1].forEach((j) => { const m = kb[j]; if (m && m.dataset.src) { m.src = m.dataset.src; m.removeAttribute("data-src"); } }); } }); }

  /* ---------- 03 Words ---------- */
  const hxWHero = () => { const G = groups(), C = hxCats(), K = hxCols().filter((x) => x.h !== "#/set/all");
    const E = [...G.map((x) => ({ g: x.g, t: x.t, h: `#/hub/${x.g}`, n: `${x.n} styles`, S: hxDet(hxPick(x.L, 12), 5) })),
      { g: "cats", t: "Categories", h: "#/hub/categories", n: `${C.length} categories`, S: hxDet(C.map((x) => facesOf(x, 1)[0]), 5) },
      { g: "cols", t: "Collections", h: "#/hub/collections", n: `${hxCols().length} collections`, S: K.slice(0, 5).map((x) => hxCD(x)[0].src) }];
    l1E = E;
    return `<section class="l1-hero wh" data-l1hero><div class="wh-top"><div class="wh-ab"><b>Istanbul Tekstil</b><p>Cut &amp; sew knitwear from Bağcılar, Istanbul — garment production since 1985.</p></div><div class="wh-ow">${heroOwn()}</div></div>
      <nav class="wh-ws" aria-label="Browse">${E.map((x, i) => `<button type="button" class="wh-w" data-go="${x.h}" style="--i:${i}"><span class="wh-x">${x.S.map((s, k) => `<span class="wh-f${k ? "" : " on"}" style="background-image:url('${s}')">${x.t}</span>`).join("")}</span><small>${x.n}</small></button>`).join("")}</nav>
      <button type="button" class="l1-scroll" data-l1to="gen" aria-label="Scroll down"><span>Scroll</span><i></i></button></section>`; };
  /* every card on one grid, sized by rank: Menswear and Womenswear largest, then the Categories and Collections
     cards, then every single category, collection and film at one small size. Names below the pictures ("out")
     or inside them over a soft shade ("in"). Cards rise in mirrored order, from the outer columns inwards. */
  const hxField = (tx) => { const G = groups(), C = hxCats(), K = hxCols().filter((x) => x.h !== "#/set/all"), V = vidsOf(hxPick(PRODUCTS, 80)).slice(0, 6);
    const card = (k, h, t, s, m, c) => `<button type="button" class="fd-c fd-${k}" data-go="${h}" style="--c:${c || "#2a2a2a"}"><span class="fd-m">${m}</span><span class="fd-t"><b>${esc(t)}</b><small>${esc(s)}</small></span></button>`;
    const big = G.map((x) => card("big", `#/hub/${x.g}`, x.t, `${x.n} styles`, hxStack(hxPick(x.L, 6).map((p) => p.src), "fl"), x.L[0].color)).join("");
    const mc = card("main fd-mc", "#/hub/categories", "Categories", `${C.length} categories`, hxStack(C.slice(4, 9).map((x) => facesOf(x, 1)[0].src), "fl"), C[4].L[0].color);
    const mk = card("main fd-mk fd-dk", "#/hub/collections", "Collections", `${hxCols().length} collections`, hxStack(K.slice(0, 5).map((x) => hxCD(x)[0].src), "dt"));
    const cat = (x) => card("sm", x.h, x.t, `${x.L.length} styles`, hxStack(facesOf(x, 3).map((q) => q.src), "fl"), facesOf(x, 1)[0].color);
    const col = (x) => card("sm fd-dk", x.h, x.t, `${x.L.length} styles`, hxStack(hxCD(x).map((f) => f.src).slice(0, 3), "dt"));
    const vid = (v) => card("sm fd-dk", `#/product/${v.p.id}/all`, v.p.name, "Film", `<span class="hx2-m"><video muted loop playsinline autoplay preload="none" poster="${v.s.poster}" src="${v.s.src}"></video></span>`);
    const Q = [C.map(cat), K.map(col), V.map(vid)], S = []; let a = 0;
    while (Q.some((q) => q.length)) { const q = Q[a++ % 3]; if (q.length) S.push(q.shift()); }
    return `<section class="fd-s fd-${tx}" id="l1-gen"><header class="l1-st"><h2>Everything</h2><p>Menswear, womenswear, every category, every collection and the films.</p></header>
      <div class="fd" data-fd>${big}${mc}${mk}${S.join("")}</div></section>`; };
  function wireWords(pg, sig) {
    const ws = $$(".wh-x", pg);
    if (ws.length && !SRM) { let n = 0; const t = setInterval(() => { const x = ws[n++ % ws.length], F = $$(".wh-f", x); if (F.length < 2) return; const at = F.findIndex((f) => f.classList.contains("on")); F[at].classList.remove("on"); F[(at + 1) % F.length].classList.add("on"); }, 700);
      sig.addEventListener("abort", () => clearInterval(t)); }
    const fd = $("[data-fd]", pg); if (!fd) return; const C = $$(".fd-c", fd);
    /* mirrored delays: a card's delay grows with its distance from the page edge, so each row closes in from both sides */
    const lay = () => { const W = fd.offsetWidth; C.forEach((c) => { const m = c.offsetLeft + c.offsetWidth / 2, d = Math.min(m, W - m) / W; c.style.setProperty("--d", `${Math.round(d * 520)}ms`); }); };
    lay(); addEventListener("resize", lay, { signal: sig });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -6% 0px" });
    C.forEach((c) => io.observe(c)); sig.addEventListener("abort", () => io.disconnect()); }

  /* ---------- 04 Stack ---------- */
  const hxStackL = () => { const G = groups(), C = hxCats(), K = hxCols();
    const dep = (x, i) => { const L = hxPick(x.L, 6); return `<section class="sk-c sk-dep${i ? " sk-r" : ""}" style="--i:${i};--c:${L[0].color}"><div class="sk-in"><div class="sk-t"><i>${hxN(i)}</i><h2>${x.t}</h2><p>${x.n} styles</p><button type="button" class="gn-b" data-go="#/hub/${x.g}">View ${x.t.toLowerCase()} ${ico("arrow")}</button></div><div class="sk-m">${hxStack(L.map((p) => p.src), "fl")}</div></div></section>`; };
    const cats = `<section class="sk-c sk-cat" style="--i:2" id="l1-cats"><div class="sk-in"><div class="sk-t"><i>03</i><h2><button type="button" data-go="#/hub/categories">Categories</button></h2><p>${C.length} categories across menswear and womenswear.</p></div>
      <div class="sk-g">${C.slice(0, 11).map((x) => { const p = facesOf(x, 1)[0]; return `<button type="button" class="sk-ct" data-go="${x.h}" style="--c:${p.color}"><img src="${p.src}" alt="" loading="lazy"><b>${esc(x.t)}</b></button>`; }).join("")}<button type="button" class="sk-ct sk-more" data-go="#/hub/categories"><span class="cg-plus">${ico("plus")}</span><b>All ${C.length}</b></button></div></div></section>`;
    const cols = `<section class="sk-c sk-col" style="--i:3" id="l1-cols"><div class="sk-in"><div class="sk-t"><i>04</i><h2><button type="button" data-go="#/hub/collections">Collections</button></h2><p>${K.length} collections of prints, textures, washes and details.</p></div>
      <div class="sk-g sk-kg">${K.slice(0, 12).map((x) => `<button type="button" class="sk-kt" data-go="${x.h}">${hxStack(hxCD(x).map((f) => f.src).slice(0, 3), "dt")}<b>${esc(x.t)}</b></button>`).join("")}</div></div></section>`;
    return `<section class="sk" id="l1-gen" data-sk>${G.map(dep).join("")}${cats}${cols}</section>`; };
  function wireStack(pg, sig) {
    const sk = $("[data-sk]", pg); if (!sk) return; const C = $$(".sk-c", sk);
    hxOnScroll(pg, sig, () => { C.forEach((c, i) => { const nx = C[i + 1]; if (!nx) return; const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect(), k = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
      c.style.setProperty("--k", k.toFixed(4)); }); }); }
