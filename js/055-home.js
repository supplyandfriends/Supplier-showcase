  /* =================== Home — the landing page; every chapter opens into its section =================== */
  const storyHome = () => {
    const prod = inSec("production"), off = inSec("office"), FL = ["cutting-08", "sewing-07", "finishing-07"].map((id) => M[id]);
    const SHOW = ["p13", "p08", "p11", "p05", "p16", "p09", "p20", "p01"].map((i) => PR[i]);
    const facts = window.FACTS;
    const portrait = (p) => `<button class="h-pc" type="button" data-go="#/person/${p.id}">${face(p, "h-pp")}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`;
    const row = (L) => `<div class="h-row">${[...L, ...L].map(portrait).join("")}</div>`;
    const pg = page(`
      <nav class="h-toc" aria-label="On this page"><div>${[["h-prod", "Production"], ["h-office", OFFICE.short], ["h-people", "People"], ["h-product", "Product"]].map(([id, l]) => `<button type="button" data-jump="${id}">${esc(l)}</button>`).join("")}</div></nav>

      <section class="h-hero" id="h-hero"><div class="h-hero-m">${FL.map((m, i) => `<div class="h-film${i ? "" : " on"}">${vid(m, i === 0)}</div>`).join("")}<span class="h-shade"></span>
        <div class="h-hero-t"><span class="eyebrow">Cut &amp; sew knitwear · Bağcılar, Istanbul</span><h1>Istanbul<br>Tekstil</h1><p>Garment production since 1985 — knit tops, polos, sweats and dresses, made under one roof.</p>
          <div class="btns"><button class="btn inv" type="button" data-go="#/production">Walk the factory ${ico("arrow")}</button><button class="btn h-ghost" type="button" data-go="#/collection">See the product</button></div></div>
        <span class="h-cue">Scroll<i></i></span></div></section>

      <section class="h-facts" data-rv>${facts.map((f) => `<div><b data-count="${esc(f.v)}">${esc(f.v)}</b><small>${esc(f.l)}</small></div>`).join("")}</section>

      <section class="h-prod" id="h-prod"><div class="h-stick">
        <header class="h-head"><span class="eyebrow">01 · Production</span><h2>From sampling<br>to packing.</h2><button class="link" type="button" data-go="#/production">Open production ${ico("arrow")}</button></header>
        <div class="h-track">${prod.map((d, i) => `<button class="h-step" type="button" data-go="#/place/${d.id}"><span class="h-step-m">${img(cover(d))}${d.video ? vid(M[d.video]) : ""}</span>
          <span class="h-step-t"><small>${pad2(i + 1)} / ${pad2(prod.length)}</small><b>${esc(d.label)}</b><em>${esc(notes(d)[0])}</em></span></button>`).join("")}
          <button class="h-step h-more" type="button" data-go="#/production"><span><small>All of production</small><b>${prod.length} places,<br>${prod.reduce((n, d) => n + media(d).length, 0)} photos &amp; films</b><i>${ico("arrow")}</i></span></button></div>
        <div class="h-bar"><i></i></div></div></section>

      <section class="h-office" id="h-office">
        <div class="h-o-l"><div class="h-o-stick"><span class="eyebrow">02 · ${esc(OFFICE.title)}</span><h2>Where every<br>order begins.</h2>
          <div class="h-o-list">${off.map((d, i) => `<button type="button" data-go="#/place/${d.id}" data-i="${i}"><small>${pad2(i + 1)}</small><b>${esc(d.label)}</b><em>${esc(notes(d)[0])}</em></button>`).join("")}</div>
          <button class="link" type="button" data-go="#/office">Open ${esc(OFFICE.short.toLowerCase())} ${ico("arrow")}</button></div></div>
        <div class="h-o-r">${off.map((d, i) => `<button class="h-o-m" type="button" data-go="#/place/${d.id}" data-i="${i}"><span data-speed=".08">${img(cover(d))}</span><b>${esc(d.label)}</b></button>`).join("")}</div></section>

      <section class="h-people" id="h-people"><header class="h-head c" data-rv><span class="eyebrow">03 · People</span><h2>The team behind<br>production.</h2><button class="link" type="button" data-go="#/people">Meet everyone ${ico("arrow")}</button></header>
        <div class="h-marq">${row(PEOPLE.slice(0, 5))}${row(PEOPLE.slice(5))}</div></section>

      <section class="h-product" id="h-product"><div class="h-stick">
        <div class="h-p-l"><span class="eyebrow">04 · Product</span><h2>${PRODUCTS.length} styles for<br>women and men.</h2><p class="h-p-cap"><b></b><small></small></p>
          <div class="chips">${[["women", "Women"], ["men", "Men"], ...CATS.map((c) => ["cat-" + slug(c), c])].map(([s, l]) => `<button type="button" data-go="#/set/${s}">${esc(l)}</button>`).join("")}</div>
          <button class="btn pri" type="button" data-go="#/collection">See the product ${ico("arrow")}</button></div>
        <div class="h-p-stage">${SHOW.map((p, i) => `<button class="h-g" type="button" data-i="${i}" data-go="#/product/${p.id}/all"><img src="${p.src}" alt="${esc(p.name)}"></button>`).join("")}<div class="h-p-dots">${SHOW.map(() => "<i></i>").join("")}</div></div></div></section>

      <footer class="h-end"><div class="h-end-g">${[["production", "Production", "factory", prod.length + " places"], ["office", OFFICE.short, "office", off.length + " places"], ["people", "People", "team", PEOPLE.length + " people"], ["collection", "Product", "coll", PRODUCTS.length + " styles"]].map(([k, l, i, n]) =>
        `<button type="button" data-go="#/${k}"><span class="h-end-i">${ico(i)}</span><b>${esc(l)}</b><small>${n}</small>${ico("arrow")}</button>`).join("")}</div>
        <div class="h-end-b">${window.CS_WORD}<small>Istanbul Tekstil · supplier showcase</small></div></footer>`, "home");

    /* hero films cross-fade */
    let fi = 0; const films = $$(".h-film", pg); const ft = setInterval(() => { if (!pg.isConnected) return clearInterval(ft); const pv = films[fi]; fi = (fi + 1) % films.length; films.forEach((f, k) => f.classList.toggle("on", k === fi)); const v = $("video", films[fi]); v.currentTime = 0; v.play().catch(() => {}); setTimeout(() => $("video", pv)?.pause(), 1300); }, 6000);
    /* reveal + count-up */
    const ro = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add("in"); ro.unobserve(e.target);
      $$("[data-count]", e.target).forEach((b) => { const raw = b.dataset.count, m = raw.match(/[\d.]+/); if (!m || raw.includes("–") || RM) return; const to = parseFloat(m[0]), dec = (m[0].split(".")[1] || "").length, from = to > 1000 ? to - 60 : 0, t0 = performance.now();
        const tick = (t) => { const k = Math.min(1, (t - t0) / 1400), e2 = 1 - Math.pow(1 - k, 3); b.textContent = raw.replace(m[0], (from + (to - from) * e2).toFixed(dec)); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }), { root: pg, threshold: .25 });
    $$("[data-rv]", pg).forEach((el) => ro.observe(el));
    /* office: the list follows the picture in view */
    const oi = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".h-o-list button", pg).forEach((b) => b.classList.toggle("on", b.dataset.i === e.target.dataset.i)); }), { root: pg, rootMargin: "-45% 0px -45% 0px" });
    $$(".h-o-m", pg).forEach((el) => oi.observe(el));
    /* in-page jumps */
    $$("[data-jump]", pg).forEach((b) => b.addEventListener("click", () => { const t = $("#" + b.dataset.jump, pg); pg.scrollTo({ top: t.offsetTop - 8, behavior: RM ? "auto" : "smooth" }); }));
    /* scroll-driven motion, one rAF per frame */
    const hero = $(".h-hero", pg), heroM = $(".h-hero-m", pg), heroT = $(".h-hero-t", pg), prodS = $(".h-prod", pg), track = $(".h-track", pg), bar = $(".h-bar i", pg), toc = $(".h-toc", pg);
    const pS = $(".h-product", pg), gs = $$(".h-g", pg), dots = $$(".h-p-dots i", pg), cap = $(".h-p-cap", pg), par = $$("[data-speed]", pg);
    let raf = 0, lastG = -1;
    const setVh = () => pg.style.setProperty("--vh", pg.clientHeight + "px");
    const frame = () => { raf = 0; const H = pg.clientHeight, y = pg.scrollTop; if (!pg.isConnected || !H) return;
      const hp = Math.min(1, y / (H * .5)); heroM.style.setProperty("--hp", hp.toFixed(4)); heroT.style.opacity = String(1 - hp * 1.4); heroT.style.transform = `translateY(${hp * -60}px)`;
      toc.classList.toggle("on", y > H * .7);
      const r = prodS.getBoundingClientRect(), pr = pg.getBoundingClientRect(), span = prodS.offsetHeight - H, k = Math.min(1, Math.max(0, (pr.top - r.top) / span));
      track.style.transform = `translate3d(${-k * Math.max(0, track.scrollWidth - track.parentElement.clientWidth)}px, 0, 0)`; bar.style.transform = `scaleX(${k})`;
      const r2 = pS.getBoundingClientRect(), k2 = Math.min(.9999, Math.max(0, (pr.top - r2.top) / (pS.offsetHeight - H))), gi = Math.floor(k2 * gs.length);
      if (gi !== lastG) { lastG = gi; gs.forEach((g, i) => { const d = i - gi; g.dataset.d = d === 0 ? "0" : d === 1 ? "1" : d === -1 ? "-1" : d > 0 ? "n" : "p"; }); dots.forEach((dd, i) => dd.classList.toggle("on", i === gi));
        cap.innerHTML = `<b>${esc(SHOW[gi].name)}</b><small>${gname(SHOW[gi])} · ${esc(SHOW[gi].cat)}</small>`; }
      const mid = pr.top + H / 2; par.forEach((el) => { const b = el.parentElement.getBoundingClientRect(); el.style.transform = `translate3d(0, ${((b.top + b.height / 2) - mid) * -+el.dataset.speed}px, 0) scale(1.12)`; });
      $$(".h-track video", pg).forEach((v) => { const b = v.getBoundingClientRect(), vis = b.right > pr.left && b.left < pr.right && r.top < pr.bottom && r.bottom > pr.top; if (vis) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); });
    };
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    new ResizeObserver(() => { setVh(); frame(); }).observe(pg);
    requestAnimationFrame(() => { setVh(); frame(); });
    pg._keys = (e) => { if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { /* let the page scroll natively */ } };
    return pg; };
