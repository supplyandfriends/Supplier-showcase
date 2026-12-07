  /* =================== Product home: Layout 01 ===================
     The page slides up over the opening film (curtain). The opening: the line and the owner on the
     left; what we make — Menswear and Womenswear — on the right, each showing a few garments on hover;
     a quiet pointer to what follows. Then every category, the collections, and a wall of garments:
     flat-lays, close-ups and films mixed like a pin board, its columns drifting at slightly different speeds. */
  /* Layout 01 is the only home now, in four mixes of the same parts */
  LAYOUTS.prodHome.splice(0, LAYOUTS.prodHome.length,
    ["l1split", "01 · Split", "Menswear and Womenswear side by side; categories; collections move sideways; Featured rises over them"],
    ["l1type", "02 · Index", "Giant names; categories fall into place; collections one at a time, full screen; a masonry wall to end"],
    ["l1words", "03 · Words", "Four huge words with pictures inside the letters; then every card, names set below the pictures"],
    ["l1wordsin", "04 · Words, names inside", "The same, with the names set inside the cards over a soft shade"],
    ["l1stack", "05 · Stack", "Menswear, Womenswear, Categories and Collections as large cards stacking over each other"],
    ["l1colm", "06 · Columns", "Menswear and Womenswear as two tall columns of garments drifting past; every category on one screen; the collections board"],
    ["l1boards", "07 · Boards", "Three full screens of close-up photographs: the two departments, every category, every collection"],
    ["l1sheet", "08 · Contact sheet", "Every garment on one sheet, no frames; tabs sort it and the garments slide into their new places"]);
  if (!LAYOUTS.prodHome.some((x) => x[0] === S.L.prodHome) || !S.L.l1def) { S.L.prodHome = "l1split"; S.L.l1def = 1; save(); }
  const L1MODE = { l1split: "split", l1type: "type", l1words: "words", l1wordsin: "wordsin", l1stack: "stack", l1colm: "colm", l1boards: "boards", l1sheet: "sheet" };
  /* bodies and wiring added by later files (the variants in 0539) */
  const HXB = {}, HXW = {};
  const deptOf = (L) => [["Mens", "Menswear"], ["Womens", "Womenswear"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");
  const arOf = (w, h, d = .8) => (w && h ? Math.min(1.5, Math.max(.62, w / h)) : d).toFixed(3);

  /* ---------- opening ---------- */
  let l1E = [];
  /* once you scroll past the opening, its four entries sit small at the top centre */
  const l1HNav = () => `<div class="l1-hnw"><nav class="l1-hnav" aria-label="Browse">${l1E.map((x, i) => `<button type="button" data-go="${x.h}" data-hsec="${x.g}" style="--i:${i}">${x.t}</button>`).join("")}</nav></div>`;
  const l1Hero = () => { const G = groups(), used = new Set(), mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3);
    const V = mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5), cats = catSet(), cols = colSet();
    const topC = [...cats].sort((a, b) => b.n - a.n), E = [...G.map((x) => ({ ...x, h: `#/hub/${x.g}`, s: `${x.n} styles` })), { g: "cats", t: "Categories", L: topC.slice(0, 3).map((k) => k.p), h: "#/hub/categories", s: `${cats.length} categories` },
      { g: "cols", t: "Collections", L: EDITS.map((e) => PR[e.show[0]]).filter(Boolean), h: "#/hub/collections", s: `${hubItems("collections").length} collections` }];
    const peek = (x) => { const F = x.g === "cats" || x.g === "cols" ? x.L : (PICK.feat || []).map((id) => PR[id]).filter((p) => p && p.group === (x.g === "men" ? "Mens" : "Womens")), L = [...F, ...x.L.filter((p) => !F.includes(p))].slice(0, 3);
      /* categories and collections show their own names inside the cards; collections show close-up detail shots only */
      if (x.g === "cats") return `<div class="l1-peek pk-n" data-peek="cats" aria-hidden="true">${hxCats().slice(0, 3).map((k, i) => { const p = facesOf(k, 1)[0]; return `<span style="--i:${i};--c:${p.color}"><img src="${tn(p)}" alt="" loading="lazy"><em>${esc(k.t)}</em></span>`; }).join("")}</div>`;
      if (x.g === "cols") return `<div class="l1-peek pk-n pk-d" data-peek="cols" aria-hidden="true">${hxCols().filter((k) => k.h !== "#/set/all").map((k) => ({ k, f: bFrames(k).find((q) => !q.z) })).filter((o) => o.f).slice(0, 3).map((o, i) => `<span style="--i:${i}"><img src="${o.f.src}" alt="" loading="lazy"><em>${esc(o.k.t)}</em></span>`).join("")}</div>`;
      return `<div class="l1-peek" data-peek="${x.g}" aria-hidden="true">${L.map((p, i) => `<span style="--i:${i};--c:${p.color}"><img src="${tn(p)}" alt="" loading="lazy"></span>`).join("")}</div>`; };
    l1E = E;
    return `<section class="l1-hero" data-l1hero><div class="l1-films" aria-hidden="true">${V.map((v, i) => `<video class="${i ? "" : "on"}" muted loop playsinline ${i ? "" : "autoplay"} preload="${i ? "none" : "auto"}" poster="${v.s.poster}" src="${v.s.src}"></video>`).join("")}</div>
      <div class="l1-t">
        <div class="l1-hl"><p>${HTITLE}</p>${heroOwn()}</div>
        <div class="l1-mk"><div class="l1-peeks">${E.map(peek).join("")}</div><span class="l1-mkk">What we make</span>
          <ul class="l1-g">${E.map((x) => `<li><button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul></div>
        <button type="button" class="l1-scroll" data-l1to="gen" aria-label="Scroll down"><span>Scroll</span><i></i></button>
      </div></section>`; };

  const l1Head = (t, n, h) => `<header class="l1-sh lv"><h2>${h ? `<button type="button" data-go="${h}">${t}</button>` : t}</h2>${n != null ? `<small>${n}</small>` : ""}</header>`;
  const l1All = (h, t) => `<footer class="l1-va lv"><button type="button" data-go="${h}">${t} ${ico("arrow")}</button></footer>`;
  /* ---------- top categories and collections: big cards in a sideways track ----------
     Each card turns, in a slow loop, between front views and close-ups of its garments. Six ways to show them. */
  const HCV = [["four", "Four across", "Tall cards, four to the screen, edge to edge"], ["bleed", "Full bleed", "One card fills the screen, edge to edge"], ["wide", "Wide", "Wide cards, the next one peeking in"], ["pair", "Pair", "Two cards side by side"],
    ["tall", "Tall", "Tall portrait cards, several in view"], ["duo", "Duo", "Front view and close-up side by side in one card"], ["cine", "Cinema", "The name large over the picture"]];
  if (!S.L.hcat) S.L.hcat = "four"; if (!S.L.hcol) S.L.hcol = "four";
  const hcFrames = (x) => { const F = []; facesOf(x, 5).forEach((p, i) => { F.push({ src: p.src, f: 1, c: p.color }); const d = stillsOf(p); if (d.length) F.push({ src: d[i % d.length].src, f: 0, c: p.color }); }); return F.slice(0, 8); };
  const hcM = (F, cls = "") => `<span class="hc-m ${cls}" data-cy>${F.map((f, i) => `<img class="${f.f ? "hc-fr" : "hc-dt"}${i ? "" : " on"}" ${i ? "data-src" : "src"}="${f.src}" alt="" decoding="async" style="--c:${f.c}">`).join("")}</span>`;
  const hcCard = (x, i, v, n) => { const F = hcFrames(x), fr = F.filter((f) => f.f), dt = F.filter((f) => !f.f);
    const m = v === "duo" ? hcM(fr, "hc-a") + hcM(dt.length ? dt : fr.slice().reverse(), "hc-b") : hcM(F);
    return `<button type="button" class="hc-c" data-go="${x.h}" style="--i:${i}" aria-label="${esc(x.t)}, ${x.L.length} styles">${m}<span class="hc-no">${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}</span><span class="hc-cap"><b>${esc(x.t)}</b><small>${x.L.length} styles${x.sub ? ` · ${esc(x.sub)}` : ""}</small></span></button>`; };
  /* no title: the small header at the top lights up the section you are in. A quiet + at the end of the
     track, and one in the corner, lead to the whole list. */
  const hcSec = (id, t, h, I, n, v, all) => `<section class="l1-hc hc-v-${v}" id="l1-${id}" data-hc="${id === "cats" ? "cats" : "cols"}" aria-label="${t}">
      <div class="hc-tr" data-noscroll-x>${I.map((x, i) => hcCard(x, i, v, I.length)).join("")}<button type="button" class="hc-c hc-more" data-go="${h}" aria-label="${all}"><span class="hc-plus">${ico("plus")}</span><span class="hc-mt">${all}</span></button></div>
      <button type="button" class="ib hc-sb hc-sp" data-hcs="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="ib hc-sb hc-sx" data-hcs="1" aria-label="Next">${ico("r")}</button>
      <button type="button" class="hc-pl" data-go="${h}" aria-label="${all}" title="${all}">${ico("plus")}</button></section>`;
  /* the ten categories with the most styles */
  const l1Cats = () => { const all = hubItems("categories"), I = [...all].sort((a, b) => b.L.length - a.L.length).slice(0, 10);
    return hcSec("cats", "Top categories", "#/hub/categories", I, `${I.length} of ${all.length}`, S.L.hcat, `View all ${all.length} categories`); };
  const l1Cols = () => { const I = hubItems("collections").filter((x) => x.h !== "#/set/all").sort((a, b) => b.L.length - a.L.length).slice(0, 10); return hcSec("cols", "Collections", "#/hub/collections", I, `${I.length}`, S.L.hcol, "View all collections"); };

  /* ---------- the selected wall: flat-lays, close-ups and films, mixed ---------- */
  const stillsOf = (p) => (p.shots || []).filter((s) => s.type !== "video" && s.src);
  const l1Items = () => { const G0 = gallery(), P0 = [...G0, ...PRODUCTS.filter((p) => !G0.includes(p) && stillsOf(p).length)], F = [], D = [], V = [];
    /* flat-lays; every other one also carries two close-ups it turns to now and then */
    P0.slice(0, 26).forEach((p, i) => F.push({ k: "f", p, ar: arOf(p.w, p.h, .8), alt: i % 2 ? [] : stillsOf(p).slice(-2) }));
    P0.slice(26).concat(P0).forEach((p) => { const d = stillsOf(p); if (d.length && D.length < 16) { const s0 = d[D.length % d.length]; D.push({ k: "d", p, s: s0, ar: arOf(s0.w, s0.h, 1), alt: D.length % 3 ? [] : d.filter((x) => x !== s0).slice(0, 2) }); } });
    const VV = [...vidsOf(P0), ...ALLV.filter((v) => !P0.includes(v.p))]; VV.slice(0, 12).forEach((v) => V.push({ k: "v", p: v.p, s: v.s, ar: arOf(v.s.w, v.s.h, .75) }));
    const pat = "fdfvfdfvdffdvf", out = [], src = { f: F, d: D, v: V }, at = { f: 0, d: 0, v: 0 };
    for (let i = 0; out.length < F.length + D.length + V.length && i < 200; i++) { const k = pat[i % pat.length]; if (at[k] < src[k].length) out.push(src[k][at[k]++]); }
    return out; };
  const l1Item = (it, i) => { const p = it.p, lab = it.k === "f" ? "Flat-lay" : it.k === "d" ? (it.s.label || "Close-up") : "Film";
    const alt = (it.alt || []).map((s) => `<img class="l1-x" data-src="${s.src}" alt="" decoding="async">`).join("");
    const m = it.k === "v" ? `<video muted loop playsinline preload="none" poster="${it.s.poster}" src="${it.s.src}" data-l1v></video>` : `<img class="on" src="${it.k === "f" ? p.src : it.s.src}" alt="" loading="lazy" decoding="async">${alt}`;
    return `<button type="button" class="l1-it l1-it-${it.k} lv" style="--ar:${it.ar};--c:${p.color};--i:${i % 3}" data-go="#/product/${p.id}/all" data-h="${(1 / it.ar).toFixed(3)}" aria-label="${esc(p.name)} — ${esc(lab)}"><span class="l1-m${alt ? " l1-cy" : ""}">${m}</span><span class="l1-cap"><b>${esc(p.name)}</b><small>${esc(lab)}</small></span></button>`; };
  const l1Sel = () => { const L = l1Items();
    return `<section class="l1-sel" id="l1-sel" data-l1sel><header class="l1-st l1-fh"><h2>Featured</h2><p>Flat-lays, close-ups and films from across the catalogue.</p></header><div class="l1-pin"><div class="l1-view"><div class="l1-wall">${L.map(l1Item).join("")}</div></div></div></section>`; };

  /* ---------- after the opening: Menswear, then Womenswear, on one pinned screen. Garments take turns while you
     stay; scrolling on swaps to the other department. Behind them a soft weave drifts slowly. ---------- */
  const l1Gen = () => { const G = groups();
    const lay = (x, i) => { const f = (PICK.feat || []).map((id) => PR[id]).filter((p) => p && x.L.includes(p)), L = [...f, ...x.L.filter((p) => !f.includes(p) && p.src)].slice(0, 6);
      /* a steady line: the department's biggest categories */
      const top = CATS.map((c) => [c, x.L.filter((p) => p.cat === c).length]).filter((c) => c[1]).sort((a, b) => b[1] - a[1]).slice(0, 3).map((c) => c[0]);
      return `<div class="gn-s${i ? "" : " on"}" data-gns="${x.g}" data-go="#/hub/${x.g}" role="link" aria-label="${x.t}" style="--sc:${L[0] ? L[0].color : "#c9c1bb"}"><div class="gn-bg" aria-hidden="true"><i class="gn-w"></i><i class="gn-l"></i></div>
        <div class="gn-ims">${L.map((p, k) => `<figure class="gn-im${k ? "" : " on"}"><img src="${p.src}" alt="" loading="lazy" decoding="async"></figure>`).join("")}</div>
        <div class="gn-t"><small>${String(i + 1).padStart(2, "0")} — ${x.n} styles</small><h2>${x.t}</h2><p class="gn-n">${top.join(", ")} and more</p>
          <button type="button" class="gn-b" data-go="#/hub/${x.g}">View ${x.t.toLowerCase()} ${ico("arrow")}</button></div></div>`; };
    return `<section class="l1-gn" id="l1-gen" data-gn><div class="gn-pin">${G.map(lay).join("")}
      <div class="gn-dots" aria-hidden="true">${G.map((x, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div></section>`; };
  /* ---------- every category, at most two rows, edge to edge; the last tile leads to the whole list ---------- */
  const l1CatG = () => { const all = hubItems("categories"), I = [...all].sort((a, b) => b.L.length - a.L.length);
    const sx = (L) => [["Mens", "Men"], ["Womens", "Women"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");
    return `<section class="l1-cg" id="l1-cats" data-sec="cats"><header class="l1-st"><h2><button type="button" data-go="#/hub/categories">Categories</button></h2><p>${all.length} categories across menswear and womenswear.</p></header><div class="cg-g">${I.slice(0, 11).map((x, i) => { const p = facesOf(x, 1)[0];
      return `<button type="button" class="cg-c" data-go="${x.h}" style="--c:${p.color}"><span class="cg-m"><img src="${p.src}" alt="" loading="lazy" decoding="async"></span><span class="cg-t"><b>${esc(x.t)}</b><small>${sx(x.L)} · ${x.L.length} styles</small></span></button>`; }).join("")}
      <button type="button" class="cg-c cg-more" data-go="#/hub/categories"><span class="cg-plus">${ico("plus")}</span><span class="cg-t"><b>All categories</b><small>${all.length} categories</small></span></button></div></section>`; };
  /* ---------- the collections, full screen, moving sideways as you scroll; then the wall slides up over them ---------- */
  const l1ColR = () => { const I = hubItems("collections");
    return `<header class="l1-st l1-sth"><h2><button type="button" data-go="#/hub/collections">Collections</button></h2><p>${I.length} collections of prints, textures, washes and details.</p></header><section class="l1-cr" id="l1-cols" data-cr data-sec="cols"><div class="cr-pin"><div class="cr-tr">${I.map((x, i) => `<button type="button" class="cr-c" data-go="${x.h}" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="hc-m cr-m" data-cy>${bFrames(x).map((f, k) => `<img class="${f.z ? "bz" : "bd"}${k ? "" : " on"}" ${k ? "data-src" : "src"}="${f.src}" alt="" decoding="async">`).join("")}</span><span class="cr-l"><i>${String(i + 1).padStart(2, "0")}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button>`).join("")}<button type="button" class="cr-c cr-more" data-go="#/hub/collections"><span class="cg-plus">${ico("plus")}</span><span class="cr-l"><b>All collections</b></span></button></div></div></section>`; };

  const l1ColB = () => { const I = hubItems("collections");
    return `<section class="l1-cb" id="l1-cols" data-sec="cols"><header class="l1-st"><h2><button type="button" data-go="#/hub/collections">Collections</button></h2><p>${I.length} collections of prints, textures, washes and details.</p></header>${bento(I)}</section>`; };
  const l1Page = (k) => `<div class="lk-in n2 l1 l1-curtain l1-${L1MODE[k]}">${(() => { const h = L1MODE[k].startsWith("words") ? hxWHero() : l1Hero(); return l1HNav() + h; })()}<div class="l1-body">${({ type: () => hxType() + l1Sel(), words: () => hxField("out"), wordsin: () => hxField("in"), stack: () => hxStackL() + l1Sel(), colm: () => hxColm(), boards: () => hxBoards(), sheet: () => hxSheet() }[L1MODE[k]] || HXB[L1MODE[k]] || (() => l1Gen() + l1CatG() + l1ColR() + l1Sel()))()}${end()}</div></div>`;

  let l1AC = null;
  function l1Wire(pg, mode) {
    if (l1AC) l1AC.abort(); l1AC = new AbortController(); const sig = l1AC.signal, RM = SRM;
    const hero = $("[data-l1hero]", pg), films = hero ? $$(".l1-films video", hero) : [];
    /* opening films take turns with a slow cross-fade */
    if (films.length > 1 && !RM) { let fi = 0; const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t);
        const pv = films[fi]; fi = (fi + 1) % films.length; const nx = films[fi]; nx.preload = "auto"; nx.currentTime = 0; nx.play().catch(() => {}); nx.classList.add("on"); pv.classList.remove("on"); setTimeout(() => pv.pause(), 1400); }, 6500);
      sig.addEventListener("abort", () => clearInterval(t)); }
    /* what we make: a few garments rise in over the film while you point at a department */
    if (hero) { const show = (g) => { hero.classList.toggle("l1-hov", !!g); $$("[data-peek]", hero).forEach((e) => e.classList.toggle("on", e.dataset.peek === g)); };
      $$("[data-l1g]", hero).forEach((b) => { b.addEventListener("pointerenter", () => show(b.dataset.l1g), { signal: sig }); b.addEventListener("focus", () => show(b.dataset.l1g), { signal: sig }); b.addEventListener("pointerleave", () => show(null), { signal: sig }); b.addEventListener("blur", () => show(null), { signal: sig }); });
      hero.addEventListener("click", (e) => { const b = e.target.closest("[data-l1to]"); if (!b) return; const el = $("#l1-" + b.dataset.l1to, pg); if (el) pg.scrollTo({ top: el.getBoundingClientRect().top - pg.getBoundingClientRect().top + pg.scrollTop - 24, behavior: RM ? "auto" : "smooth" }); }, { signal: sig }); }

    /* the wall: items go into columns by height, shortest column first */
    const sel = $("[data-l1sel]", pg), view = sel && $(".l1-view", sel), wall = sel && $(".l1-wall", sel);
    const items = wall ? $$(".l1-it", wall) : []; let cols = [], nCols = 0;
    const layout = () => { if (!wall) return; const W0 = view.clientWidth, n = W0 > 1700 ? 5 : W0 > 1100 ? (mode === "split" ? 5 : 4) : W0 > 700 ? 3 : 2; if (n === nCols) return; nCols = n;
      wall.innerHTML = ""; cols = Array.from({ length: n }, (_, i) => { const c = document.createElement("div"); c.className = "l1-col"; c.dataset.c = i; wall.append(c); return c; });
      const h = new Array(n).fill(0); items.forEach((it) => { const j = h.indexOf(Math.min(...h)); cols[j].append(it); h[j] += +it.dataset.h + .12; }); };
    layout();
    /* films on the wall play only while they are on screen */
    const vio = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting && !RM) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }), { root: pg, threshold: .25 });
    $$("[data-l1v]", pg).forEach((v) => vio.observe(v));
    /* now and then one frame on screen turns, slowly, to a close-up of the same garment */
    const cy = $$(".l1-cy", pg), seen = new Set();
    if (cy.length && !RM) { const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { seen.add(e.target); $$("img[data-src]", e.target).forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); } else seen.delete(e.target); }), { root: pg, rootMargin: "200px 0px" });
      cy.forEach((c) => cio.observe(c));
      const turn = setInterval(() => { if (!pg.isConnected) return clearInterval(turn); const L = [...seen]; if (!L.length) return; const c = L[Math.floor(Math.random() * L.length)], im = $$("img", c), at = im.findIndex((i) => i.classList.contains("on")), nx = im[(at + 1) % im.length];
        if (!nx.complete || !nx.naturalWidth) return; im[at].classList.remove("on"); nx.classList.add("on"); }, 2400);
      sig.addEventListener("abort", () => { clearInterval(turn); cio.disconnect(); }); }
    /* smooth scrolling: the wheel eases the page instead of stepping it */
    if (!RM && matchMedia("(pointer: fine)").matches) { let to = pg.scrollTop, cur = to, ani = 0;
      const step = () => { cur += (to - cur) * .12; if (Math.abs(to - cur) < .5) { cur = to; ani = 0; } pg.scrollTop = cur; if (ani) ani = requestAnimationFrame(step); };
      pg.addEventListener("wheel", (e) => { if (e.ctrlKey || e.defaultPrevented || e.target.closest(".sheet, .gsh, [data-noscroll]") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault();
        if (!ani) { cur = to = pg.scrollTop; } const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * pg.clientHeight : e.deltaY;
        to = Math.max(0, Math.min(pg.scrollHeight - pg.clientHeight, to + d)); if (!ani) ani = requestAnimationFrame(step); }, { passive: false, signal: sig });
      sig.addEventListener("abort", () => cancelAnimationFrame(ani)); }
    /* Menswear / Womenswear: garments take turns on the department in view */
    const gn = $("[data-gn]", pg), gpin = gn && $(".gn-pin", gn), gS = gn ? $$("[data-gns]", gn) : []; let gk = 0;
    const gnTint = () => {};
    const split = mode === "split"; if (split) gS.forEach((x) => x.classList.add("on"));
    const gnSet = (k) => { if (split || k === gk) return; gk = k; gS.forEach((x, i) => x.classList.toggle("on", i === k)); $$(".gn-dots i", gn).forEach((d, i) => d.classList.toggle("on", i === k)); gnTint(); };
    if (gn) { gnTint(); const tk = RM ? 0 : setInterval(() => { if (!pg.isConnected) return clearInterval(tk); const r = gn.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        (split ? gS : [gS[gk]]).forEach((sx) => { const F = $$(".gn-im", sx), at = F.findIndex((f) => f.classList.contains("on")), nx = F[(at + 1) % F.length], im = $("img", nx);
        if (!im.complete || !im.naturalWidth) { im.loading = "eager"; return; } F[at].classList.remove("on"); F.forEach((f) => f.classList.remove("out")); F[at].classList.add("out"); nx.classList.add("on"); }); }, 2200);
      sig.addEventListener("abort", () => clearInterval(tk)); }
    /* the collections run sideways while pinned; the wall then rises over them */
    const cr = $("[data-cr]", pg), ctr = cr && $(".cr-tr", cr); let ctv = 0;
    const crSize = () => { if (!cr) return; const vh = pg.clientHeight; ctv = Math.max(0, ctr.scrollWidth - pg.clientWidth); cr.style.height = `${ctv + 2 * vh}px`; if (sel) sel.style.marginTop = `${-vh}px`; };
    crSize(); addEventListener("resize", crSize, { signal: sig });
    /* the small header: shows once the opening has scrolled away */
    const hn = $(".l1-hnav", pg);
    ({ type: wireType, words: wireWords, wordsin: wireWords, stack: wireStack, sheet: wireSheet }[mode] || HXW[mode] || (() => {}))(pg, sig);
    /* section titles and category tiles rise in from below as they come into view */
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".l1-st, .cg-c", pg).forEach((x, i) => { x.style.setProperty("--ri", x.classList.contains("cg-c") ? i % 6 : 0); rio.observe(x); }); sig.addEventListener("abort", () => rio.disconnect());
    /* the card tracks: arrows, mouse drag, and frames that turn between front and close-up while in view */
    $$("[data-hc]", pg).forEach((sec) => { const tr = $(".hc-tr", sec); shelfDrag(tr);
      sec.addEventListener("click", (e) => { const b = e.target.closest("[data-hcs]"); if (!b) return; const c = $(".hc-c", tr), w = c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(tr).columnGap || 0) : tr.clientWidth;
        tr.scrollBy({ left: +b.dataset.hcs * w, behavior: RM ? "auto" : "smooth" }); }, { signal: sig }); });
    if (false) { const on = new Map(), sio = new IntersectionObserver((es) => { es.forEach((e) => on.set(e.target.dataset.hc, e.intersectionRatio)); const best = [...on].filter(([, r]) => r > .45).sort((a, b) => b[1] - a[1])[0];
        $$("[data-hsec]", hn).forEach((b) => b.classList.toggle("cur", !!best && b.dataset.hsec === best[0])); }, { threshold: [0, .25, .45, .6, .8, 1] });
      $$("[data-hc]", pg).forEach((x) => sio.observe(x)); sig.addEventListener("abort", () => sio.disconnect()); }
    const hm = $$(".hc-m[data-cy], .hx-bm[data-cy], .hx2-m[data-cy], .hx-gm[data-cy]", pg), hv = new Set();
    if (hm.length) { const hio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { hv.add(e.target); $$("img[data-src]", e.target).forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); } else hv.delete(e.target); }), { rootMargin: "120px" });
      hm.forEach((m) => hio.observe(m)); let rr = 0;
      const tk = RM ? 0 : setInterval(() => { if (!pg.isConnected) return clearInterval(tk); const L = [...hv]; if (!L.length) return; const m = L[rr++ % L.length], t = Date.now(); if (t - (m._t || 0) < 2800) return; m._t = t;
        const im = $$("img", m), at = im.findIndex((i) => i.classList.contains("on")), nx = im[(at + 1) % im.length]; if (nx === im[at] || !nx.complete || !nx.naturalWidth) return; im[at].classList.remove("on"); nx.classList.add("on"); }, 700);
      sig.addEventListener("abort", () => { clearInterval(tk); hio.disconnect(); }); }
    let raf = 0;
    const run = () => { raf = 0; if (RM && !gn && !cr) { if (hn) hn.classList.toggle("on", pg.scrollTop > (hero ? hero.offsetHeight * .55 : 200)); return; } const vh = pg.clientHeight, top = pg.getBoundingClientRect().top;
      if (hn) hn.classList.toggle("on", pg.scrollTop > (hero ? hero.offsetHeight * .55 : 200));
      if (hero) hero.style.setProperty("--p", Math.min(1, Math.max(0, pg.scrollTop / Math.max(1, hero.offsetHeight))).toFixed(4));
      if (gn) { const r = gn.getBoundingClientRect(), p = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, gn.offsetHeight - vh))); gnSet(p < .5 ? 0 : 1); gpin.style.setProperty("--gp", p.toFixed(4)); }
      /* Featured opens as a skyline: the middle column highest, the outer ones lower; they settle level as you scroll in */
      if (mode === "split" && view && cols.length) { const O = { 5: [128, 102, 0, 130, 180], 4: [100, 0, 110, 160], 3: [90, 0, 120], 2: [70, 0] }[cols.length] || [], k = pg.clientWidth / 1440, wt = view.getBoundingClientRect().top - top, p = Math.min(1, Math.max(0, (vh * .95 - wt) / (vh * .95)));
        cols.forEach((c, i) => c.style.setProperty("--o", `${((O[i] || 0) * Math.min(1.2, Math.max(.45, k)) * (1 - p)).toFixed(1)}px`)); }
      if (cr) { const r = cr.getBoundingClientRect(), p = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, ctv))); ctr.style.transform = `translate3d(${(-p * ctv).toFixed(1)}px, 0, 0)`; }
      if (hn) { const mid = top + vh / 2, inS = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; };
        const cur = inS(gn) ? (gk ? "women" : "men") : inS($("#l1-cats", pg)) ? "cats" : !cr ? (inS($("#l1-cols", pg)) ? "cols" : "") : (() => { const r = cr.getBoundingClientRect(); return r.top <= mid && r.top + ctv + vh * .5 > top; })() ? "cols" : "";
        $$("[data-hsec]", hn).forEach((b) => b.classList.toggle("cur", b.dataset.hsec === cur)); }
      };
    run();
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig });
    addEventListener("resize", () => { layout(); run(); }, { signal: sig });
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); vio.disconnect(); l1AC.abort(); } }).observe($("#main"), { childList: true }); }

  const l1Prev = P.collection;
  P.collection = (r) => { const k = curHome(); if (!L1MODE[k]) return l1Prev(r);
    const pg = page(l1Page(k), "lk n2p l1p");
    requestAnimationFrame(() => { l1Wire(pg, L1MODE[k]); looksWire(pg); });
    requestAnimationFrame(hswSync); return pg; };
