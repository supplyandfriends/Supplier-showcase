  /* =================== Product home: Editorial ===================
     Full-bleed, big images, one idea per screen. Three kinds of motion, each used once:
     parallax (the opening film and the two chapter garments drift slower than the page),
     sticky (categories: the stage stays put while the names scroll past and the garment changes),
     keyframes (headlines and pictures reveal as they arrive). Garments are never turned or spun. */
  LAYOUTS.prodHome = [["stories", "Stories", "Garment films as stories"], ["editorial", "Editorial", "Full-bleed pictures, one idea per screen"], ["duo", "Duo", "Menswear and womenswear side by side"]];
  const detailOf = (p) => (p.shots || []).find((s) => s.type === "image");
  const firstWith = (L, f) => L.find(f);
  const edLines = (s) => s.split("<br>").map((l, i) => `<span class="ed-ln"><span style="--d:${i}">${l}</span></span>`).join("");
  const editorial = () => {
    const men = setOf("men").list, wom = setOf("women").list;
    const hv = (firstWith(ALLV, (v) => (PICK.feat || []).includes(v.p.id)) || ALLV[0]);
    const lead = (L, id) => PR[id] || L[0];
    const ch = (t, g, L, id, side) => { const p = lead(L, id);
      return `<section class="ed-ch ed-ch-${side} kf" style="--c:${p.color}">
        <div class="ed-ch-m"><img data-plx=".18" src="${p.src}" alt="${esc(p.name)}" loading="lazy"></div>
        <div class="ed-ch-t"><span class="ed-ey">${String(side === "l" ? 1 : 2).padStart(2, "0")} — ${L.length} styles</span><h2>${edLines(t)}</h2>
          <p>${esc(p.name)}</p><button class="ed-go" type="button" data-go="#/set/${g}">View ${esc(t.toLowerCase())} ${ico("arrow")}</button></div></section>`; };
    const cats = CATS.map((c) => { const L = PRODUCTS.filter((p) => p.cat === c); return { c, n: L.length, p: L.find((p) => (PICK.feat || []).includes(p.id)) || L[0] }; });
    const usedD = new Set(); /* a different close-up for every collection */
    const cols = colItems().map((c) => { const L = setOf(c.h.replace("#/set/", "")).list, p = firstWith(L, (q) => detailOf(q) && !usedD.has(q.id) && q.w < q.h * 1.1) || firstWith(L, (q) => detailOf(q) && !usedD.has(q.id)) || L[0]; usedD.add(p.id); return { c, d: detailOf(p) || { src: p.src } }; });
    return page(`<div class="ed-in">
      <section class="ed-hero"><div class="ed-hero-m" data-plx=".35">${hv ? `<video muted loop playsinline autoplay preload="auto" poster="${hv.s.poster}" src="${hv.s.src}"></video>` : ""}</div>
        <div class="ed-hero-t kf in"><span class="ed-ey">Istanbul Tekstil · ${PRODUCTS.length} styles</span><h1>${edLines(HTITLE)}</h1>${heroOwn()}</div>
        <span class="ed-cue" aria-hidden="true"></span></section>
      ${ch("Menswear", "men", men, PICK.manLead, "l")}
      ${ch("Womenswear", "women", wom, PICK.womanLead, "r")}
      <section class="ed-cat" data-edcat style="--n:${cats.length}"><div class="ed-cat-pin">
        <div class="ed-cat-st">${cats.map((k, i) => `<img class="${i ? "" : "on"}" src="${k.p.src}" alt="" loading="lazy" style="--c:${k.p.color}">`).join("")}</div>
        <div class="ed-cat-l"><span class="ed-ey">Categories — ${cats.length}</span><ol>${cats.map((k, i) => `<li><button type="button" class="${i ? "" : "on"}" data-go="#/set/cat-${slug(k.c)}" data-i="${i}">${esc(k.c)}<small>${k.n}</small></button></li>`).join("")}</ol></div>
      </div></section>
      ${cols.map(({ c, d }, i) => `<section class="ed-col kf"><img class="ed-col-m" src="${d.src}" alt="" loading="lazy">
        <div class="ed-col-t"><span class="ed-ey">Collection ${String(i + 1).padStart(2, "0")}</span><h2>${edLines(esc(c.label))}</h2><p>${esc(c.note || "")}</p><button class="ed-go" type="button" data-go="${c.h}">${c.n} styles ${ico("arrow")}</button></div></section>`).join("")}
      <section class="ed-end kf"><span class="ed-ey">The full range</span><button type="button" class="ed-all" data-go="#/set/all">${edLines(`All ${PRODUCTS.length}<br>styles`)}</button></section>
    </div>`, "ed"); };

  let edAC = null;
  function editorialWire(pg) {
    if (edAC) edAC.abort(); edAC = new AbortController(); const sig = edAC.signal, RM = SRM;
    /* keyframes: each block plays its reveal once, when it arrives */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, threshold: .25 });
    $$(".kf:not(.in)", pg).forEach((el) => io.observe(el));
    const plx = $$("[data-plx]", pg), cat = $("[data-edcat]", pg), imgs = cat ? $$(".ed-cat-st img", cat) : [], btns = cat ? $$(".ed-cat-l button", cat) : [], list = cat && $(".ed-cat-l ol", cat);
    let raf = 0, cur = 0;
    const run = () => { raf = 0; const vh = pg.clientHeight, pt = pg.getBoundingClientRect().top;
      /* parallax */
      if (!RM) plx.forEach((el) => { const box = el.parentElement.getBoundingClientRect(), mid = box.top - pt + box.height / 2 - vh / 2; el.style.transform = `translate3d(0,${(mid * -parseFloat(el.dataset.plx)).toFixed(1)}px,0)`; });
      /* sticky categories: progress through the section picks the garment on stage */
      if (cat) { const r = cat.getBoundingClientRect(), span = cat.offsetHeight - vh, q = Math.min(1, Math.max(0, (pt - r.top) / Math.max(1, span)));
        const k = Math.min(imgs.length - 1, Math.floor(q * imgs.length)); cat.style.setProperty("--q", q.toFixed(4));
        if (k !== cur) { imgs[cur].classList.remove("on"); btns[cur].classList.remove("on"); cur = k; imgs[k].classList.add("on"); btns[k].classList.add("on"); cat.style.setProperty("--c", imgs[k].style.getPropertyValue("--c")); }
        if (list) list.style.transform = `translate3d(0,${(-btns[k].offsetTop + list.parentElement.clientHeight * .42).toFixed(1)}px,0)`; } };
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig }); addEventListener("resize", run, { signal: sig });
    if (cat && imgs[0]) cat.style.setProperty("--c", imgs[0].style.getPropertyValue("--c"));
    run();
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); io.disconnect(); edAC.abort(); } }).observe($("#main"), { childList: true }); }

  /* a visible switch between the home layouts, at the bottom of the screen */
  /* layouts marked as a variant (4th field) sit in a second row that opens with their family */
  const hswClick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.hshape !== undefined) { S.L.shapes = !S.L.shapes; save(); b.classList.toggle("on", !!S.L.shapes); b.setAttribute("aria-pressed", !!S.L.shapes); const pg = $("#main .page"); if (pg) bgShapes(pg); } else if (b.dataset.hfam) { const f = LAYOUTS.prodHome.find((x) => x[3] === b.dataset.hfam); if (f && S.L.prodHome !== f[0] && !b.classList.contains("on")) { S.L.prodHome = f[0]; save(); route(); } } else if (b.dataset.hl) { if (S.L.prodHome === b.dataset.hl) return; S.L.prodHome = b.dataset.hl; save(); route(); } else if (b.dataset.htop) { const pg = $("#main .page"); if (pg) heroSheet(pg); } };
  const hswEl = (id, cls) => { let w = $("#" + id); if (!w) { w = document.createElement("div"); w.id = id; w.className = cls; w.setAttribute("role", "group"); w.setAttribute("aria-label", "Home layout"); document.body.append(w); w.addEventListener("click", hswClick); } return w; };
  const hsw = () => { const w = hswEl("hsw", "hsw"), w2 = hswEl("hsw2", "hsw hsw2"), v = curHome();
    const fam = LAYOUTS.prodHome.find((x) => x[0] === v); const famK = fam && fam[3] ? fam[3] : v;
    const btn = ([k, nm], on) => `<button type="button" data-hl="${k}" class="${on ? "on" : ""}" aria-pressed="${on}">${esc(nm)}</button>`;
    const keys = LAYOUTS.prodHome.map((x) => x[0]), fams = [...new Set(LAYOUTS.prodHome.map((x) => x[3]).filter((f) => f && !keys.includes(f)))];
    w.innerHTML = LAYOUTS.prodHome.filter((x) => !x[3]).map((x) => btn(x, x[0] === famK)).join("") + fams.map((f) => `<i></i><button type="button" data-hfam="${f}" class="${f === famK ? "on" : ""}" aria-pressed="${f === famK}">${esc(f[0].toUpperCase() + f.slice(1))}</button>`).join("") + `<i></i><button type="button" data-hshape class="hsw-sh${S.L.shapes ? " on" : ""}" aria-pressed="${!!S.L.shapes}">Shapes</button>` + (v === "duo" ? `<i></i><button type="button" data-htop>Top: ${esc((HERO.find((x) => x[0] === heroV()) || HERO[0])[1])}</button>` : "");
    const subs = LAYOUTS.prodHome.filter((x) => x[3] === famK);
    w2.innerHTML = subs.length ? (keys.includes(famK) ? btn([famK, "Original"], v === famK) : "") + subs.map((x) => btn(x, x[0] === v)).join("") : "";
    root.classList.toggle("hsw2-on", !!subs.length);
    const on = w2.querySelector(".on"); if (on) requestAnimationFrame(() => { w2.scrollLeft = on.offsetLeft - w2.clientWidth / 2 + on.offsetWidth / 2; });
    return w; };
  const hswSync = () => { const on = parse().name === "collection" && !$("#app").hidden; root.classList.toggle("hsw-on", on); if (on) hsw(); };
  addEventListener("hashchange", () => requestAnimationFrame(hswSync));
  /* on phones the switch steps aside while you scroll down and comes back when you scroll up */
  { let lastY = 0; document.addEventListener("scroll", (e) => { const pg = e.target; if (!pg.classList || !pg.classList.contains("page") || !root.classList.contains("hsw-on")) return;
      const y = pg.scrollTop, d = y - lastY; if (Math.abs(d) > 6) root.classList.toggle("hsw-away", d > 0 && y > 120); lastY = y; }, { capture: true, passive: true }); }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-hv]")) requestAnimationFrame(hswSync); });

  const storiesOrDuo = P.collection;
  P.collection = (r) => { let pg;
    if (curHome() === "editorial") { pg = editorial(); requestAnimationFrame(() => editorialWire(pg)); } else pg = storiesOrDuo(r);
    requestAnimationFrame(hswSync); return pg; };
