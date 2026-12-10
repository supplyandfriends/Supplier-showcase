  /* =================== Main home: guided, vertical tellings ===================
     A full-screen opening, then one part at a time, always in this order: Production, Office & showroom, People,
     Product, Explore. Each part says what is there and gives one clear way in. Every line comes from the supplier's
     notes or from counts in the data. */
  const GD = (() => { const m = (k) => MHS.find((x) => x.k === k);
    const ph = (...ids) => ids.flatMap((id) => mhPh(D[id], 2));
    const faces = PEOPLE.filter((p) => p.photo).map((p) => M[p.photo]);
    return [
      { s: m("production"), eb: "Production", h: "See how it is made.", p: [mhNote("sewing", 0), mhNote("finishing", 0)], cta: "Go to production", pics: ph("cutting", "sewing", "finishing") },
      { s: m("office"), eb: "Office & showroom", h: "Visit the office and the showroom.", p: [mhNote("office", 0), mhNote("showroom", 0)], cta: "Go to the office & showroom", pics: ph("office", "showroom", "materials") },
      { s: m("people"), eb: "People", h: "Meet the people.", p: ["The team behind day-to-day production.", `${PEOPLE.length} people, from the office to the factory floor.`], cta: "Meet the people", pics: faces.slice(0, 6) },
      { s: m("collection"), eb: "Product", h: "See the product.", p: [mhNote("showroom", 1) || m("collection").d, m("collection").n], cta: "See the product", pics: pFilms.slice(0, 6).map((x) => ({ src: x.poster })) },
      { s: m("explore"), eb: "Explore", h: "Watch every film.", p: [m("explore").d, m("explore").n], cta: "Explore the films", pics: pFilms.slice(6, 12).map((x) => ({ src: x.poster })) }].map((c) => ({ ...c, pics: c.pics.filter(Boolean) })); })();
  const gdBtn = (c, cls = "") => `<button type="button" class="gd-cta ${cls}" data-go="#/${c.s.k}">${esc(c.cta)} <i>${ico("arrow")}</i></button>`;
  const gdTxt = (c, i, cls = "") => `<div class="gd-t ${cls}"><span class="gd-eb">${pad2(i + 1)} · ${esc(c.eb)}</span><h2>${esc(c.h)}</h2>${c.p.filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join("")}${gdBtn(c)}</div>`;
  const gdHero = (cls = "") => `<section class="gd-hero ${cls}"><div class="gd-hero-t mh-in"><span class="gd-eb">Istanbul Tekstil · since 1985</span>
      <h1>Garments made under one roof, in Istanbul.</h1><p>${mhLine}</p><span class="gd-scroll">Scroll to find your way around <i></i></span></div></section>`;
  const gdOut = () => `<section class="gd-out"><span class="gd-eb">Where to next</span>${mhCards()}</section>`;
  const gdMedia = (c, auto) => c.s.f ? mhBg(c.s, auto) : `<img src="${c.s.im.src}" alt="" decoding="async">`;
  /* the progress of a section through the screen, as --g, 0 to 1 */
  function gdProg(pg, sel, f) { const S2 = $$(sel, pg); const upd = () => { const vh = innerHeight;
      S2.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return; const g = Math.max(0, Math.min(1, f(r, vh, s, i))); s.style.setProperty("--g", g.toFixed(3)); s.classList.toggle("lit", g > .65); }); };
    pg.addEventListener("scroll", upd, { passive: true }); upd(); return upd; }
  /* play a part's film only while it is on screen */
  function gdFilms(pg, sel) { const io = new IntersectionObserver((es) => es.forEach((e) => mhPlay(e.target, e.isIntersecting)), { threshold: .25 }); $$(sel, pg).forEach((x) => io.observe(x)); }

  MHL.push(
    /* Story: words first. A full-screen opening, then each part as its own screen of text with one large picture */
    ["story", "Story", "Words first: a full opening, then one screen for each part in turn, each with a clear way in", () => `<div class="gd gd-story">${gdHero()}
      ${GD.map((c, i) => `<section class="gd-ch${i % 2 ? " flip" : ""}">${gdTxt(c, i, "mh-rv")}<div class="gd-m mh-rv">${gdMedia(c, false)}</div></section>`).join("")}${gdOut()}</div>`,
      (pg) => gdFilms(pg, ".gd-story .gd-m")],
    /* Scenes: one full-screen picture behind, changing with each part; the words scroll over it */
    ["scenes", "Scenes", "Full screen: the picture behind changes with each part while the words scroll over it", () => `<div class="gd gd-sc"><div class="gd-sc-bg">${[{ s: MHS[0] }, ...GD].map((c, i) => `<div class="gd-sc-l${i ? "" : " on"}" data-i="${i}">${gdMedia(c, false)}</div>`).join("")}</div>
      ${gdHero("dark")}${GD.map((c, i) => `<section class="gd-sc-s" data-i="${i + 1}">${gdTxt(c, i, "mh-rv")}</section>`).join("")}${gdOut()}</div>`,
      (pg) => { const L = $$(".gd-sc-l", pg); let k = -1; const to = (n) => { if (n === k) return; k = n; L.forEach((l, i) => { l.classList.toggle("on", i === n); mhPlay(l, i === n); }); };
        const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && to(+e.target.dataset.i)), { rootMargin: "-50% 0px -50% 0px" });
        $$(".gd-hero, .gd-sc-s", pg).forEach((s, i) => { s.dataset.i = i; io.observe(s); }); to(0); }],
    /* Zoom: each part starts as a small picture under its name and grows to fill the screen as you scroll; then the words come up */
    ["zoom", "Zoom", "Each part starts as a small picture under its name and grows to fill the screen; then its words and way in come up", () => `<div class="gd gd-zm">${gdHero()}
      ${GD.map((c, i) => `<section class="gd-zm-s"><div class="gd-zm-st"><h2 class="gd-zm-h" aria-hidden="true">${esc(c.eb)}</h2><div class="gd-zm-m">${gdMedia(c, false)}</div>${gdTxt(c, i, "gd-zm-t")}</div></section>`).join("")}${gdOut()}</div>`,
      (pg) => { gdProg(pg, ".gd-zm-s", (r, vh) => -r.top / Math.max(1, r.height - vh) * 1.1); gdFilms(pg, ".gd-zm-m"); }],
    /* Split: the words stay on the left and change part by part; the pictures of that part scroll by on the right */
    ["split", "Split", "The words stay on the left and change with each part; that part's pictures scroll by on the right", () => `<div class="gd gd-sp">${gdHero()}
      <div class="gd-sp-w"><div class="gd-sp-l"><ol class="gd-sp-n">${GD.map((c, i) => `<li data-i="${i}">${esc(c.eb)}</li>`).join("")}</ol>${GD.map((c, i) => gdTxt(c, i, `gd-sp-t${i ? "" : " on"}" data-i="${i}`)).join("")}</div>
      <div class="gd-sp-r">${GD.map((c, i) => `<div class="gd-sp-g" data-i="${i}"><div class="gd-sp-f">${gdMedia(c, false)}</div>${c.pics.slice(0, 2).map((m) => `<div class="gd-sp-f"><img src="${m.src}" alt="" loading="lazy"></div>`).join("")}</div>`).join("")}</div></div>${gdOut()}</div>`,
      (pg) => { const T = $$(".gd-sp-t", pg), N = $$(".gd-sp-n li", pg);
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const k = +e.target.dataset.i; T.forEach((t, i) => t.classList.toggle("on", i === k)); N.forEach((t, i) => t.classList.toggle("on", i === k)); }), { rootMargin: "-50% 0px -50% 0px" });
        $$(".gd-sp-g", pg).forEach((g) => io.observe(g)); gdFilms(pg, ".gd-sp-f"); }]);
  { const keep = ["film", "story", "scenes", "zoom", "split", "mosaic"]; const K = keep.map((k) => MHL.find((x) => x[0] === k)).filter(Boolean); MHL.length = 0; MHL.push(...K); }
