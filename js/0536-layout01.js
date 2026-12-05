  /* =================== Product home: Layout 01 ===================
     One page in three parts: an opening on garment films with only the two departments, a short line
     and the owner; the collections as four plates; then every category as a plate, category name
     first and the departments it covers in grey below. Four ways of moving as you scroll:
     Rise (pieces rise into place), Curtain (the page slides up over the film), Sideways (the
     collections travel sideways while you scroll down) and Drift (plates drift at slightly
     different speeds and the film eases back). */
  {
    const L1 = [
      ["l1rise", "Rise", "Layout 01: the film, then collections and categories rise gently into place", "layout 01"],
      ["l1curtain", "Curtain", "Layout 01: the film stays put and the page slides up over it", "layout 01"],
      ["l1side", "Sideways", "Layout 01: the collections travel sideways while you scroll down", "layout 01"],
      ["l1drift", "Drift", "Layout 01: plates drift at slightly different speeds; the film eases back as you leave it", "layout 01"]];
    const at = LAYOUTS.prodHome.findIndex((x) => x[3]);
    LAYOUTS.prodHome.splice(at < 0 ? LAYOUTS.prodHome.length : at, 0, ...L1);
  }
  const L1MODE = { l1rise: "rise", l1curtain: "curtain", l1side: "side", l1drift: "drift" };
  const deptOf = (L) => [["Mens", "Menswear"], ["Womens", "Womenswear"]].filter(([g]) => L.some((p) => p.group === g)).map((x) => x[1]).join(" · ");

  /* opening: films behind, the two departments, the line and the owner — no masthead */
  const l1Hero = () => { const G = groups(), used = new Set(), mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3);
    const V = mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5);
    return `<section class="l1-hero" data-l1hero><div class="l1-films" aria-hidden="true">${V.map((v, i) => `<video class="${i ? "" : "on"}" muted loop playsinline ${i ? "" : "autoplay"} preload="${i ? "none" : "auto"}" poster="${v.s.poster}" src="${v.s.src}"></video>`).join("")}</div>
      <div class="l1-t"><ul class="l1-g">${G.map((x) => `<li><button type="button" data-go="${x.h}"><b>${x.t}</b><small>${x.n} styles</small></button></li>`).join("")}</ul>
        <div class="l1-hl"><p>${HTITLE}</p>${heroOwn()}</div></div></section>`; };

  const l1Cols = (n) => { const cols = colSet();
    return `<section class="l1-cols"><div class="l1-cpin"><div class="l1-ctr jv n2-jv"><div class="j-sh lv">${J.k(n, "Collections")}<h2>${cols.length} collections</h2></div>
      <div class="jpl-cg l1-cg">${cols.map((c, i) => `<figure class="lv" style="--i:${i}"><span class="jpl-no">Pl. ${String.fromCharCode(65 + i)}</span>${J.d(c)}<figcaption><b>${esc(c.label)}</b>${c.note ? `<small>${esc(c.note)}</small>` : ""}${J.go(c.h, `${c.n} styles`)}</figcaption></figure>`).join("")}</div></div></div></section>`; };

  const l1Cats = (n) => { const cats = catSet();
    return W(`<section class="l1-cats"><div class="j-sh lv">${J.k(n, "Categories")}<h2>${cats.length} categories</h2></div>
      <div class="jpl-grid l1-pg">${cats.map((k, i) => `<figure class="jpl-p l1-p lv" style="--i:${i % 4}" data-col="${i % 4}"><span class="jpl-no">Pl. ${nn(i)}</span>${J.g(k.p, { ar: "3/4", h: k.h, label: `${k.c}, ${k.n} styles` })}<figcaption><b>${esc(k.c)}</b><small>${deptOf(k.L)}</small></figcaption></figure>`).join("")}</div></section>`, "jv n2-jv n2-sec"); };

  const l1Page = (k) => `<div class="lk-in n2 l1 l1-${L1MODE[k]}">${l1Hero()}<div class="l1-body">${l1Cols(1)}${l1Cats(2)}${end()}</div></div>`;

  let l1AC = null;
  function l1Wire(pg, mode) {
    if (l1AC) l1AC.abort(); l1AC = new AbortController(); const sig = l1AC.signal, RM = SRM;
    /* the films take turns, one at a time, with a slow cross-fade */
    const hero = $("[data-l1hero]", pg), films = hero ? $$("video", hero) : [];
    if (films.length > 1 && !RM) { let fi = 0; const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t);
        const pv = films[fi]; fi = (fi + 1) % films.length; const nx = films[fi]; nx.preload = "auto"; nx.currentTime = 0; nx.play().catch(() => {}); nx.classList.add("on"); pv.classList.remove("on"); setTimeout(() => pv.pause(), 1400); }, 6500);
      sig.addEventListener("abort", () => clearInterval(t)); }
    const cols = $(".l1-cols", pg), pin = cols && $(".l1-cpin", cols), ctr = cols && $(".l1-ctr", cols), tr = cols && $(".l1-cg", cols), plates = $$(".l1-p", pg);
    const side = () => mode === "side" && !RM && innerWidth > 760;
    const amt = () => { const pad = parseFloat(getComputedStyle(ctr).paddingLeft) || 0; return Math.max(0, tr.scrollWidth + 2 * pad - ctr.clientWidth); };
    const fit = () => { if (!pin) return; if (side()) { pin.classList.add("on"); pin.style.height = `${pg.clientHeight + amt()}px`; } else { pin.style.height = ""; pin.classList.remove("on"); tr.style.transform = ""; } };
    let raf = 0;
    const run = () => { raf = 0; if (RM) return; const vh = pg.clientHeight, top = pg.getBoundingClientRect().top;
      if (hero) { const p = Math.min(1, Math.max(0, pg.scrollTop / Math.max(1, hero.offsetHeight))); hero.style.setProperty("--p", p.toFixed(4)); }
      if (pin && pin.classList.contains("on")) { const r = pin.getBoundingClientRect(), q = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, pin.offsetHeight - vh)));
        tr.style.transform = `translate3d(${(-q * amt()).toFixed(1)}px,0,0)`; cols.style.setProperty("--q", q.toFixed(4)); }
      if (mode === "drift") { const sp = [0, .07, .025, .1];
        plates.forEach((f) => { const r = f.getBoundingClientRect(); if (r.bottom < top - 200 || r.top > top + vh + 200) return; const d = (r.top + r.height / 2 - top - vh / 2) * sp[+f.dataset.col || 0]; f.style.translate = `0 ${d.toFixed(1)}px`; });
        $$(".l1-cg .j-d img", pg).forEach((im) => { const r = im.parentNode.getBoundingClientRect(); if (r.bottom < top || r.top > top + vh) return; im.style.translate = `0 ${((r.top + r.height / 2 - top - vh / 2) * -.06).toFixed(1)}px`; }); } };
    fit(); run();
    $$("img", tr || pg).forEach((i) => i.addEventListener("load", fit, { once: true, signal: sig }));
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig });
    addEventListener("resize", () => { fit(); run(); }, { signal: sig });
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); l1AC.abort(); } }).observe($("#main"), { childList: true }); }

  const l1Prev = P.collection;
  P.collection = (r) => { const k = curHome(); if (!L1MODE[k]) return l1Prev(r);
    const pg = page(l1Page(k), "lk n2p l1p");
    requestAnimationFrame(() => { looksWire(pg); l1Wire(pg, L1MODE[k]); });
    requestAnimationFrame(hswSync); return pg; };
