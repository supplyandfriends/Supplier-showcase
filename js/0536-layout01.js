  /* =================== Product home: Layout 01 ===================
     The page slides up over the opening film (curtain). The opening: the line and the owner on the
     left; what we make — Menswear and Womenswear — on the right, each showing a few garments on hover;
     a quiet pointer to what follows. Then every category, the collections, and a wall of selected
     garments: flat-lays, close-ups and films mixed like a pin board. Five ways the wall moves:
     Grid, Drift, Counter, Focus and Unfold. */
  {
    const L1 = [
      ["l1grid", "Grid", "Layout 01: the selected wall settles into place as you reach it", "layout 01"],
      ["l1drift", "Drift", "Layout 01: the wall's columns move at slightly different speeds", "layout 01"],
      ["l1counter", "Counter", "Layout 01: the wall holds the screen while its columns pass each other", "layout 01"],
      ["l1focus", "Focus", "Layout 01: what is in the middle of the screen is clear; the rest stays quiet", "layout 01"],
      ["l1unfold", "Unfold", "Layout 01: each picture opens from the bottom as it arrives", "layout 01"]];
    const at = LAYOUTS.prodHome.findIndex((x) => x[3]);
    LAYOUTS.prodHome.splice(at < 0 ? LAYOUTS.prodHome.length : at, 0, ...L1);
    /* the four scroll trials became one: Curtain */
    if (["l1rise", "l1curtain", "l1side"].includes(S.L.prodHome)) { S.L.prodHome = "l1grid"; save(); }
  }
  const L1MODE = { l1grid: "grid", l1drift: "drift", l1counter: "counter", l1focus: "focus", l1unfold: "unfold" };
  const deptOf = (L) => [["Mens", "Menswear"], ["Womens", "Womenswear"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");
  const arOf = (w, h, d = .8) => (w && h ? Math.min(1.5, Math.max(.62, w / h)) : d).toFixed(3);

  /* ---------- opening ---------- */
  const l1Hero = () => { const G = groups(), used = new Set(), mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3);
    const V = mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5), cats = catSet(), cols = colSet();
    const peek = (x) => { const F = (PICK.feat || []).map((id) => PR[id]).filter((p) => p && p.group === (x.g === "men" ? "Mens" : "Womens")), L = [...F, ...x.L.filter((p) => !F.includes(p))].slice(0, 3);
      return `<div class="l1-peek" data-peek="${x.g}" aria-hidden="true">${L.map((p, i) => `<span style="--i:${i};--c:${p.color}"><img src="${tn(p)}" alt="" loading="lazy"></span>`).join("")}</div>`; };
    return `<section class="l1-hero" data-l1hero><div class="l1-films" aria-hidden="true">${V.map((v, i) => `<video class="${i ? "" : "on"}" muted loop playsinline ${i ? "" : "autoplay"} preload="${i ? "none" : "auto"}" poster="${v.s.poster}" src="${v.s.src}"></video>`).join("")}</div>
      <div class="l1-t">
        <div class="l1-hl"><p>${HTITLE}</p>${heroOwn()}</div>
        <div class="l1-mk"><div class="l1-peeks">${G.map(peek).join("")}</div><span class="l1-mkk">What we make</span>
          <ul class="l1-g">${G.map((x) => `<li><button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.n} styles</small></button></li>`).join("")}</ul></div>
        <nav class="l1-next" aria-label="On this page"><button type="button" data-l1to="cats">${cats.length} categories</button><i></i><button type="button" data-l1to="cols">${cols.length} collections</button><i></i><button type="button" data-l1to="sel">Selected</button>${ico("arrow")}</nav>
      </div></section>`; };

  const l1Head = (t, n) => `<header class="l1-sh lv"><h2>${t}</h2>${n != null ? `<small>${n}</small>` : ""}</header>`;
  const l1Cats = () => { const cats = catSet();
    return W(`<section class="l1-cats" id="l1-cats">${l1Head("Categories", cats.length)}
      <div class="jpl-grid l1-pg">${cats.map((k, i) => `<figure class="jpl-p l1-p lv" style="--i:${i % 4}"><span class="jpl-no">Pl. ${nn(i)}</span>${J.g(k.p, { ar: "3/4", h: k.h, label: `${k.c}, ${k.n} styles` })}<figcaption><b>${esc(k.c)}</b><small>${deptOf(k.L)}</small></figcaption></figure>`).join("")}</div></section>`, "jv n2-jv l1-sec"); };
  const l1Cols = () => { const cols = colSet();
    return W(`<section class="l1-cols" id="l1-cols">${l1Head("Collections", cols.length)}
      <div class="jpl-cg l1-cg">${cols.map((c, i) => `<figure class="lv" style="--i:${i}"><span class="jpl-no">Pl. ${String.fromCharCode(65 + i)}</span>${J.d(c)}<figcaption><b>${esc(c.label)}</b>${c.note ? `<small>${esc(c.note)}</small>` : ""}${J.go(c.h, `${c.n} styles`)}</figcaption></figure>`).join("")}</div></section>`, "jv n2-jv l1-sec"); };

  /* ---------- the selected wall: flat-lays, close-ups and films, mixed ---------- */
  const l1Items = () => { const P0 = gallery(), F = [], D = [], V = [];
    P0.slice(0, 16).forEach((p) => F.push({ k: "f", p, ar: arOf(p.w, p.h, .8) }));
    P0.forEach((p) => { const d = (p.shots || []).filter((s) => s.type !== "video"); if (d.length && D.length < 10) D.push({ k: "d", p, s: d[D.length % d.length], ar: arOf(d[D.length % d.length].w, d[D.length % d.length].h, 1) }); });
    const VV = [...vidsOf(P0), ...ALLV.filter((v) => !P0.includes(v.p))]; VV.slice(0, 6).forEach((v) => V.push({ k: "v", p: v.p, s: v.s, ar: arOf(v.s.w, v.s.h, .75) }));
    const pat = "fdfvfdfvdffdvf", out = [], src = { f: F, d: D, v: V }, at = { f: 0, d: 0, v: 0 };
    for (let i = 0; out.length < F.length + D.length + V.length && i < 200; i++) { const k = pat[i % pat.length]; if (at[k] < src[k].length) out.push(src[k][at[k]++]); }
    return out; };
  const l1Item = (it, i) => { const p = it.p, lab = it.k === "f" ? "Flat-lay" : it.k === "d" ? (it.s.label || "Close-up") : "Film";
    const m = it.k === "v" ? `<video muted loop playsinline preload="none" poster="${it.s.poster}" src="${it.s.src}" data-l1v></video>` : `<img src="${it.k === "f" ? p.src : it.s.src}" alt="" loading="lazy" decoding="async">`;
    return `<button type="button" class="l1-it l1-it-${it.k} lv" style="--ar:${it.ar};--c:${p.color};--i:${i % 3}" data-go="#/product/${p.id}/all" data-h="${(1 / it.ar).toFixed(3)}" aria-label="${esc(p.name)} — ${esc(lab)}"><span class="l1-m">${m}</span><span class="l1-cap"><b>${esc(p.name)}</b><small>${esc(lab)}</small></span></button>`; };
  const l1Sel = () => { const L = l1Items();
    return `<section class="l1-sel" id="l1-sel" data-l1sel><div class="l1-selw jv n2-jv">${l1Head("Selected")}</div>
      <div class="l1-pin"><div class="l1-view"><div class="l1-wall">${L.map(l1Item).join("")}</div></div></div></section>`; };

  const l1Page = (k) => `<div class="lk-in n2 l1 l1-curtain l1-${L1MODE[k]}">${l1Hero()}<div class="l1-body">${l1Cats()}${l1Cols()}${l1Sel()}${end()}</div></div>`;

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
    const sel = $("[data-l1sel]", pg), view = sel && $(".l1-view", sel), wall = sel && $(".l1-wall", sel), pin = sel && $(".l1-pin", sel);
    const items = wall ? $$(".l1-it", wall) : []; let cols = [], nCols = 0;
    const layout = () => { if (!wall) return; const W0 = view.clientWidth, n = W0 > 1100 ? 4 : W0 > 700 ? 3 : 2; if (n === nCols) return; nCols = n;
      wall.innerHTML = ""; cols = Array.from({ length: n }, (_, i) => { const c = document.createElement("div"); c.className = "l1-col"; c.dataset.c = i; wall.append(c); return c; });
      const h = new Array(n).fill(0); items.forEach((it) => { const j = h.indexOf(Math.min(...h)); cols[j].append(it); h[j] += +it.dataset.h + .12; }); };
    const counter = () => mode === "counter" && !RM && innerWidth > 760;
    const fit = () => { if (!pin) return; if (counter()) { pin.classList.add("on"); const vh = pg.clientHeight, mx = Math.max(...cols.map((c) => c.scrollHeight)); pin.style.height = `${vh + Math.max(0, mx - vh * .82)}px`; } else { pin.classList.remove("on"); pin.style.height = ""; cols.forEach((c) => (c.style.translate = "")); } };
    layout(); fit();
    /* films on the wall play only while they are on screen */
    const vio = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting && !RM) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }), { root: pg, threshold: .25 });
    $$("[data-l1v]", pg).forEach((v) => vio.observe(v));
    if (mode === "unfold") { const uio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("op"); uio.unobserve(e.target); } }), { root: pg, threshold: .15 }); items.forEach((it) => uio.observe(it)); sig.addEventListener("abort", () => uio.disconnect()); }
    let raf = 0;
    const run = () => { raf = 0; if (RM) return; const vh = pg.clientHeight, top = pg.getBoundingClientRect().top;
      if (hero) hero.style.setProperty("--p", Math.min(1, Math.max(0, pg.scrollTop / Math.max(1, hero.offsetHeight))).toFixed(4));
      if (!sel) return; const r = sel.getBoundingClientRect(); if (r.bottom < top || r.top > top + vh) return;
      if (mode === "drift" && innerWidth > 760) { const sp = [.05, -.04, .09, -.02]; const d = r.top + r.height / 2 - top - vh / 2; cols.forEach((c, i) => (c.style.translate = `0 ${(d * sp[i % 4]).toFixed(1)}px`)); }
      if (pin && pin.classList.contains("on")) { const pr = pin.getBoundingClientRect(), q = Math.min(1, Math.max(0, (top - pr.top) / Math.max(1, pin.offsetHeight - vh)));
        cols.forEach((c, i) => { const run = Math.max(0, c.scrollHeight - view.clientHeight); c.style.translate = `0 ${(-(i % 2 ? 1 - q : q) * run).toFixed(1)}px`; }); }
      if (mode === "focus") items.forEach((it) => { const b = it.getBoundingClientRect(); if (b.bottom < top - 50 || b.top > top + vh + 50) return; const d = Math.min(1, Math.abs(b.top + b.height / 2 - top - vh / 2) / (vh * .55)); it.style.setProperty("--f", d.toFixed(3)); }); };
    run();
    $$("img", wall || pg).forEach((i) => i.addEventListener("load", fit, { once: true, signal: sig }));
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig });
    addEventListener("resize", () => { layout(); fit(); run(); }, { signal: sig });
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); vio.disconnect(); l1AC.abort(); } }).observe($("#main"), { childList: true }); }

  const l1Prev = P.collection;
  P.collection = (r) => { const k = curHome(); if (!L1MODE[k]) return l1Prev(r);
    const pg = page(l1Page(k), "lk n2p l1p");
    requestAnimationFrame(() => { l1Wire(pg, L1MODE[k]); looksWire(pg); });
    requestAnimationFrame(hswSync); return pg; };
